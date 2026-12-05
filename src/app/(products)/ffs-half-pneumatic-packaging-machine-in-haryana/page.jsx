import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: {
    canonical: "/ffs-half-pneumatic-packaging-machine-in-haryana",
  },
  title: "Best FFS Half Pneumatic Packaging Machine in Haryana",
  description:
    "Buy FFS Half Pneumatic Packaging Machine in Haryana from Jawla Advance Technology. Pack spices, tea and granules with 2–300 g filling capacity.",
  keywords: ["FFS Half Pneumatic Packaging Machine in Haryana"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/ffs-half-pneumatic-packaging-machine-in-haryana#product",
      name: "FFS Half Pneumatic Packaging Machine in Haryana",
      category: "Half Pneumatic Packaging Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/ffs-half-pneumatic-packaging-machine/p1.webp",
      description: "Buy FFS Half Pneumatic Packaging Machine in Haryana from Jawla Advance Technology. Pack spices, tea and granules with 2–300 g filling capacity.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Pack size", value: "2 g to 300 g" },
        { "@type": "PropertyValue", name: "Output", value: "Up to 60 pouches per minute" },
        { "@type": "PropertyValue", name: "Filling system", value: "Volumetric cup filler" },
        { "@type": "PropertyValue", name: "Sealing", value: "Centre seal, airtight and leak-proof" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/ffs-half-pneumatic-packaging-machine-in-haryana",
        priceCurrency: "INR",
        price: "250000",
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
          name: "FFS Half Pneumatic Packaging Machine in Haryana",
          item: "https://www.jawlaadvancetechnology.com/ffs-half-pneumatic-packaging-machine-in-haryana",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is an FFS half pneumatic packaging machine used for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is used to form, fill and seal pouches containing products such as spices, tea, coffee, namkeen, henna powder, detergent and compatible granular materials.",
          },
        },
        {
          "@type": "Question",
          name: "What is the packing range of this machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine supports a packing range of approximately 2 g to 300 g, depending on the product and filling cup configuration.",
          },
        },
        {
          "@type": "Question",
          name: "What is the production capacity of the half pneumatic packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine can produce up to 60 pouches per minute. Actual output depends on product flow, pouch size and operating conditions.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of an FFS half pneumatic packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed price is ₹2,50,000 per unit. Contact Jawla Advance Technology to confirm current pricing and machine availability.",
          },
        },
        {
          "@type": "Question",
          name: "Does a half pneumatic packaging machine require an air compressor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It requires a suitable compressed air supply to operate its pneumatic functions. The air supply arrangement should be planned according to the machine requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Is this machine suitable for small manufacturing businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Its semi-automatic operation makes it a practical option for small and medium-sized manufacturers moving from manual pouch packing to machine-based packaging.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology provide installation and operator training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The company provides installation assistance, machine setup guidance and operator training, along with maintenance and spare-parts support.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Jawla Advance Technology's manufacturing facility located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The manufacturing facility is situated in Sarurpur Industrial Area, Ballabgarh, Faridabad, Haryana – 121004, India. Customers can contact the team for machine demonstrations and packaging requirements.",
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

const packableApplications = [
  { title: "Spices and masala:", desc: "Turmeric, chilli powder, coriander powder and blended spices." },
  { title: "Tea and coffee:", desc: "Loose tea, coffee powder and other suitable products." },
  { title: "Namkeen and snacks:", desc: "Selected namkeen and small snack products." },
  { title: "Detergent:", desc: "Washing powder and other compatible cleaning products." },
  { title: "Henna powder:", desc: "Small retail and sample pouches." },
  { title: "Granular products:", desc: "Pulses, seeds and other free-flowing materials." },
];

const workingSteps = [
  { title: "1. Product Feeding:", desc: "The product is loaded into the hopper and supplied to the filling arrangement." },
  { title: "2. Quantity Measurement:", desc: "The cup filling system measures the required product quantity according to the selected pack weight and cup configuration." },
  { title: "3. Pouch Formation:", desc: "Packaging film is used to create the required pouch shape through the machine's forming arrangement." },
  { title: "4. Product Filling:", desc: "The measured quantity is transferred into the formed pouch." },
  { title: "5. Pneumatic Sealing:", desc: "The pneumatic mechanism applies sealing pressure to close the pouch securely." },
  { title: "6. Finished Pouch Collection:", desc: "The packed pouches are discharged for inspection, counting and further distribution." },
];

const benefits = [
  "Controlled filling: The cup filling arrangement supports repeatable filling quantities when correctly configured.",
  "Secure pouch sealing: Pneumatic sealing helps create firm and consistent pouch seals.",
  "Flexible pack range: Suitable configurations can handle pouch quantities from 2 g to 300 g.",
  "Improved productivity: Output of up to 60 pouches per minute can help reduce manual packaging time.",
  "Semi-automatic operation: A practical option for small and medium-sized manufacturing units.",
  "Industrial construction: Mild steel construction supports regular industrial use.",
  "Reduced manual handling: Machine-assisted operations help organise the packaging workflow.",
];

const priceDetails = [
  { feature: "Machine Price", value: "₹2,50,000 / Unit" },
  { feature: "Minimum Order Quantity", value: "1 Unit" },
  { feature: "Warranty", value: "1 Year" },
];

const supportList = [
  "Machine guidance based on product and pouch requirements.",
  "Product testing at our manufacturing facility.",
  "Installation and commissioning assistance.",
  "Operator training for machine operation and maintenance.",
  "Guidance on pneumatic air supply and machine settings.",
  "Spare parts and after-sales service support.",
];

const whyContactList = [
  "Get machine pricing and product details.",
  "Discuss your required pouch size and filling quantity.",
  "Understand machine suitability for your product.",
  "Get installation and operator training assistance.",
  "Connect with our team for technical and service support.",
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
          title={"Half Pneumatic Packaging Machine in Haryana"}
          image={"/PRODUCTS/ffs-half-pneumatic-packaging-machine/top.webp"}
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={"/PRODUCTS/ffs-half-pneumatic-packaging-machine/p1.webp"}
          showRating={false}
        >
          <div className="pt-1">
            <h2 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg mb-3">
              Technical Specifications of half pneumatic packaging machine
            </h2>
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
            FFS Half Pneumatic Packaging Machine in Haryana – Jawla Advance
            Technology
          </h2>
          <div className="relative w-full max-w-2xl h-64 sm:h-72 md:h-68 lg:h-80">
            <Image
              src="/PRODUCTS/ffs-half-pneumatic-packaging-machine/p2.webp"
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
            Jawla Advance Technology manufactures half pneumatic packaging
            machines for businesses that need reliable and cost-effective
            pouch packaging solutions. Our{" "}
            <Link
              href="/ffs-half-pneumatic-packaging-machine"
              className="text-[#E13538] font-bold hover:underline"
            >
              FFS Half Pneumatic Packaging Machine in Haryana
            </Link>{" "}
            is designed for packing products such as spices, masala, tea,
            coffee, namkeen, henna powder, detergent and other granular
            materials. It supports pouch packing from 2 g to 300 g, with a
            production capacity of up to 60 pouches per minute, depending
            on the product and operating conditions.
          </p>
          <p className="leading-relaxed">
            Manufactured at our facility in Ballabgarh, Faridabad, this
            machine is suitable for small and medium-sized manufacturers
            looking to improve their packaging process. It combines
            mechanical operation with pneumatic sealing to deliver
            consistent pouch formation, filling and sealing. Jawla
            Advance Technology also provides installation assistance,
            operator training and after-sales support.
          </p>
        </div>

        {/* What Is an FFS Half Pneumatic Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            What Is an FFS Half Pneumatic Packaging Machine?
          </h2>
          <p className="leading-relaxed">
            An FFS (Form Fill Seal) half pneumatic packaging machine is
            used to form, fill and seal pouches through a coordinated
            packaging process. It uses compressed air for selected
            operations, such as the sealing mechanism, while other
            functions operate through the machine&apos;s mechanical and
            electrical systems.
          </p>
          <p className="leading-relaxed">
            This semi-automatic arrangement offers a practical option for
            manufacturers who want to move beyond manual packaging without
            investing in a fully automatic production line. The{" "}
            <span className="font-bold text-black">
              FFS Half Pneumatic Packaging Machine in Haryana
            </span>{" "}
            is suitable for businesses that require regular pouch
            production with controlled filling and secure sealing.
          </p>
        </div>

        {/* Which Products Can This Machine Pack */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Which Products Can This Machine Pack?
          </h2>
          <p className="leading-relaxed">
            The machine is designed for compatible powder and granular
            products used in food, FMCG and household industries.
          </p>
          <p className="leading-relaxed">
            Common packaging applications include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {packableApplications.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            The product&apos;s flow characteristics and filling quantity
            should be checked before selecting the filling arrangement. A
            product trial can help confirm whether the machine is suitable
            for your packaging requirements.
          </p>
        </div>

        {/* How Does the Half Pneumatic Packaging Machine Work */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How Does the Half Pneumatic Packaging Machine Work?
          </h2>
          <p className="leading-relaxed">
            The machine follows a systematic packaging process to prepare
            and seal product pouches.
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
            This process helps reduce repetitive manual work and supports
            consistent packaging operations.
          </p>
        </div>

        {/* Benefits */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Benefits of Choosing a Half Pneumatic Packaging Machine
          </h2>
          <p className="leading-relaxed">
            A suitable packaging machine can help businesses improve
            production flow and product presentation. Some important
            benefits include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {benefits.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Price */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Price of FFS Half Pneumatic Packaging Machine
          </h2>
          <p className="leading-relaxed">
            The price of Jawla Advance Technology&apos;s FFS Half
            Pneumatic Packaging Machine is ₹2,50,000 per unit. The minimum
            order quantity is one unit, and the machine comes with a
            one-year warranty.
          </p>
          <div className="overflow-x-auto border border-gray-200 rounded-sm">
            <table className="w-full text-left border-collapse text-base text-gray-700">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-3 font-bold text-black border-r border-gray-200 w-1/2">
                    Product Detail
                  </th>
                  <th className="p-3 font-bold text-black w-1/2">Information</th>
                </tr>
              </thead>
              <tbody>
                {priceDetails.map((spec, index) => (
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
            For the FFS Half Pneumatic Packaging Machine in Haryana, buyers
            can contact our team to discuss machine availability, product
            compatibility, installation and delivery requirements.
          </p>
        </div>

        {/* Why Choose Jawla Advance Technology */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Choose Jawla Advance Technology?
          </h2>
          <p className="leading-relaxed">
            Jawla Advance Technology provides packaging machinery
            solutions backed by manufacturing experience and practical
            technical support. Our factory is located in Ballabgarh,
            Faridabad, Haryana.
          </p>
          <p className="leading-relaxed">We support customers through:</p>
          <ul className="list-disc pl-5 space-y-2">
            {supportList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Whether you manufacture spices, tea, namkeen or detergent, our
            team can help you understand the right machine configuration
            for your packaging needs.
          </p>
        </div>

        {/* Get the Right Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Get the Right FFS Half Pneumatic Packaging Machine for Your
            Business
          </h2>
          <p className="leading-relaxed">
            Looking for an efficient packaging solution for spices, tea,
            coffee, namkeen or detergent products? Jawla Advance
            Technology offers the FFS Half Pneumatic Packaging Machine in
            Haryana with a packing range of 2 g to 300 g and an output of
            up to 60 pouches per minute.
          </p>
          <p className="leading-relaxed">
            Our team can help you understand machine specifications,
            product compatibility, pricing and installation requirements
            before you make a purchase decision.
          </p>
          <h3 className="text-black font-bold text-lg mt-4">
            Why Contact Jawla Advance Technology?
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            {whyContactList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Get in touch with Jawla Advance Technology today to request a
            quotation and discuss your packaging requirements.
          </p>
          <p className="leading-relaxed">
            <Link
              href="/contact"
              className="text-[#E13538] font-bold hover:underline"
            >
              Contact Us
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
