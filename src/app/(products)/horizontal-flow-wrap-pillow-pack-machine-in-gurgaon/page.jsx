import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: {
    canonical: "/horizontal-flow-wrap-pillow-pack-machine-in-gurgaon",
  },
  title: "Top Horizontal Flow Wrap Pillow Pack Machine in Gurgaon",
  description:
    "Buy Horizontal Flow Wrap Pillow Pack Machine in Gurgaon from Jawla Advance Technology. Get efficient packaging solutions at ₹6 lakh per unit.",
  keywords: ["Horizontal Flow Wrap Pillow Pack Machine in Gurgaon"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/horizontal-flow-wrap-pillow-pack-machine-in-gurgaon#product",
      name: "Horizontal Flow Wrap Pillow Pack Machine in Gurgaon",
      category: "Horizontal Flow Wrap Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/horizontal-flow-wrap-pillow-pack-machine/p1.webp",
      description: "Buy Horizontal Flow Wrap Pillow Pack Machine in Gurgaon from Jawla Advance Technology. Get efficient packaging solutions at ₹6 lakh per unit.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Pack style", value: "Pillow pack, family pack, tray pack" },
        { "@type": "PropertyValue", name: "Film", value: "Heat-sealable laminated roll film up to 550 mm wide" },
        { "@type": "PropertyValue", name: "Sealing", value: "Continuous sealing, leak-proof and tamper-resistant" },
        { "@type": "PropertyValue", name: "Contact parts", value: "High-grade stainless steel" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/horizontal-flow-wrap-pillow-pack-machine-in-gurgaon",
        priceCurrency: "INR",
        price: "600000",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.jawlaadvancetechnology.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "https://www.jawlaadvancetechnology.com/products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Horizontal Flow Wrap Pillow Pack Machine in Gurgaon",
          item: "https://www.jawlaadvancetechnology.com/horizontal-flow-wrap-pillow-pack-machine-in-gurgaon",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who manufactures horizontal flow wrap machines for Gurgaon businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Jawla Advance Technology manufactures horizontal flow wrapping machines at its Ballabgarh, Faridabad facility and supplies packaging machinery to businesses across Gurgaon and Delhi NCR.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of a horizontal flow wrap pillow pack machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed price is ₹6,00,000 per unit. Final purchasing details can be confirmed directly with the manufacturer.",
          },
        },
        {
          "@type": "Question",
          name: "Which products can be packed using this machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can pack biscuits, chocolates, noodles, cakes, rusk, gur, towels, gauze, bearings, cycle tubes and electronic items.",
          },
        },
        {
          "@type": "Question",
          name: "What packaging film does a horizontal flow wrap machine use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It uses heat-sealable laminated roll film with a maximum film width of up to 550 mm.",
          },
        },
        {
          "@type": "Question",
          name: "Can the machine pack multiple products together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It can support family packs, combination packs and tray-packed products, depending on product dimensions and machine configuration.",
          },
        },
        {
          "@type": "Question",
          name: "Is the horizontal flow wrap machine fully automatic?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed model has a semi-automatic operating grade with an electric drive and frequency speed control.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology provide installation and maintenance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Customers can discuss installation, machine setup, operator training, maintenance and spare parts support with the company.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology supply machines in IMT Manesar and Udyog Vihar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The company serves businesses in Gurgaon, Manesar and other industrial locations across Delhi NCR.",
          },
        },
        {
          "@type": "Question",
          name: "What is the warranty period of the machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed machine comes with a one-year warranty.",
          },
        },
        {
          "@type": "Question",
          name: "Can I request a product trial before purchasing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Contact the company to discuss product testing and packaging suitability before placing an order.",
          },
        },
      ],
    },
  ],
};

const machineTechnicalSpecs = [
  { feature: "Usage", spec: "Industrial" },
  { feature: "Material", spec: "Mild Steel" },
  { feature: "Feature", spec: "Highly Efficient" },
  { feature: "Computerized", spec: "No" },
  { feature: "Automatic Grade", spec: "Semi-Automatic" },
  { feature: "Control System", spec: "Frequency Speed Control" },
  { feature: "Drive Type", spec: "Electric" },
  { feature: "Voltage", spec: "220 Volt (V)" },
  { feature: "Warranty", spec: "1 Year" },
];

