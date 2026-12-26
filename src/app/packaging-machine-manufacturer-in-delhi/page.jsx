import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/packaging-machine-manufacturer-in-delhi" },
  title: "Packaging Machine Manufacturer in Delhi | Jawla",
  description:
    "Jawla Advance Technology is a packaging machine manufacturer in Delhi offering liquid, powder, flow wrap and automatic machines. Get a free quote today.",
  keywords: ["packaging machine manufacturer in Delhi"],
};

const SITE_URL = "https://www.jawlaadvancetechnology.com";
const PAGE_URL = `${SITE_URL}/packaging-machine-manufacturer-in-delhi`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Packaging Machine Manufacturer in Delhi | Jawla",
      description:
        "Jawla Advance Technology is a packaging machine manufacturer in Delhi offering liquid, powder, flow wrap and automatic machines. Get a free quote today.",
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
          name: "Packaging Machine Manufacturer in Delhi",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is your factory?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our factory is in Sarurpur Industrial Area, Ballabgarh, Faridabad. Delhi buyers can visit for a live demo.",
          },
        },
        {
          "@type": "Question",
          name: "Can a small business buy your machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We make semi-automatic machines for smaller units and automatic machines for larger output.",
          },
        },
        {
          "@type": "Question",
          name: "Which machine is best for spices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "An auger filler is usually the right choice for ground spices. Whole spices may suit a cup filler or weigher.",
          },
        },
        {
          "@type": "Question",
          name: "Can I test my product first?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can bring your product to the factory or ask for a video demo.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a packaging machine cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The price depends on the model, speed, automation level and custom features. Send us your needs for an exact quote.",
          },
        },
      ],
    },
  ],
};

const pickItems = [
  "What product you want to pack",
  "The weight of each pack",
  "How many packs you need in a day",
  "The pouch style you like, such as centre seal, 3-side seal or zipper",
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function PackagingMachineManufacturerInDelhi() {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-5 sm:py-6 md:py-8 font-sans text-gray-900 leading-relaxed bg-white">
      {/* Header Section */}
      <header className="mb-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight text-gray-900">
          Packaging Machine Manufacturer in Delhi
        </h1>

        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Jawla Advance Technology LLP is a packaging machine manufacturer
          in Delhi NCR with 19+ years of experience. We help Delhi
          businesses pack their products neatly, quickly and with less
          wastage. Our machines are built at our own factory in
          Ballabgarh,{" "}
          <Link
            href="/packaging-machine-manufacturer-in-faridabad"
            className="text-red-600 font-bold hover:no-underline"
          >
            Faridabad
          </Link>
          , so you can see them running before you buy.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Whether you sell spices in Khari Baoli or run a food unit in
          Bawana, Narela or Okhla, the right machine can save you hours
          of manual work every day.
        </p>
      </header>

      {/* Why Delhi Businesses Are Moving to Machine Packing */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Why Delhi Businesses Are Moving to Machine Packing
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Packing by hand works when orders are small. As orders grow,
          problems start to show. Pack weights vary, seals open in
          transit and workers cannot keep up during the festive season.
          A packing machine handles these jobs in one steady flow. It
          measures the product, forms the pouch, fills it and seals it.
        </p>
      </section>

      {/* Machines We Offer in Delhi */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Machines We Offer in Delhi
        </h2>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 mt-4">
          Liquid Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          As a liquid packaging machine manufacturer in Delhi, we build
          machines for free-flowing and semi-thick products such as
          sauces and oils. The{" "}
          <Link
            href="/ffs-liquid-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            FFS liquid packaging machine
          </Link>{" "}
          forms and fills pouches in one cycle and helps keep spills
          low.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Powder Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Spices, flour and other powders can be dusty and sticky. Our{" "}
          <Link
            href="/collar-auger-filling-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            collar auger filling machine
          </Link>{" "}
          uses a rotating screw to push a measured quantity into each
          pouch. If you are looking for a powder packaging machine
          manufacturer in Delhi, share a product sample with us for
          testing.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Fully Automatic Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          For regular, high-volume work, a fully automatic machine
          forms, fills, seals and cuts with very little manual effort.
          For namkeen, pulses and similar items, see our{" "}
          <Link
            href="/fully-automatic-multi-head-weighing-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            multi-head weighing packaging machine
          </Link>
          .
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Flow Wrap Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Biscuits, rusk, soap and other solid items need a wrap that
          fits their shape. Our{" "}
          <Link
            href="/horizontal-flow-wrap-pillow-pack-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            flow wrap pillow pack machine
          </Link>{" "}
          wraps each piece or tray in a sealed pillow pack.
        </p>
      </section>

      {/* How to Pick the Right Machine */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          How to Pick the Right Machine
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-3 leading-7">
          Tell us four things:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800 mb-5">
          {pickItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Our machines cover packs from 2 g sachets to 10 kg bags. Our
          team will suggest a model that fits your work and budget, so
          you do not pay for features you will never use.
        </p>
      </section>

      {/* Support After You Buy */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Support After You Buy
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Buying the machine is only the first step. Our engineers
          install it at your unit and train your operators. We also
          provide{" "}
          <Link
            href="/services-spare-parts"
            className="text-red-600 font-bold hover:no-underline"
          >
            service and spare parts
          </Link>{" "}
          for maintenance and repairs. Every machine comes with a
          warranty against manufacturing defects.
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

      {/* Talk to Us */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Talk to Us
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Looking for a dependable packaging machine manufacturer in
          Delhi? Call{" "}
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
          . We also serve buyers in{" "}
          <Link
            href="/packaging-machine-manufacturer-in-noida"
            className="text-red-600 font-bold hover:no-underline"
          >
            Noida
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
