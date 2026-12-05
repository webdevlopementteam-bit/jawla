import React from "react";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: { canonical: "/ffs-liquid-packaging-machine-in-faridabad" },
  title: "Best FFS Liquid Packaging Machine in Faridabad",
  description:
    "Buy FFS Liquid Packaging Machine in Faridabad from Jawla Advance Technology. Get automatic liquid filling, sealing and reliable packaging solutions.",
  keywords: ["FFS Liquid Packaging Machine in Faridabad"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/ffs-liquid-packaging-machine-in-faridabad#product",
      name: "FFS Liquid Packaging Machine in Faridabad",
      category: "Liquid Packaging Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/ffs-liquid-packaging-machine/p1.webp",
      description: "Buy FFS Liquid Packaging Machine in Faridabad from Jawla Advance Technology. Get automatic liquid filling, sealing and reliable packaging solutions.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Filling range", value: "2 ml to 100 ml" },
        { "@type": "PropertyValue", name: "Output", value: "50 to 60 pouches per minute" },
        { "@type": "PropertyValue", name: "Dosing system", value: "Piston dosing" },
        { "@type": "PropertyValue", name: "Contact parts", value: "Anti-corrosion stainless steel" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/ffs-liquid-packaging-machine-in-faridabad",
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
          name: "FFS Liquid Packaging Machine in Faridabad",
          item: "https://www.jawlaadvancetechnology.com/ffs-liquid-packaging-machine-in-faridabad",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who manufactures FFS liquid packaging machines in Faridabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Jawla Advance Technology manufactures liquid packaging machinery at its facility in Ballabgarh, Faridabad. The company provides automatic packaging solutions for different liquid products.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of an FFS liquid packaging machine in Faridabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The price depends on machine specifications, filling capacity and additional requirements. Contact Jawla Advance Technology for the latest quotation.",
          },
        },
        {
          "@type": "Question",
          name: "Which products can be packed using an FFS liquid packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can pack edible oil, shampoo, hair oil, liquid soap, syrups, sauces, lubricants and other compatible liquid products.",
          },
        },
        {
          "@type": "Question",
          name: "What is the filling capacity of a liquid pouch packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The liquid packaging machine supports a filling range of 2 ml to 100 ml, depending on the required pouch size and product application.",
          },
        },
        {
          "@type": "Question",
          name: "How many pouches can an automatic liquid packaging machine produce per minute?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine offers an approximate production capacity of 50–60 pouches per minute. Actual output depends on liquid viscosity, pouch dimensions and operating conditions.",
          },
        },
        {
          "@type": "Question",
          name: "Can an FFS machine pack thick liquids like shampoo and syrup?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A piston dosing system is suitable for handling relatively thick liquids such as shampoo, oils and syrups, subject to product compatibility.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology provide installation and maintenance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The company provides installation, commissioning, operator training, preventive maintenance, breakdown assistance and spare parts support.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Jawla Advance Technology located in Faridabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The manufacturing facility is located at Plot No. 51/A, Gali No. 1, Sarurpur Industrial Area, Sohna Road, Ballabgarh, Faridabad, Haryana – 121004.",
          },
        },
        {
          "@type": "Question",
          name: "Can I visit the factory before purchasing a packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can contact Jawla Advance Technology to arrange a factory visit and discuss your packaging requirements with the team.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology supply machines outside Faridabad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The company supplies packaging machinery across Delhi NCR, other parts of India and international markets.",
          },
        },
      ],
    },
  ],
};

const foodBeverageProducts = [
  "Edible oil and ghee",
  "Sauces and syrups",
  "Liquid chocolate",
  "Milk, water and juice",
];

const personalCareProducts = [
  "Shampoo and conditioner",
  "Hair oil",
  "Liquid soap and hand wash",
  "Lotion and other compatible cosmetic liquids",
];

const industrialProducts = [
  "Lubricants",
  "Compatible industrial oils",
  "Cleaning liquids",
  "Selected chemical products",
];

const ffsWorkingSteps = [
  { title: "Film Feeding:", desc: "Laminated packaging film is supplied to the machine through a roll." },
  { title: "Pouch Formation:", desc: "The film is shaped into the required pouch format." },
  { title: "Initial Sealing:", desc: "The machine creates the necessary seals to form the pouch." },
  { title: "Liquid Filling:", desc: "A piston dosing system fills the required quantity of liquid." },
  { title: "Final Sealing:", desc: "The filled pouch is sealed to help prevent leakage." },
  { title: "Cutting:", desc: "Individual pouches are separated and collected for further packaging or distribution." },
];

