const BASE_URL = "https://www.jawlaadvancetechnology.com";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/about-us", priority: 0.8, changeFrequency: "daily" },
  { path: "/applications", priority: 0.7, changeFrequency: "daily" },
  { path: "/blogs", priority: 0.7, changeFrequency: "daily" },
  { path: "/contact", priority: 0.6, changeFrequency: "daily" },
  { path: "/news-exhibition", priority: 0.6, changeFrequency: "daily" },
  { path: "/our-clients", priority: 0.5, changeFrequency: "daily" },
  { path: "/products", priority: 0.9, changeFrequency: "daily" },
  { path: "/services-spare-parts", priority: 0.6, changeFrequency: "daily" },
];

const productRoutes = [
  "/best-automatic-family-pack-rusk-packaging-machine",
  "/collar-auger-filling-packaging-machine",
  "/collar-type-cup-filler-packaging-machine",
  "/ffs-d-motion-type-packaging-machine",
  "/ffs-half-pneumatic-packaging-machine",
  "/ffs-high-speed-packaging-machine",
  "/ffs-liquid-packaging-machine",
  "/fully-automatic-multi-head-weighing-packaging-machine",
  "/horizontal-flow-wrape-pillow-pack-high-speed-packaging-machine",
  "/horizontal-flow-wrap-pillow-pack-machine",
  "/horizontal-rotary-machine",
  "/hotel-pack-packaging-machine",
  "/normal-ffs-packaging-machine",
  "/one-edge-biscuit-packaging-machine",
  "/one-edge-packaging-machine-with-cream-biscuit-feeder",
  "/small-pouch-packing-machine",
];

const blogRoutes = [
  "/blog/one-edge-biscuit-packaging-machine-buyers-guide",
  "/blog/collar-auger-filling-packaging-machine-buyers-guide-2026",
  "/blog/liquid-packaging-machine-supplier-in-delhi-ncr",
  "/blog/packaging-automation-food-manufacturing-efficiency",
  "/blog/maintain-biscuit-rusk-quality-automated-packaging",
  "/blog/packaging-machine-food-manufacturing-efficiency",
  "/blog/packaging-machine-price-in-india",
  "/blog/automatic-vs-semi-automatic-packaging-machine",
  "/blog/namkeen-packing-machine-guide",
  "/blog/masala-powder-packing-machine",
  "/blog/pouch-sealing-problems-ffs-machine",
];

const locationRoutes = [
  "/ffs-liquid-packaging-machine-in-faridabad",
  "/horizontal-flow-wrap-pillow-pack-machine-in-gurgaon",
  "/automatic-family-pack-rusk-packaging-machine-in-noida",
  "/horizontal-rotary-machine-in-faridabad",
  "/ffs-half-pneumatic-packaging-machine-in-haryana",
  "/one-edge-packaging-machine-with-cream-biscuit-feeder-in-noida",
  "/hotel-pack-packaging-machine-in-faridabad",
];

const manufacturerLocationRoutes = [
  "/packaging-machine-manufacturer-in-delhi",
  "/packaging-machine-manufacturer-in-noida",
  "/packaging-machine-manufacturer-in-gurugram",
  "/packaging-machine-manufacturer-in-faridabad",
  "/packaging-machine-manufacturer-in-ghaziabad",
];

export default function sitemap() {
  const lastModified = new Date();

  const staticEntries = staticRoutes.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  const productEntries = productRoutes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const blogEntries = blogRoutes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  const locationEntries = locationRoutes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const manufacturerLocationEntries = manufacturerLocationRoutes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...productEntries,
    ...blogEntries,
    ...locationEntries,
    ...manufacturerLocationEntries,
  ];
}
