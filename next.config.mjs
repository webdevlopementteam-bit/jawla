/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "jawlaadvancetechnology.com",
          },
        ],
        destination: "https://www.jawlaadvancetechnology.com/:path*",
        permanent: true,
      },
      {
        source: "/hotel-pack-packaging-machines",
        destination: "/hotel-pack-packaging-machine",
        permanent: true,
      },
      {
        source: "/d-motion-type-packaging-machine",
        destination: "/ffs-d-motion-type-packaging-machine",
        permanent: true,
      },
      {
        source: "/horizontal-rotary-machine-jat-305",
        destination: "/horizontal-rotary-machine",
        permanent: true,
      },
      {
        source: "/normal-ffs-packaging-machine-jat-301",
        destination: "/normal-ffs-packaging-machine",
        permanent: true,
      },
      {
        source: "/liquid-packaging-machine",
        destination: "/ffs-liquid-packaging-machine",
        permanent: true,
      },
      {
        source: "/fully-automatic-multi-head-weighing-packaging-machine-jat-306",
        destination: "/fully-automatic-multi-head-weighing-packaging-machine",
        permanent: true,
      },
      {
        source:
          "/index.php/fully-automatic-multi-head-weighing-packaging-machine-jat-306",
        destination: "/fully-automatic-multi-head-weighing-packaging-machine",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/services-spares",
        destination: "/services-spare-parts",
        permanent: true,
      },
      {
        source: "/services-and-spares",
        destination: "/services-spare-parts",
        permanent: true,
      },
      {
        source:
          "/index.php/one-edge-biscuit-packaging-machine-with-dual-feeder-for-50gm-75gm-100gm-jat-311",
        destination: "/one-edge-biscuit-packaging-machine",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/one-edge-biscuit-packaging-machine-buyers-guide",
        destination: "/blog/one-edge-biscuit-packaging-machine-buyers-guide",
        permanent: true,
      },
      {
        source: "/collar-auger-filling-packaging-machine-buyers-guide-2026",
        destination:
          "/blog/collar-auger-filling-packaging-machine-buyers-guide-2026",
        permanent: true,
      },
      {
        source: "/liquid-packaging-machine-supplier-in-delhi-ncr",
        destination: "/blog/liquid-packaging-machine-supplier-in-delhi-ncr",
        permanent: true,
      },
      {
        source: "/packaging-automation-food-manufacturing-efficiency",
        destination:
          "/blog/packaging-automation-food-manufacturing-efficiency",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
