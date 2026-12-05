import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: { canonical: "/horizontal-rotary-machine-in-faridabad" },
  title: "Best Horizontal Rotary Machine in Faridabad",
  description:
    "Looking for a horizontal rotary machine in Faridabad? Get packaging solutions for tea, spices, sugar and powders from Jawla Advance Technology.",
  keywords: ["Horizontal Rotary Machine in Faridabad"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/horizontal-rotary-machine-in-faridabad#product",
      name: "Horizontal Rotary Machine in Faridabad",
      category: "Rotary Pouch Packing Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/horizontal-rotary-machine/p1.webp",
      description: "Looking for a horizontal rotary machine in Faridabad? Get packaging solutions for tea, spices, sugar and powders from Jawla Advance Technology.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Mechanism", value: "Rotary forming, filling and sealing" },
        { "@type": "PropertyValue", name: "Typical products", value: "Tea, sugar, spices, washing powder, mouth freshener, pan masala" },
        { "@type": "PropertyValue", name: "Body", value: "Powder coated" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/horizontal-rotary-machine-in-faridabad",
        priceCurrency: "INR",
        price: "0",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          description: "Price upon request / Custom quotation based on machine configuration",
        },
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
          name: "Horizontal Rotary Machine in Faridabad",
          item: "https://www.jawlaadvancetechnology.com/horizontal-rotary-machine-in-faridabad",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a horizontal rotary machine used for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A horizontal rotary machine is used for pouch packaging operations such as pouch handling, product filling and sealing. It is commonly considered for tea, spices, sugar, washing powder, mouth freshener and compatible granule-based products.",
          },
        },
        {
          "@type": "Question",
          name: "Which products can be packed in this machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depending on the filling system, it can handle products such as tea, sugar, spices, detergent powder, mouth freshener, pan masala, seeds and selected granules.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of a horizontal rotary machine in Faridabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The price depends on the machine configuration, filling mechanism, pouch dimensions and production requirements. Contact Jawla Advance Technology for a quotation based on your application.",
          },
        },
        {
          "@type": "Question",
          name: "How does a horizontal rotary packaging machine work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine moves pouches through different stations for pouch loading, opening, product filling, heat sealing and finished pouch discharge.",
          },
        },
        {
          "@type": "Question",
          name: "Can this machine pack both powders and granules?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can be configured for compatible powder and granule products. The correct filling arrangement depends on the product's flow properties and required filling quantity.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology provide installation support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Jawla Advance Technology provides installation assistance, machine setup guidance and operator training, along with maintenance and spare-part support.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Jawla Advance Technology located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The manufacturing facility is located in Sarurpur Industrial Area, Ballabgarh, Faridabad, Haryana. Customers can contact the company for machine details, product trials and packaging requirements.",
          },
        },
        {
          "@type": "Question",
          name: "How can I select the right rotary packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Consider the product type, pouch size, filling quantity, packaging material and required production output. Sharing these details with the manufacturer helps identify a suitable machine configuration.",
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
  { feature: "Voltage", spec: "220 Volt (v)" },
  { feature: "Warranty", spec: "1 Year" },
];

const productApplications = [
  { title: "Food products:", desc: "Tea, sugar, spices, grains and selected powdered food items." },
  { title: "FMCG products:", desc: "Mouth freshener, pan masala and other small-pack consumer products." },
  { title: "Home care products:", desc: "Washing powder, detergent and cleaning powders." },
  { title: "Agricultural products:", desc: "Seeds, fertiliser granules and similar materials." },
  { title: "Other industrial products:", desc: "Selected powders and granules compatible with the filling system." },
];

const workingSteps = [
  { title: "1. Pouch Loading:", desc: "Empty pouches are placed into the pouch-holding system so they can move through the rotary stations." },
  { title: "2. Pouch Opening:", desc: "The machine opens the pouch to prepare it for product filling." },
  { title: "3. Product Filling:", desc: "The filling mechanism dispenses the required quantity of product into the pouch. The filling system is selected according to whether the product is powder, granules or another suitable material." },
  { title: "4. Heat Sealing:", desc: "The filled pouch moves to the sealing station, where heat is applied to close the package securely." },
  { title: "5. Finished Pouch Discharge:", desc: "The sealed pouches are released for collection, inspection and further packing." },
];

const keyFeatures = [
  "Coordinated packaging operations: Different stations perform pouch handling, filling and sealing in sequence.",
  "Consistent filling: The filling system helps maintain the required quantity in each pouch when correctly configured.",
  "Secure sealing: Heat sealing helps close pouches and protect the packed product.",
  "Flexible applications: The machine can be configured for compatible powders and granules.",
  "Reduced manual handling: Automated pouch movement can reduce repetitive handling during packaging.",
  "Industrial construction: A suitable machine structure supports regular production requirements.",
  "Improved product presentation: Uniformly filled and sealed pouches help create a more organised appearance for retail distribution.",
];

