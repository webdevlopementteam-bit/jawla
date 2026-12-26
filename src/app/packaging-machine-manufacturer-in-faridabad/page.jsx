import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/packaging-machine-manufacturer-in-faridabad" },
  title: "Packaging Machine Manufacturer in Faridabad | Jawla",
  description:
    "Visit Jawla, a packaging machine manufacturer in Faridabad. See liquid, powder, flow wrap and automatic machines run at our Ballabgarh factory.",
  keywords: ["packaging machine manufacturer in Faridabad"],
};

const SITE_URL = "https://www.jawlaadvancetechnology.com";
const PAGE_URL = `${SITE_URL}/packaging-machine-manufacturer-in-faridabad`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Packaging Machine Manufacturer in Faridabad | Jawla",
      description:
        "Visit Jawla, a packaging machine manufacturer in Faridabad. See liquid, powder, flow wrap and automatic machines run at our Ballabgarh factory.",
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
          name: "Packaging Machine Manufacturer in Faridabad",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is your factory address?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Plot No. 51/A, Gali No. 1, Sarurpur Industrial Area, Sohna Road, Ballabgarh, Faridabad, Haryana 121004.",
          },
        },
        {
          "@type": "Question",
          name: "Should I book before visiting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is a good idea to call first, so the team can plan a suitable demo.",
          },
        },
        {
          "@type": "Question",
          name: "Do you make semi-automatic machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. They suit startups and smaller production needs.",
          },
        },
        {
          "@type": "Question",
          name: "Can I get spare parts directly?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We supply spare parts from our Faridabad factory.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also export machines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We have supplied machines to clients in 25+ countries.",
          },
        },
      ],
    },
  ],
};

const localBenefits = [
  "Test your own product before you pay",
  "Discuss changes face to face",
  "Send operators to understand the machine",
  "Arrange service and spare parts more easily",
];

const visitChecklist = [
  "Is the pack weight steady across several pouches?",
  "Are the seals clean and strong?",
  "How long does it take to change the pack size?",
  "Can your operator understand the controls?",
  "Which parts need regular cleaning or replacement?",
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function PackagingMachineManufacturerInFaridabad() {
  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-5 sm:py-6 md:py-8 font-sans text-gray-900 leading-relaxed bg-white">
      {/* Header Section */}
      <header className="mb-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-5 tracking-tight leading-tight text-gray-900">
          Packaging Machine Manufacturer in Faridabad
        </h1>

        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Jawla Advance Technology LLP is a packaging machine
          manufacturer in Faridabad, with its factory in Sarurpur
          Industrial Area, Sohna Road, Ballabgarh. This is our home
          ground. You can walk in, watch a machine work and speak with
          the people who build it.
        </p>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          For more than 19 years, we have made machines for businesses
          that need reliable daily packing without a complicated setup.
        </p>
      </header>

      {/* The Benefit of Buying Local */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          The Benefit of Buying Local
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-3 leading-7">
          A machine is a long-term purchase, so the seller's location
          matters. When your supplier is in the same city, you can:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800 mb-5">
          {localBenefits.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Units in Sector 24, Sector 25, NIT, Ballabgarh and Sarurpur
          can reach us without planning a long trip.
        </p>
      </section>

      {/* What We Build in Faridabad */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          What We Build in Faridabad
        </h2>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 mt-4">
          Liquid Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          As a liquid packaging machine manufacturer in Faridabad, we
          make pouch machines for liquids and pastes. The{" "}
          <Link
            href="/ffs-liquid-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            FFS liquid packing machine
          </Link>{" "}
          fills and seals in a continuous cycle. Bring your liquid for
          a trial, as thickness and foam affect filling.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Powder Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          We are also a powder packaging machine manufacturer in
          Faridabad for masala, flour, mixes and other powders. An{" "}
          <Link
            href="/collar-auger-filling-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            auger filler
          </Link>{" "}
          gives controlled filling where powders do not flow freely.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Fully Automatic Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-5 leading-7">
          Our fully automatic packaging machine options suit units
          with regular volume. Choose a{" "}
          <Link
            href="/normal-ffs-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            normal FFS machine
          </Link>{" "}
          for everyday pouch packing or a{" "}
          <Link
            href="/horizontal-rotary-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            horizontal rotary machine
          </Link>{" "}
          for ready-made pouch applications.
        </p>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Flow Wrap Packaging Machine
        </h3>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Rusk, biscuits and other solid products can be packed in
          pillow packs on our{" "}
          <Link
            href="/horizontal-flow-wrap-pillow-pack-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            flow wrap machine
          </Link>
          . Bakeries can also see the{" "}
          <Link
            href="/best-automatic-family-pack-rusk-packaging-machine"
            className="text-red-600 font-bold hover:no-underline"
          >
            family pack rusk and biscuit machine
          </Link>
          .
        </p>
      </section>

      {/* What to Check During a Factory Visit */}
      <section className="mb-1 border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          What to Check During a Factory Visit
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 mb-3 leading-7">
          A short demo tells you more than a long brochure. While the
          machine runs, check these points:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] md:text-base text-gray-800 mb-5">
          {visitChecklist.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Ask us all of these. Clear answers now can prevent problems
          later. After purchase, our team provides installation,
          training and service support.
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

      {/* Visit Our Factory */}
      <section className="border-t border-gray-100 pt-6 sm:pt-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 sm:mb-5 tracking-tight leading-tight text-gray-900">
          Visit Our Factory
        </h2>
        <p className="text-sm sm:text-[15px] md:text-base text-gray-800 leading-7">
          Meet a packaging machine manufacturer in Faridabad and see the
          work for yourself. Call{" "}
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
            book your visit
          </Link>
          . For nearby areas, see our{" "}
          <Link
            href="/packaging-machine-manufacturer-in-gurugram"
            className="text-red-600 font-bold hover:no-underline"
          >
            Gurugram
          </Link>{" "}
          and{" "}
          <Link
            href="/packaging-machine-manufacturer-in-delhi"
            className="text-red-600 font-bold hover:no-underline"
          >
            Delhi
          </Link>{" "}
          pages.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
