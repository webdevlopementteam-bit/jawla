import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/packaging-machine-manufacturer-in-noida" },
  title: "Packaging Machine Manufacturer in Noida | Jawla",
  description:
    "Need a packaging machine manufacturer in Noida? Jawla offers automatic, liquid, powder and flow wrap machines with installation, training and spares.",
  keywords: ["packaging machine manufacturer in Noida"],
};

const SITE_URL = "https://www.jawlaadvancetechnology.com";
const PAGE_URL = `${SITE_URL}/packaging-machine-manufacturer-in-noida`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Packaging Machine Manufacturer in Noida | Jawla",
      description:
        "Need a packaging machine manufacturer in Noida? Jawla offers automatic, liquid, powder and flow wrap machines with installation, training and spares.",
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
          name: "Packaging Machine Manufacturer in Noida",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you install machines in Noida and Greater Noida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our service team covers Delhi NCR, including installation and training.",
          },
        },
        {
          "@type": "Question",
          name: "Is a semi-automatic machine enough for a startup?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often, yes. It costs less and works well for lower output. You can upgrade as sales grow.",
          },
        },
        {
          "@type": "Question",
          name: "Which pouch styles can I get?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Options include centre seal, 3-side seal, 4-side seal, pillow, gusset and zipper pouches, depending on the model.",
          },
        },
        {
          "@type": "Question",
          name: "What should I send for a quotation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Send your product name, pack weight, daily output and pouch style.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide spare parts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We supply genuine spare parts from our Faridabad factory.",
          },
        },
      ],
    },
  ],
};

const whatYouGet = [
  "Models designed and built in-house",
  "Installation and commissioning at your site",
  "Operator training for daily running and cleaning",
  "Spare parts and after-sales help",
  "Custom options for special pack sizes or products",
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function PackagingMachineManufacturerInNoida() {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-5 sm:py-6 md:py-8 font-sans text-gray-900 leading-relaxed bg-white">
      {/* Header Section */}
      <header className="mb-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight text-gray-900">
          Packaging Machine Manufacturer in Noida
        </h1>

        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Jawla Advance Technology LLP is a packaging machine
          manufacturer in Noida's wider NCR market, supplying machines
          from our{" "}
          <Link
            href="/packaging-machine-manufacturer-in-faridabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Faridabad
          </Link>{" "}
          factory. For over 19 years, we have built equipment that is
          simple to run and easy to maintain.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Noida and Greater Noida have food, personal care and consumer
          goods units of many sizes. A new brand may need one compact
          machine, while an established plant may need a faster line.
          We help you choose for your actual output, not just for the
          biggest number on a brochure.
        </p>
      </header>

      {/* Start With Your Product, Not the Machine */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Start With Your Product, Not the Machine
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Many buyers ask for a price first. A better first question is,
          how does your product behave? Does it pour, stick, crumble or
          break? The answer decides the filling system, and the filling
          system decides which machine will work well.
        </p>
      </section>

      {/* Our Range for Noida Units */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Our Range for Noida Units
        </h2>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 mt-4">
          Liquid Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          As a liquid packaging machine manufacturer in Noida's market,
          we focus on clean filling and strong seals. Explore the{" "}
          <Link
            href="/ffs-liquid-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            liquid pouch packing machine
          </Link>{" "}
          for liquid and paste-like products.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Powder Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Powder buyers need controlled filling and a clean seal area.
          If you are comparing every powder packaging machine
          manufacturer in Noida, ask for a trial with your own powder.
          You can then check the weight and seal yourself. See our{" "}
          <Link
            href="/collar-auger-filling-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            auger filler machine
          </Link>
          .
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Fully Automatic Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          A fully automatic packaging machine suits units with steady
          daily orders. It reduces handling and gives a consistent pack.
          Our{" "}
          <Link
            href="/ffs-high-speed-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            high speed FFS machine
          </Link>{" "}
          is an option when output matters most.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Flow Wrap Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          For bakery and solid goods, our{" "}
          <Link
            href="/horizontal-flow-wrap-pillow-pack-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            horizontal flow wrap machine
          </Link>{" "}
          gives a tidy pillow pack. Biscuit makers can also check the{" "}
          <Link
            href="/one-edge-biscuit-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            one-edge biscuit packing machine
          </Link>
          .
        </p>
      </section>

      {/* What You Get With Jawla */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          What You Get With Jawla
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800 mb-5">
          {whatYouGet.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          We have served 500+ clients and supplied machines to 25+
          countries. You can learn more about{" "}
          <Link
            href="/about-us"
            className="text-red-600 font-bold hover:no-underline"
          >
            our company
          </Link>
          .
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

      {/* Get a Quote */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Get a Quote
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Choose a packaging machine manufacturer in Noida's supply
          area who will test your product and support you later. Call{" "}
          <a
            href="tel:+919990033381"
            className="text-red-600 font-bold hover:no-underline"
          >
            +91 99900 33381
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="text-red-600 font-bold hover:no-underline"
          >
            contact our team
          </Link>
          . You can also visit our pages for{" "}
          <Link
            href="/packaging-machine-manufacturer-in-delhi"
            className="text-red-600 font-bold hover:no-underline"
          >
            Delhi
          </Link>{" "}
          and{" "}
          <Link
            href="/packaging-machine-manufacturer-in-ghaziabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Ghaziabad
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
