"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";

type Props = {
  onCapture: (dataUrl: string) => void;
  onStreamError: (message: string) => void;
  /** Increment to force camera pipeline reset after “Scan another” */
  resetToken?: number;
};

async function getVideoStream(): Promise<MediaStream> {
  try {
    return await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });
  } catch {
    return await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });
  }
}

export function CameraScanner({
  onCapture,
  onStreamError,
  resetToken = 0,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [ready, setReady] = useState(false);
  const [starting, setStarting] = useState(false);
  const [started, setStarted] = useState(false);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    const v = videoRef.current;
    if (v) {
      v.srcObject = null;
    }
    setReady(false);
    setStarted(false);
  }, []);

  /** Reset when parent remounts flow (Scan another) */
  useEffect(() => {
    stopStream();
  }, [resetToken, stopStream]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      onStreamError(
        "This browser does not support camera access — use demo chips or upload a photo.",
      );
      return;
    }
    setStarting(true);
    stopStream();
    try {
      const stream = await getVideoStream();
      const videoEl = videoRef.current;
      if (!videoEl) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      videoEl.srcObject = stream;
      videoEl.muted = true;
      videoEl.setAttribute("playsinline", "");
      await videoEl.play();
      setStarted(true);
      setReady(true);
    } catch (err) {
      console.error("[CameraScanner]", err);
      onStreamError(
        "Camera unavailable or permission denied — use demo chips or upload a photo below.",
      );
    } finally {
      setStarting(false);
    }
  }, [onStreamError, stopStream]);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !ready) return;
    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    onCapture(dataUrl);
  }, [onCapture, ready]);

  const onFile = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === "string") onCapture(result);
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    },
    [onCapture],
  );

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-xl ring-1 ring-white/5">
        <video
          ref={videoRef}
          className="aspect-video w-full object-cover opacity-95"
          playsInline
          muted
          autoPlay
          aria-label="Live camera preview"
        />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/30" />
        {!started && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-zinc-950/90 px-4 text-center">
            <p className="text-sm text-zinc-400">
              Chrome needs your click to turn on the camera (browser security).
            </p>
            <button
              type="button"
              onClick={() => void startCamera()}
              disabled={starting}
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:opacity-60"
            >
              {starting ? "Starting…" : "Start camera"}
            </button>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={!ready}
          onClick={captureFrame}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Scan object
        </button>
        <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-400">
          {started && (
            <button
              type="button"
              onClick={() => void startCamera()}
              disabled={starting}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/10"
            >
              Restart camera
            </button>
          )}
          <span className="hidden sm:inline">Or</span>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
          >
            Upload a photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onFile}
          />
        </div>
      </div>
    </div>
  );
}