const whyChooseReasons = [
  {
    heading: "1. Local Manufacturing Facility",
    text: "Our factory is located in Sarurpur Industrial Area, Ballabgarh, Faridabad. Businesses can connect with our team to discuss their requirements and arrange a factory visit.",
  },
  {
    heading: "2. Accurate Liquid Filling",
    text: "The piston dosing system helps maintain consistent filling quantities across individual sachets and reduces unnecessary product wastage.",
  },
  {
    heading: "3. Hygienic Packaging Construction",
    text: "Anti-corrosion stainless steel is used for product-contact parts to support hygienic liquid packaging requirements.",
  },
  {
    heading: "4. Installation and Operator Training",
    text: "We provide installation, commissioning and operator training to help businesses start their packaging operations efficiently.",
  },
  {
    heading: "5. Maintenance and Spare Parts",
    text: "Our support services include preventive maintenance, breakdown assistance and genuine spare parts to help maintain machine performance.",
  },
  {
    heading: "6. Solutions for Different Industries",
    text: "Our packaging machinery supports food processing, cosmetics, personal care, FMCG and selected industrial applications.",
  },
];

const benefits = [
  "Reduced Manual Labour: Automates pouch forming, filling and sealing operations.",
  "Consistent Filling: Helps maintain uniform liquid quantities in individual sachets.",
  "Less Product Wastage: Accurate piston dosing helps minimise overfilling.",
  "Better Packaging Quality: Uniform sealing improves the appearance and handling of packaged products.",
  "Improved Production Speed: An approximate output of 50–60 pouches per minute supports regular production requirements.",
  "Convenient Packaging: Small sachets are suitable for retail sales, promotional packs and single-use products.",
];