const foodBakeryProducts = [
  "Biscuits, cookies and rusk",
  "Chocolate bars and confectionery",
  "Cakes and bakery products",
  "Noodles and instant food products",
  "Gur and scotch bars",
];

const industrialNonFoodProducts = [
  "Bearings and cycle tubes",
  "Gauze and sanitary products",
  "Towels and textile products",
  "Electronic components",
  "Tray-packed products",
];

const flowWrapWorkingSteps = [
  { title: "Product Feeding:", desc: "Products are placed on the horizontal infeed conveyor." },
  { title: "Film Feeding:", desc: "Laminated packaging film is supplied through a roll." },
  { title: "Film Forming:", desc: "The film is shaped around the product to create a packaging tube." },
  { title: "Longitudinal Sealing:", desc: "A continuous seal is created along the bottom of the film." },
  { title: "End Sealing:", desc: "Sealing jaws close both ends of the packet." },
  { title: "Cutting:", desc: "Individual pillow packs are separated and collected." },
];

const whyChooseReasons = [
  {
    heading: "1. Product-Based Packaging Solutions",
    text: "We help businesses understand suitable machine configurations based on product dimensions, packaging film and required pack style.",
  },
  {
    heading: "2. Product Trial Facility",
    text: "Customers can discuss product trials with our technical team to evaluate packaging suitability before purchasing.",
  },
  {
    heading: "3. Installation and Operator Training",
    text: "Our team provides installation assistance, machine setup and operator training to help businesses manage packaging operations efficiently.",
  },
  {
    heading: "4. Maintenance and Spare Parts Support",
    text: "We provide preventive maintenance, breakdown assistance and spare parts support to help maintain machine performance.",
  },
  {
    heading: "5. Experience Across Packaging Applications",
    text: "Our packaging machinery serves food processing, bakery, FMCG and industrial businesses with different packaging requirements.",
  },
];

const gurgaonIndustries = [
  { title: "Food Processing:", desc: "Biscuit, chocolate, noodles and snack manufacturers." },
  { title: "Bakeries:", desc: "Cake, rusk and bakery product packaging." },
  { title: "FMCG Companies:", desc: "Retail-ready packaging for consumer products." },
  { title: "Automotive Industries:", desc: "Packaging bearings and selected small components." },
  { title: "Electronics:", desc: "Protective packaging for compatible electronic items." },
  { title: "Healthcare Supplies:", desc: "Packaging gauze and suitable sanitary products." },
];

const tradeInfo = [
  { feature: "Price", value: "₹6,00,000 / Unit" },
  { feature: "Minimum Order Quantity", value: "1 Unit" },
  { feature: "Payment Terms", value: "Cash in Advance (CID)" },
  { feature: "Supply Ability", value: "50 Units Per Month" },
  { feature: "Delivery Time", value: "10 Days" },
  { feature: "Domestic Market", value: "All India" },
];

