import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/packaging-machine-manufacturer-in-ghaziabad" },
  title: "Packaging Machine Manufacturer in Ghaziabad | Jawla",
  description:
    "Jawla is a packaging machine manufacturer in Ghaziabad's NCR market. Get liquid, powder, flow wrap and automatic machines suited to your budget.",
  keywords: ["packaging machine manufacturer in Ghaziabad"],
};

const SITE_URL = "https://www.jawlaadvancetechnology.com";
const PAGE_URL = `${SITE_URL}/packaging-machine-manufacturer-in-ghaziabad`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Packaging Machine Manufacturer in Ghaziabad | Jawla",
      description:
        "Jawla is a packaging machine manufacturer in Ghaziabad's NCR market. Get liquid, powder, flow wrap and automatic machines suited to your budget.",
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
          name: "Packaging Machine Manufacturer in Ghaziabad",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you provide service in Ghaziabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our service team covers Delhi NCR, including Ghaziabad.",
          },
        },
        {
          "@type": "Question",
          name: "Which machine is suitable for sugar or pulses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A cup filler or weigher is commonly used. The final choice depends on pack size and output.",
          },
        },
        {
          "@type": "Question",
          name: "Will my workers need training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, and we provide it. Training covers daily running, changeovers, cleaning and basic troubleshooting.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see a video demo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can request a video or visit our factory.",
          },
        },
        {
          "@type": "Question",
          name: "What affects the price?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Model, speed, level of automation and custom features all affect the price.",
          },
        },
      ],
    },
  ],
};

const upgradeSigns = [
  "Orders are delayed because packing is slow",
  "Product is wasted through overfilling",
  "Packs look different from one batch to the next",
  "You need extra workers every busy season",
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function PackagingMachineManufacturerInGhaziabad() {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-5 sm:py-6 md:py-8 font-sans text-gray-900 leading-relaxed bg-white">
      {/* Header Section */}
      <header className="mb-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight text-gray-900">
          Packaging Machine Manufacturer in Ghaziabad
        </h1>

        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Jawla Advance Technology LLP is a packaging machine
          manufacturer in Ghaziabad's wider NCR supply area, working
          from{" "}
          <Link
            href="/packaging-machine-manufacturer-in-faridabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Faridabad
          </Link>
          . We make practical machines for businesses that want to pack
          more without adding more manual work.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          From Sahibabad and Loni Road to Kavi Nagar and Meerut Road,
          many units work with tight space and tight budgets. The right
          choice is a machine that fits both.
        </p>
      </header>

      {/* Is It Time to Upgrade Your Packing? */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Is It Time to Upgrade Your Packing?
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-3 leading-7">
          You may be ready for a machine if:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800 mb-5">
          {upgradeSigns.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          If two or more sound familiar, it is worth comparing your
          current packing cost with the cost of a machine. Count
          labour, wasted product and rejected packs.
        </p>
      </section>

      {/* Machines for Ghaziabad Businesses */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Machines for Ghaziabad Businesses
        </h2>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 mt-4">
          Liquid Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          As a liquid packaging machine manufacturer for Ghaziabad
          units, we offer the{" "}
          <Link
            href="/ffs-liquid-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            FFS liquid machine
          </Link>{" "}
          for pouch packing of liquid products. Tell us how thick your
          product is, so we can suggest the right filling setup.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Powder Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Looking for a powder packaging machine manufacturer in
          Ghaziabad's market? Our{" "}
          <Link
            href="/collar-auger-filling-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            auger filling machine
          </Link>{" "}
          handles powders that need a controlled feed. For free-flowing
          granules, a{" "}
          <Link
            href="/collar-type-cup-filler-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            cup filler machine
          </Link>{" "}
          can be a simpler choice.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Fully Automatic Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          A fully automatic packaging machine is useful when the same
          products run every day. It forms, fills and seals in
          sequence. Your staff can then focus on material loading and
          quality checks.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Flow Wrap Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          The{" "}
          <Link
            href="/horizontal-flow-wrap-pillow-pack-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            pillow pack flow wrap machine
          </Link>{" "}
          is made for solid items such as bakery goods and soap.
          Smaller portion packs may also suit our{" "}
          <Link
            href="/hotel-pack-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            hotel pack machine
          </Link>
          .
        </p>
      </section>

      {/* Plan Your Budget Wisely */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Plan Your Budget Wisely
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          The lowest price is not always the lowest cost. Before you
          decide, ask about output, film type, power and air needs,
          floor space, spare parts and training. We include these
          points in our discussion so you know what to prepare before
          installation.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Start with the output you need today, and tell us your
          growth plan. This helps avoid buying a machine that becomes
          too small very soon, or one that is far bigger than your
          business needs.
        </p>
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

      {/* Request Your Quotation */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Request Your Quotation
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Work with a packaging machine manufacturer for Ghaziabad that
          looks at your product first. Call{" "}
          <a
            href="tel:+919990033381"
            className="text-red-600 font-bold hover:no-underline"
          >
            +91 99900 33381
          </a>
          , email{" "}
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
            send an enquiry
          </Link>
          . You can also explore{" "}
          <Link
            href="/products"
            className="text-red-600 font-bold hover:no-underline"
          >
            all our products
          </Link>{" "}
          or visit our{" "}
          <Link
            href="/packaging-machine-manufacturer-in-noida"
            className="text-red-600 font-bold hover:no-underline"
          >
            Noida
          </Link>{" "}
          page.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