const servedLocations = [
  "Ballabgarh",
  "NIT Faridabad",
  "Sector 24 and Sector 25",
  "IMT Faridabad",
  "Gurugram",
  "Delhi",
  "Noida",
  "Greater Noida",
  "Ghaziabad",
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
          title={"FFS Liquid Packaging Machine in Faridabad"}
          image={"/PRODUCTS/normal-ffs-packaging-machine-jat-301/top.webp"}
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={"/PRODUCTS/ffs-liquid-packaging-machine/p1.webp"}
          sampleImage={"/PRODUCTS/ffs-liquid-packaging-machine/p2.webp"}
          productTitle={"FFS Liquid Packaging Machine in Faridabad"}
          productDescription={"Shampoo, Oils, Lubricant, Liquid Chocolate etc."}
          productTagline={"Quickly Sealing the Novelty of Liquid Products"}
        />
      </section>

      <section className="w-full bg-[#FBFBFB] py-12 px-4 md:px-8 lg:px-20 text-gray-700 border-t border-gray-200 font-sans space-y-10">
        {/* Intro */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            FFS Liquid Packaging Machine in Faridabad – Jawla Advance
            Technology
          </h2>
          <p className="leading-relaxed">
            Looking for a reliable{" "}
            <Link
              href="/ffs-liquid-packaging-machine"
              className="text-[#E13538] font-bold hover:underline"
            >
              FFS Liquid Packaging Machine in Faridabad
            </Link>{" "}
            for your manufacturing business? Jawla Advance Technology LLP
            provides automatic liquid packaging machines designed to fill
            and seal different liquid products into uniform, leak-resistant
            sachets. Our machines are suitable for businesses that need
            accurate filling, hygienic packaging and consistent production
            output.
          </p>
          <p className="leading-relaxed">
            Located in Ballabgarh, Faridabad, we manufacture packaging
            machinery for industries dealing in edible oil, shampoo, liquid
            soap, hair oil, lubricants, syrups and other compatible liquid
            products. Our liquid packaging solutions help manufacturers
            reduce manual work, improve packaging efficiency and maintain
            consistent product quality.
          </p>
        </div>

        {/* Automatic FFS Liquid Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Automatic FFS Liquid Packaging Machine in Faridabad
          </h2>
          <p className="leading-relaxed">
            An FFS (Form Fill Seal) liquid packaging machine combines pouch
            forming, liquid filling, sealing and cutting into one automated
            process. It allows manufacturers to pack liquid products in
            small sachets without depending on separate manual packaging
            operations.
          </p>
          <p className="leading-relaxed">
            At Jawla Advance Technology, our{" "}
            <span className="font-bold text-black">
              FFS Liquid Packaging Machine in Faridabad
            </span>{" "}
            uses a piston dosing system for measured liquid filling. It
            supports filling volumes from 2 ml to 100 ml and delivers an
            approximate production output of 50–60 pouches per minute,
            depending on the product and operating conditions.
          </p>
          <p className="leading-relaxed">
            The machine is designed for businesses looking for reliable
            liquid pouch packaging for retail, hospitality, FMCG and
            industrial applications.
          </p>
        </div>

        {/* Products That Can Be Packed */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Products That Can Be Packed Using Our Liquid Packaging Machine
          </h2>
          <p className="leading-relaxed">
            Our liquid packaging machines are suitable for different
            industries that require small-volume liquid sachet packaging.
          </p>

          <h3 className="text-black font-bold text-lg mt-4">
            Food and Beverage Products
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {foodBeverageProducts.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3 className="text-black font-bold text-lg mt-4">
            Personal Care and Cosmetic Products
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {personalCareProducts.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3 className="text-black font-bold text-lg mt-4">
            Industrial Products
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {industrialProducts.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="leading-relaxed">
            The suitability of the machine depends on product viscosity,
            filling volume and packaging material. Our team can help you
            evaluate these requirements before purchasing.
          </p>
        </div>

        {/* How Does an FFS Liquid Packaging Machine Work */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How Does an FFS Liquid Packaging Machine Work?
          </h2>
          <p className="leading-relaxed">
            The Form Fill Seal process combines multiple packaging
            operations into a continuous workflow.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            {ffsWorkingSteps.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ol>
          <p className="leading-relaxed">
            This automated process helps manufacturers maintain uniform
            filling and improve overall packaging productivity.
          </p>
        </div>

        {/* Why Choose Jawla Advance Technology */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Choose Jawla Advance Technology for an FFS Liquid Packaging
            Machine in Faridabad?
          </h2>
          <p className="leading-relaxed">
            Choosing the right packaging machinery manufacturer is important
            for maintaining production quality and long-term operational
            efficiency. Jawla Advance Technology LLP offers packaging
            solutions along with installation, training and technical
            support.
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
        </div>

        {/* Benefits */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Benefits of Using an Automatic Liquid Packaging Machine
          </h2>
          <p className="leading-relaxed">
            An automatic packaging system can improve several aspects of
            daily manufacturing operations.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {benefits.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Serving Faridabad and Nearby Industrial Areas */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Serving Faridabad and Nearby Industrial Areas
          </h2>
          <p className="leading-relaxed">
            Jawla Advance Technology serves manufacturers and businesses
            looking for packaging machinery in Faridabad and surrounding
            industrial locations.
          </p>
          <p className="leading-relaxed">
            Our local manufacturing presence in Ballabgarh makes it
            convenient for businesses in Faridabad to connect with our team
            for machine discussions, technical consultations and factory
            visits.
          </p>
          <p className="leading-relaxed">We also serve customers across:</p>
          <ul className="list-disc pl-5 space-y-2">
            {servedLocations.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Businesses searching for an FFS Liquid Packaging Machine in
            Faridabad can discuss their product requirements, filling
            capacity and packaging preferences directly with our technical
            team.
          </p>
        </div>

        {/* Installation, Training and After-Sales Support */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Installation, Training and After-Sales Support
          </h2>
          <p className="leading-relaxed">
            Purchasing packaging machinery is only one part of setting up an
            efficient production line. Proper installation, operator
            training and maintenance are equally important.
          </p>
          <p className="leading-relaxed">
            Jawla Advance Technology provides installation and commissioning
            assistance, operator training, preventive maintenance,
            breakdown support and genuine spare parts.
          </p>
          <p className="leading-relaxed">
            Our team also assists customers in understanding machine
            operation, filling adjustments and packaging requirements. We
            supply packaging machinery across India and cater to
            international markets as well.
          </p>
        </div>

        {/* Get the Best FFS Liquid Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Get the Best FFS Liquid Packaging Machine in Faridabad
          </h2>
          <p className="leading-relaxed">
            Planning to automate your liquid pouch packaging process? Jawla
            Advance Technology LLP offers practical packaging solutions for
            manufacturers looking to improve filling accuracy, production
            efficiency and packaging consistency.
          </p>
          <p className="leading-relaxed">
            If you need an{" "}
            <span className="font-bold text-black">
              FFS Liquid Packaging Machine in Faridabad
            </span>
            , share your product details, liquid viscosity, required pouch
            size and expected production capacity with our team.
          </p>
          <p className="leading-relaxed">
            Our experts will help you understand the suitable machine
            configuration and provide information about pricing, technical
            specifications and installation.
          </p>
          <p className="leading-relaxed">
            Contact Jawla Advance Technology LLP today to discuss your
            liquid packaging requirements.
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
