import type { CategoryContent, CategoryId } from "./types";

/** Illustrative map coordinates (0–1000 × 0–500); not geographically exact */
const Y = {
  calgaryRetail: 138,
  calgaryConsumer: 148,
} as const;

export const SUPPORTED_CATEGORY_IDS: Exclude<CategoryId, "unknown">[] = [
  "coffee",
  "chocolate",
  "banana",
  "sneakers",
  "smartphone",
  "tshirt",
];

export const CATEGORIES: Record<
  Exclude<CategoryId, "unknown">,
  CategoryContent
> = {
  coffee: {
    id: "coffee",
    title: "Coffee (brew-at-home or café)",
    summary:
      "A likely arabica/robusta journey from tropical farms through roasting and packaging to cafés and kitchens in Calgary — a typical global coffee chain, not verified provenance.",
    timeline: [
      {
        title: "Likely origin farms",
        detail:
          "Smallholder plots in Ethiopia, Colombia, or Vietnam commonly supply beans that blend into North American retail lots.",
      },
      {
        title: "Processing & export",
        detail:
          "Washing/drying, milling, and containerization at origin before ocean freight to major import hubs.",
      },
      {
        title: "Roasting & packaging",
        detail:
          "Regional roasting and bagging for freshness before distribution to grocery and café channels.",
      },
      {
        title: "Calgary endpoint",
        detail:
          "Beans and beverages reach Calgary through distributors, grocery, and independent cafés serving local consumers.",
      },
    ],
    mapNodes: [
      {
        id: "co-1",
        label: "Likely origin (tropical highlands)",
        type: "origin",
        x: 540,
        y: 310,
      },
      {
        id: "co-2",
        label: "Export & consolidation",
        type: "processing",
        x: 320,
        y: 295,
      },
      {
        id: "co-3",
        label: "Transocean shipping lane",
        type: "shipping",
        x: 260,
        y: 240,
      },
      {
        id: "co-4",
        label: "Regional distribution (Canada)",
        type: "distribution",
        x: 210,
        y: 175,
      },
      {
        id: "co-5",
        label: "Calgary café & consumer",
        type: "consumer",
        x: 200,
        y: Y.calgaryConsumer,
      },
    ],
    likelyOrigins: [
      "Ethiopian highlands",
      "Colombian Andes",
      "Vietnamese central highlands",
    ],
    dependencies: [
      "Stable harvest seasons",
      "Port capacity and container availability",
      "Energy for roasting",
      "Barista labor and café foot traffic",
    ],
    fragilityPoints: [
      "Weather shocks at origin",
      "Freight rate spikes",
      "Electricity costs for roasting",
      "Local rent and staffing for cafés",
    ],
    calgaryEndpoint: {
      title: "Typical Calgary touchpoint",
      description:
        "Consumers often encounter this product through neighbourhood cafés along 17th Ave or Beltline, grocery chains across the suburbs, or home brewing with beans from local roasters.",
    },
  },
  chocolate: {
    id: "chocolate",
    title: "Chocolate bar / confection",
    summary:
      "A common cocoa-to-bar path: tropical cocoa farms, commodity trading, European or regional processing, then North American retail — a typical journey ending with Calgary shoppers.",
    timeline: [
      {
        title: "Cocoa growing regions",
        detail:
          "Cocoa is commonly sourced from West Africa and Latin America as bulk beans for industrial chocolate.",
      },
      {
        title: "Fermentation & trading",
        detail:
          "On-farm fermentation and drying, then sales into global commodity markets and large processors.",
      },
      {
        title: "Conching & molding",
        detail:
          "Refining, conching, and molding into bars or couverture near major factories.",
      },
      {
        title: "Retail in Calgary",
        detail:
          "Imported finished bars and local confectionery reach Calgary shelves and gift shops.",
      },
    ],
    mapNodes: [
      {
        id: "ch-1",
        label: "Likely cocoa origin",
        type: "origin",
        x: 480,
        y: 320,
      },
      {
        id: "ch-2",
        label: "Processing plant",
        type: "processing",
        x: 455,
        y: 210,
      },
      {
        id: "ch-3",
        label: "Atlantic shipping",
        type: "shipping",
        x: 350,
        y: 195,
      },
      {
        id: "ch-4",
        label: "Calgary retail",
        type: "retail",
        x: 198,
        y: Y.calgaryRetail,
      },
    ],
    likelyOrigins: ["Côte d’Ivoire / Ghana belt", "Ecuador", "Brazil"],
    dependencies: [
      "Cocoa futures pricing",
      "Sugar and dairy inputs",
      "Cold chain for some filled chocolates",
      "Seasonal gifting demand",
    ],
    fragilityPoints: [
      "Child-labor scrutiny and certification pressure at origin",
      "Crop disease (frosty pod)",
      "Energy-intensive refining",
      "Shelf-space competition in retail",
    ],
    calgaryEndpoint: {
      title: "Where Calgarians often buy it",
      description:
        "Typical purchases happen at grocery chains, airport kiosks, and downtown confectioners — especially around holidays and tourism peaks.",
    },
  },
  banana: {
    id: "banana",
    title: "Bananas (fresh produce)",
    summary:
      "Bananas usually follow a refrigerated chain from Central/South America through port hubs to Canadian distribution — a typical temperature-controlled path ending in Calgary produce aisles.",
    timeline: [
      {
        title: "Plantation harvest",
        detail:
          "Large-scale farms in Central America commonly supply consistent volumes for export.",
      },
      {
        title: "Ripening centers",
        detail:
          "Green bananas ship refrigerated; ripening happens near destination markets.",
      },
      {
        title: "Grocery distribution",
        detail:
          "Retailers route produce through Canadian hubs before store delivery.",
      },
      {
        title: "Calgary households",
        detail:
          "Consumers pick up fruit from neighbourhood stores across the city.",
      },
    ],
    mapNodes: [
      {
        id: "ba-1",
        label: "Likely growing region",
        type: "origin",
        x: 250,
        y: 330,
      },
      {
        id: "ba-2",
        label: "Port export",
        type: "shipping",
        x: 270,
        y: 280,
      },
      {
        id: "ba-3",
        label: "Ripening & wholesale",
        type: "distribution",
        x: 220,
        y: 200,
      },
      {
        id: "ba-4",
        label: "Calgary grocery & consumer",
        type: "consumer",
        x: 202,
        y: Y.calgaryConsumer,
      },
    ],
    likelyOrigins: ["Guatemala", "Costa Rica", "Ecuador"],
    dependencies: [
      "Reefer container capacity",
      "Fuel for shipping",
      "Ethylene-controlled ripening rooms",
      "Store-level cold display",
    ],
    fragilityPoints: [
      "Hurricanes and flooding at origin",
      "Panama disease spread risk",
      "Port labour disruptions",
      "Short shelf life after ripening",
    ],
    calgaryEndpoint: {
      title: "Typical Calgary availability",
      description:
        "Bananas are widely stocked year-round in supermarkets from Signal Hill to Marlborough — a common staple produce item for households.",
    },
  },
  sneakers: {
    id: "sneakers",
    title: "Sneakers / athletic footwear",
    summary:
      "Footwear often moves from contract manufacturing in Asia through brand logistics to North American retail — a typical multi-stop chain ending with Calgary shoppers.",
    timeline: [
      {
        title: "Materials & assembly",
        detail:
          "Foam, rubber, textiles, and assembly commonly concentrate in specialized manufacturing regions.",
      },
      {
        title: "Brand QC & consolidation",
        detail:
          "Factories ship to brand distribution centers for quality checks and allocation.",
      },
      {
        title: "Import & regional DC",
        detail:
          "Ocean freight to West Coast or intermodal routes into Canadian distribution networks.",
      },
      {
        title: "Calgary retail",
        detail:
          "Mall and streetwear channels sell to local consumers.",
      },
    ],
    mapNodes: [
      {
        id: "sn-1",
        label: "Likely manufacturing region",
        type: "origin",
        x: 760,
        y: 275,
      },
      {
        id: "sn-2",
        label: "Brand consolidation",
        type: "processing",
        x: 720,
        y: 240,
      },
      {
        id: "sn-3",
        label: "Pacific shipping",
        type: "shipping",
        x: 520,
        y: 255,
      },
      {
        id: "sn-4",
        label: "Canadian distribution",
        type: "distribution",
        x: 215,
        y: 168,
      },
      {
        id: "sn-5",
        label: "Calgary retail & consumer",
        type: "retail",
        x: 204,
        y: Y.calgaryRetail,
      },
    ],
    likelyOrigins: ["Vietnam", "Indonesia", "China coastal manufacturing"],
    dependencies: [
      "Petrochemicals for soles",
      "Textile dyes and adhesives",
      "Container shipping schedules",
      "Brand marketing and drops",
    ],
    fragilityPoints: [
      "Labour standards scrutiny",
      "Port congestion",
      "Tariffs and trade policy",
      "Sizing/returns handling at retail",
    ],
    calgaryEndpoint: {
      title: "Where Calgarians often buy sneakers",
      description:
        "Typical purchases happen at Chinook Centre, CrossIron Mills, and downtown streetwear boutiques — plus online orders delivered to residential addresses.",
    },
  },
  smartphone: {
    id: "smartphone",
    title: "Smartphone / handheld device",
    summary:
      "Handsets commonly involve global minerals, East Asian assembly, and brand software ecosystems — a typical electronics chain ending with Calgary subscribers.",
    timeline: [
      {
        title: "Minerals & components",
        detail:
          "Rare earths, lithium-ion cells, displays, and sensors draw from many countries before assembly.",
      },
      {
        title: "Assembly & test",
        detail:
          "Final assembly and burn-in testing often occur in large electronics clusters.",
      },
      {
        title: "Ocean & air freight",
        detail:
          "Finished goods move in bulk to regional distribution for carriers and retailers.",
      },
      {
        title: "Calgary activation",
        detail:
          "Carriers and electronics stores serve consumers across the metro area.",
      },
    ],
    mapNodes: [
      {
        id: "sm-1",
        label: "Component sourcing",
        type: "origin",
        x: 650,
        y: 300,
      },
      {
        id: "sm-2",
        label: "Assembly campus",
        type: "processing",
        x: 740,
        y: 265,
      },
      {
        id: "sm-3",
        label: "Transpacific freight",
        type: "shipping",
        x: 480,
        y: 250,
      },
      {
        id: "sm-4",
        label: "Calgary carrier / retail",
        type: "consumer",
        x: 201,
        y: Y.calgaryConsumer,
      },
    ],
    likelyOrigins: [
      "Component minerals: Chile, DRC (cobalt), China processing",
      "Assembly hubs in East Asia",
    ],
    dependencies: [
      "Semiconductor fabs",
      "Battery cell supply",
      "Carrier spectrum licenses",
      "Software updates and security patches",
    ],
    fragilityPoints: [
      "Geopolitical export controls",
      "Mine-site governance concerns",
      "Concentrated assembly risk",
      "E-waste at end of life",
    ],
    calgaryEndpoint: {
      title: "Typical Calgary touchpoint",
      description:
        "Consumers often purchase or upgrade through carrier stores in major malls and downtown cores, with service plans covering the wider metro region.",
    },
  },
  tshirt: {
    id: "tshirt",
    title: "T-shirt / basic apparel",
    summary:
      "Cotton or polyester garments typically flow from fiber sourcing through dyeing and cut-sew factories to brand labeling — a common apparel chain ending on Calgary racks.",
    timeline: [
      {
        title: "Fiber & mills",
        detail:
          "Cotton fields or recycled polyester feedstock move into yarn and fabric mills.",
      },
      {
        title: "Cut & sew",
        detail:
          "Batch sewing and finishing in specialized factories before packaging.",
      },
      {
        title: "Import & wholesale",
        detail:
          "Ocean freight to importers and brand warehouses for allocation to retail.",
      },
      {
        title: "Calgary retail",
        detail:
          "Fast fashion, basics, and merch reach consumers through malls and online delivery.",
      },
    ],
    mapNodes: [
      {
        id: "ts-1",
        label: "Fiber origin / mill",
        type: "origin",
        x: 620,
        y: 315,
      },
      {
        id: "ts-2",
        label: "Cut-sew factory",
        type: "processing",
        x: 700,
        y: 285,
      },
      {
        id: "ts-3",
        label: "Ocean freight",
        type: "shipping",
        x: 420,
        y: 260,
      },
      {
        id: "ts-4",
        label: "Brand warehouse",
        type: "distribution",
        x: 218,
        y: 182,
      },
      {
        id: "ts-5",
        label: "Calgary store & consumer",
        type: "retail",
        x: 199,
        y: Y.calgaryRetail,
      },
    ],
    likelyOrigins: ["India", "Bangladesh", "Vietnam", "US cotton → overseas cut-sew"],
    dependencies: [
      "Dyes and finishing chemicals",
      "Labour availability in sewing",
      "Brand QC and compliance audits",
      "Retail markdown cycles",
    ],
    fragilityPoints: [
      "Water use at dye houses",
      "Order volatility for factories",
      "Returns and overstock waste",
      "Freight cost swings",
    ],
    calgaryEndpoint: {
      title: "Typical Calgary availability",
      description:
        "Shoppers commonly find basics at big-box retailers, sportswear stores, and local print shops for event merch — especially seasonally around Stampede and university terms.",
    },
  },
};

export function getCategoryContent(
  id: Exclude<CategoryId, "unknown">,
): CategoryContent {
  return CATEGORIES[id];
}
