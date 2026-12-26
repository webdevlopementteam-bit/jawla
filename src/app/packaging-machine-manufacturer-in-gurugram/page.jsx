import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/packaging-machine-manufacturer-in-gurugram" },
  title: "Packaging Machine Manufacturer in Gurugram | Jawla",
  description:
    "Jawla is a packaging machine manufacturer in Gurugram's NCR market for food and consumer brands. Explore automatic, liquid, powder and flow wrap models.",
  keywords: ["packaging machine manufacturer in Gurugram"],
};

const SITE_URL = "https://www.jawlaadvancetechnology.com";
const PAGE_URL = `${SITE_URL}/packaging-machine-manufacturer-in-gurugram`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Packaging Machine Manufacturer in Gurugram | Jawla",
      description:
        "Jawla is a packaging machine manufacturer in Gurugram's NCR market for food and consumer brands. Explore automatic, liquid, powder and flow wrap models.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Packaging Machine Manufacturer in Gurugram",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you serve Manesar too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Manesar falls within the Delhi NCR area our service team covers.",
          },
        },
        {
          "@type": "Question",
          name: "Can you make a machine for a custom pack size?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer custom solutions. Share a sample pack and your product so we can check what is possible.",
          },
        },
        {
          "@type": "Question",
          name: "Can one machine pack different products?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes. It depends on how similar the products are. Some changes may need a different filler or forming part.",
          },
        },
        {
          "@type": "Question",
          name: "How long does delivery take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the model and custom work. The expected timeline is shared in your quotation.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a warranty?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our machines carry a warranty against manufacturing defects.",
          },
        },
      ],
    },
  ],
};

const buyingProcess = [
  {
    title: "Share your need.",
    desc: "Tell us the product, weight, pouch style and daily target.",
  },
  {
    title: "Get a model suggestion.",
    desc: "We recommend a machine and send a quotation.",
  },
  { title: "See a demo.", desc: "Visit the factory or ask for a video." },
  {
    title: "Install and train.",
    desc: "Our engineers set up the machine and guide your staff.",
  },
  {
    title: "Stay supported.",
    desc: "We help with maintenance and spare parts.",
  },
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function PackagingMachineManufacturerInGurugram() {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-5 sm:py-6 md:py-8 font-sans text-gray-900 leading-relaxed bg-white">
      {/* Header Section */}
      <header className="mb-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight text-gray-900">
          Packaging Machine Manufacturer in Gurugram
        </h1>

        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Jawla Advance Technology LLP is a packaging machine
          manufacturer in Gurugram's neighbourhood, with our factory in
          Ballabgarh,{" "}
          <Link
            href="/packaging-machine-manufacturer-in-faridabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Faridabad
          </Link>
          . We build packing machines for brands that want neat packs,
          steady output and fewer stoppages.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          From Udyog Vihar and Sector 37 to IMT Manesar, businesses in
          this belt often need packaging that looks good on a shelf and
          survives delivery. Our team works with you on both points.
        </p>
      </header>

      {/* Good Packaging Protects Your Brand */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Good Packaging Protects Your Brand
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Your pouch is the first thing a customer touches. A weak seal
          or an underfilled pack can cost you a repeat order. A
          well-set machine helps you keep each pack close to the target
          weight, sealed properly and cut evenly.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          This matters even more if you sell online or supply retail
          chains, where packs are handled many times before reaching the
          buyer.
        </p>
      </section>

      {/* Packing Solutions for Gurugram Businesses */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Packing Solutions for Gurugram Businesses
        </h2>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 mt-4">
          Liquid Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          We are a liquid packaging machine manufacturer serving
          Gurugram units that pack edible oil, sauces and similar
          products. Our{" "}
          <Link
            href="/ffs-liquid-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            FFS machine for liquids
          </Link>{" "}
          combines pouch forming, filling and sealing.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Powder Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Protein mixes, drink premixes, flour and masala each flow
          differently. As a powder packaging machine manufacturer for
          Gurugram brands, we match the{" "}
          <Link
            href="/collar-auger-filling-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            auger filling system
          </Link>{" "}
          to your powder and pack size.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Fully Automatic Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          When orders are regular, automation saves time and labour. A
          fully automatic packaging machine handles the main steps on
          its own, while your operator watches quality and loads
          material. Check our{" "}
          <Link
            href="/fully-automatic-multi-head-weighing-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            multi-head weigher machine
          </Link>{" "}
          for snacks, nuts and granules.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Flow Wrap Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Cookies, bars, bakery items and hygiene products can be
          wrapped on our{" "}
          <Link
            href="/horizontal-flow-wrap-pillow-pack-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            flow wrap machine
          </Link>
          . For cream biscuits, we also offer a{" "}
          <Link
            href="/one-edge-packaging-machine-with-cream-biscuit-feeder"
            className="text-red-600 font-bold hover:no-underline"
          >
            machine with a cream biscuit feeder
          </Link>
          .
        </p>
      </section>

      {/* Our Simple Buying Process */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Our Simple Buying Process
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800">
          {buyingProcess.map((item, index) => (
            <li key={index}>
              <strong className="font-bold text-gray-900">
                {item.title}
              </strong>{" "}
              {item.desc}
            </li>
          ))}
        </ol>
      </section>

      {/* FAQs Section */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8 mb-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 sm:mb-6 tracking-tight leading-tight text-gray-900">
          Frequently Asked Questions
        </h2>
        <div className="space-y-5 sm:space-y-6 text-sm sm:text-[15px] md:text-base text-gray-800">
          {faqs.map((faq, index) => (
            <div key={index}>
              <h3 className="font-bold text-gray-900 mb-1.5 leading-snug">
                {faq.question}
              </h3>
              <p className="text-gray-800 leading-7">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plan Your Packing Line */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Plan Your Packing Line
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          If you need a packaging machine manufacturer in Gurugram's
          market, start with a product trial. Call{" "}
          <a
            href="tel:+919990033381"
            className="text-red-600 font-bold hover:no-underline"
          >
            +91 99900 33381
          </a>
          , write to{" "}
          <a
            href="mailto:sales@jawlatechnology.in"
            className="text-red-600 font-bold hover:no-underline"
          >
            sales@jawlatechnology.in
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="text-red-600 font-bold hover:no-underline"
          >
            send your requirement
          </Link>
          . We also serve{" "}
          <Link
            href="/packaging-machine-manufacturer-in-faridabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Faridabad
          </Link>{" "}
          and{" "}
          <Link
            href="/packaging-machine-manufacturer-in-delhi"
            className="text-red-600 font-bold hover:no-underline"
          >
            Delhi
          </Link>
          .
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