const faqs = (
  jsonLd["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity || []
).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export default function ProductDetailSection() {
  return (
    <>
      <section className="w-full bg-white font-sans">
        {/* Top Red Header Container */}
        <TopCard
          as="h1"
          title={"Horizontal Flow Wrap Pillow Pack Machine in Gurgaon"}
          image={"/PRODUCTS/horizontal-flow-wrap-pillow-pack-machine/top.webp"}
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={
            "/PRODUCTS/horizontal-flow-wrap-pillow-pack-machine/p1.webp"
          }
          showRating={false}
        >
          <div className="pt-1">
            <h3 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg mb-3">
              Technical Specifications of Horizontal Flow Wrap Pillow Pack
              Machine
            </h3>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="py-2.5 px-4 font-bold text-gray-900">
                      Technical Parameter
                    </th>
                    <th className="py-2.5 px-4 font-bold text-gray-900">
                      Specification
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {machineTechnicalSpecs.map((spec, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      <td className="py-2.5 px-4 font-medium text-gray-800">
                        {spec.feature}
                      </td>
                      <td className="py-2.5 px-4 text-gray-700">
                        {spec.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </MainProductDetails>

        {/* Sample Packaging Products */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-8">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-3">
            Horizontal Flow Wrap Pillow Pack Machine in Gurgaon – Jawla
            Advance Technology
          </h2>
          <div className="relative w-full max-w-2xl h-64 sm:h-72 md:h-68 lg:h-80">
            <Image
              src="/PRODUCTS/horizontal-flow-wrap-pillow-pack-machine/p2.webp"
              alt="Sample Packaging Products"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1024px) 60vw, 650px"
              className="object-contain object-left"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFBFB] py-12 px-4 md:px-8 lg:px-20 text-gray-700 border-t border-gray-200 font-sans space-y-10">
        {/* Intro */}
        <div className="space-y-3">
          <p className="leading-relaxed">
            Jawla Advance Technology provides horizontal flow wrap pillow
            pack machines for businesses in Gurgaon that need efficient
            packaging for food products, bakery items, FMCG goods and
            industrial components. A{" "}
            <Link
              href="/horizontal-flow-wrap-pillow-pack-machine"
              className="text-[#E13538] font-bold hover:underline"
            >
              Horizontal Flow Wrap Pillow Pack Machine in Gurgaon
            </Link>{" "}
            helps manufacturers wrap individual products in laminated film,
            create secure seals and prepare attractive pillow-shaped
            packages for retail and distribution. Our machines are
            designed to support consistent packaging operations and
            improve product presentation.
          </p>
          <p className="leading-relaxed">
            With a manufacturing facility in Ballabgarh, Faridabad, we serve
            businesses across Gurgaon, Manesar and other Delhi NCR
            industrial locations. Our packaging solutions are suitable for
            biscuits, chocolates, noodles, cakes, rusk, towels, bearings,
            electronic items and various solid products.
          </p>
        </div>

        {/* What Is a Horizontal Flow Wrap Pillow Pack Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            What Is a Horizontal Flow Wrap Pillow Pack Machine?
          </h2>
          <p className="leading-relaxed">
            A horizontal flow wrap pillow pack machine is a packaging
            system that wraps individual products in heat-sealable
            laminated film to create pillow-shaped packets. It uses a
            horizontal conveyor to move products through the packaging
            process.
          </p>
          <p className="leading-relaxed">
            <span className="font-bold text-black">Quick Answer: </span>
            Jawla Advance Technology manufactures horizontal flow wrapping
            machines for food, FMCG, bakery and industrial applications.
            The machine supports packaging film up to 550 mm wide and is
            suitable for single products, family packs and tray-packed
            products.
          </p>
          <p className="leading-relaxed">
            Businesses looking for a{" "}
            <span className="font-bold text-black">
              Horizontal Flow Wrap Pillow Pack Machine in Gurgaon
            </span>{" "}
            can use this packaging solution to improve product protection,
            maintain consistent sealing and achieve professional retail
            packaging.
          </p>
        </div>

        {/* Which Products Can Be Packed */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Which Products Can Be Packed Using a Pillow Pack Machine?
          </h2>
          <p className="leading-relaxed">
            The horizontal flow wrapping process is suitable for different
            solid products across multiple industries.
          </p>

          <h3 className="text-black font-bold text-lg mt-4">
            Food and Bakery Products
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {foodBakeryProducts.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3 className="text-black font-bold text-lg mt-4">
            Industrial and Non-Food Products
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {industrialNonFoodProducts.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="leading-relaxed">
            This versatility makes the machine useful for manufacturers
            that handle different product sizes and packaging
            requirements.
          </p>
        </div>

        {/* How Does a Horizontal Flow Wrap Machine Work */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How Does a Horizontal Flow Wrap Machine Work?
          </h2>
          <p className="leading-relaxed">
            The machine follows a continuous packaging process to convert
            laminated film into sealed pillow packs.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            {flowWrapWorkingSteps.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ol>
          <p className="leading-relaxed">
            Since products move horizontally, the process is suitable for
            fragile items such as biscuits, cakes and chocolate bars.
          </p>
        </div>

        {/* Why Choose Jawla Advance Technology in Gurgaon */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Choose Jawla Advance Technology in Gurgaon?
          </h2>
          <p className="leading-relaxed">
            Choosing the right packaging machinery manufacturer is
            important for maintaining production quality and reducing
            operational difficulties. Jawla Advance Technology provides
            packaging machinery along with technical assistance and
            after-sales support.
          </p>
          <div className="space-y-4 pt-2">
            {whyChooseReasons.map((item, index) => (
              <div key={index}>
                <h3 className="text-black font-bold text-lg mb-1">
                  {item.heading}
                </h3>
                <p className="leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="leading-relaxed">
            For businesses searching for a Horizontal Flow Wrap Pillow Pack
            Machine in Gurgaon, we also provide assistance with machine
            selection and packaging requirements.
          </p>
        </div>

        {/* Which Industries in Gurgaon Can Use Flow Wrap Packaging Machines */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Which Industries in Gurgaon Can Use Flow Wrap Packaging
            Machines?
          </h2>
          <p className="leading-relaxed">
            Gurgaon has businesses operating across food processing,
            automotive, electronics, hospitality and FMCG sectors.
            Horizontal flow wrapping can support manufacturers that need
            individual product packaging.
          </p>
          <p className="leading-relaxed">Common applications include:</p>
          <ul className="list-disc pl-5 space-y-2">
            {gurgaonIndustries.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            We serve businesses in IMT Manesar, Udyog Vihar, Sohna Road,
            Sector 37 and other industrial locations around Gurgaon.
          </p>
        </div>

        {/* Price */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Price of Horizontal Flow Wrap Pillow Pack Machine
          </h2>
          <p className="leading-relaxed">
            The listed price of Jawla Advance Technology&apos;s Horizontal
            Flow Wrap Pillow Pack Machine is ₹6,00,000 per unit.
          </p>
          <p className="leading-relaxed">Trade Information</p>
          <div className="overflow-x-auto border border-gray-200 rounded-sm">
            <table className="w-full text-left border-collapse text-base text-gray-700">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-3 font-bold text-black border-r border-gray-200 w-1/2">
                    Details
                  </th>
                  <th className="p-3 font-bold text-black w-1/2">Price</th>
                </tr>
              </thead>
              <tbody>
                {tradeInfo.map((spec, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 last:border-b-0"
                  >
                    <td className="p-3 font-semibold text-black border-r border-gray-200">
                      {spec.feature}
                    </td>
                    <td className="p-3 text-gray-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed">
            Businesses looking for a Horizontal Flow Wrap Pillow Pack
            Machine in Gurgaon can contact our team to confirm current
            pricing, product suitability and delivery details.
          </p>
        </div>

        {/* Get a Quote */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Get a Quote for a Horizontal Flow Wrap Pillow Pack Machine in
            Gurgaon
          </h2>
          <p className="leading-relaxed">
            Planning to upgrade your packaging process? Jawla Advance
            Technology offers practical packaging machinery solutions for
            businesses that need consistent sealing, attractive pillow
            packs and reliable industrial performance.
          </p>
          <p className="leading-relaxed">
            Share your product dimensions, packaging film requirements and
            preferred pack style with our team. We can help you understand
            machine specifications, pricing and installation requirements.
          </p>
          <p className="leading-relaxed">
            Contact Jawla Advance Technology today to discuss your
            packaging requirements and request a quotation.
          </p>
          <p className="leading-relaxed">
            <Link
              href="/contact"
              className="text-[#E13538] font-bold hover:underline"
            >
              Contact Our Team
            </Link>
          </p>
        </div>

        {/* FAQs */}
        <div className="space-y-4 pt-2">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-1">
                <p className="font-bold text-gray-800">
                  {index + 1}. {faq.question}
                </p>
                <p className="leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