const supportList = [
  "Application guidance: Discuss your product, pouch size and filling requirements with our team.",
  "Machine configuration: Get guidance on selecting a suitable filling and packaging arrangement.",
  "Product trial discussion: Check machine suitability and packaging performance before finalising the requirements.",
  "Installation assistance: Get support with machine installation and commissioning.",
  "Operator training: Learn the basic operating procedures, cleaning process and routine maintenance.",
  "After-sales support: Contact our team for maintenance guidance and spare-part requirements.",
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
          title={"Horizontal Rotary Machine in Faridabad"}
          image={"/PRODUCTS/horizontal-rotary-machine/top.webp"}
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={"/PRODUCTS/horizontal-rotary-machine/p1.webp"}
          showRating={false}
        >
          <div className="pt-1">
            <h3 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg mb-3">
              Technical Specification of Horizontal Rotary Machine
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
            Horizontal Rotary Machine in Faridabad – Jawla Advance
            Technology
          </h2>
          <div className="relative w-full max-w-2xl h-64 sm:h-72 md:h-68 lg:h-80">
            <Image
              src="/PRODUCTS/horizontal-rotary-machine/p2.webp"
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
            Jawla Advance Technology manufactures horizontal rotary
            packaging machines for businesses that need efficient and
            consistent pouch packaging. Our{" "}
            <Link
              href="/horizontal-rotary-machine"
              className="text-[#E13538] font-bold hover:underline"
            >
              Horizontal Rotary Machine In Faridabad
            </Link>{" "}
            is suitable for packing products such as tea, sugar, spices,
            washing powder, mouth freshener, pan masala and other powder or
            granule-based materials. The machine uses a rotary packaging
            system to perform pouch handling, product filling and sealing
            in a coordinated process.
          </p>
          <p className="leading-relaxed">
            With our manufacturing facility in Ballabgarh, Faridabad, we
            serve food manufacturers, FMCG companies, chemical industries
            and other businesses looking for reliable packaging machinery.
            We also provide machine setup guidance, installation
            assistance, operator training and after-sales support.
          </p>
        </div>

        {/* What Is a Horizontal Rotary Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            What Is a Horizontal Rotary Packaging Machine?
          </h2>
          <p className="leading-relaxed">
            A horizontal rotary packaging machine is industrial equipment
            designed to fill and seal products in suitable pouches. Its
            rotating mechanism moves pouches through different stations,
            with each station performing a specific packaging operation.
          </p>
          <p className="leading-relaxed">
            This system helps manufacturers organise pouch packaging,
            reduce repetitive manual handling and maintain consistency
            across production batches. A{" "}
            <span className="font-bold text-black">
              Horizontal Rotary Machine In Faridabad
            </span>{" "}
            can be a suitable choice for businesses that need an efficient
            solution for regular small-pouch packaging.
          </p>
        </div>

        {/* Which Products Can Be Packed */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Which Products Can Be Packed Using This Machine?
          </h2>
          <p className="leading-relaxed">
            The machine can be configured for different products depending
            on their texture, flow characteristics, filling quantity and
            packaging requirements.
          </p>
          <p className="leading-relaxed">Common applications include:</p>
          <ul className="list-disc pl-5 space-y-2">
            {productApplications.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Before purchasing a Horizontal Rotary Machine In Faridabad,
            manufacturers should confirm product compatibility, pouch
            dimensions, filling quantity and required production capacity.
            These details help determine the right machine configuration
            for their application.
          </p>
        </div>

        {/* How Does a Horizontal Rotary Packaging Machine Work */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How Does a Horizontal Rotary Packaging Machine Work?
          </h2>
          <p className="leading-relaxed">
            The machine carries out packaging through a series of
            coordinated operations. The exact arrangement depends on the
            machine model and pouch configuration.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            {workingSteps.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ol>
          <p className="leading-relaxed">
            This organised process helps manufacturers improve their
            packaging workflow and maintain consistent pouch presentation.
          </p>
        </div>

        {/* Key Features and Benefits */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Key Features and Benefits
          </h2>
          <p className="leading-relaxed">
            Choosing suitable packaging equipment can improve production
            flow, reduce manual work and support consistent packaging
            quality. A Horizontal Rotary Machine In Faridabad offers
            several benefits for suitable packaging applications:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {keyFeatures.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Actual output and performance depend on product
            characteristics, pouch size, filling quantity and machine
            configuration.
          </p>
        </div>

        {/* Why Choose Jawla Advance Technology */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Choose Jawla Advance Technology?
          </h2>
          <p className="leading-relaxed">
            Jawla Advance Technology provides packaging machinery solutions
            for manufacturers looking for practical equipment and
            technical assistance. We understand that different businesses
            have different packaging requirements, so selecting the right
            machine should begin with the product and production needs.
          </p>
          <p className="leading-relaxed">
            Here is how we support our customers:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {supportList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            If you are comparing packaging equipment for your production
            unit, our team can help you understand whether a Horizontal
            Rotary Machine In Faridabad is suitable for your product and
            packaging process.
          </p>
        </div>

        {/* Manufacturer and Supplier in Faridabad */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Horizontal Rotary Machine Manufacturer and Supplier in
            Faridabad
          </h2>
          <p className="leading-relaxed">
            Jawla Advance Technology manufactures and supplies horizontal
            rotary packaging machines for businesses in Faridabad. Our
            manufacturing facility is located in Ballabgarh, Faridabad,
            where customers can discuss their packaging requirements,
            machine configuration and product applications directly with
            our team.
          </p>
          <p className="leading-relaxed">
            We focus on understanding your product type, pouch dimensions
            and filling requirements before suggesting a suitable
            packaging solution. Businesses can also contact our team to
            discuss machine pricing, installation and delivery details.
          </p>
          <p className="leading-relaxed">
            Factory Address: Plot No. 51/A, Gali No. 1, Sarurpur Industrial
            Area, Sohna Road, Ballabgarh, Faridabad, Haryana – 121004,
            India.
          </p>
          <p className="leading-relaxed">
            If you are looking for a reliable Horizontal Rotary Machine In
            Faridabad, contact{" "}
            <Link
              href="/contact"
              className="text-[#E13538] font-bold hover:underline"
            >
              Jawla Advance Technology
            </Link>{" "}
            to discuss your product type, pouch size, filling requirements
            and machine pricing. Our team will help you identify a
            suitable packaging solution for your business.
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
