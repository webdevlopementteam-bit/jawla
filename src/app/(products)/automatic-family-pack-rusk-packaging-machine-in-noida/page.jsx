import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: {
    canonical: "/automatic-family-pack-rusk-packaging-machine-in-noida",
  },
  title: "Best Automatic Family Pack Rusk Packaging Machine in Noida",
  description:
    "Looking for a family pack rusk packaging machine in Noida? Jawla Advance Technology offers 50–400 g packing with output up to 60 packs per minute.",
  keywords: ["Automatic Family Pack Rusk Packaging Machine in Noida"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/automatic-family-pack-rusk-packaging-machine-in-noida#product",
      name: "Automatic Family Pack Rusk Packaging Machine in Noida",
      category: "Rusk Packaging Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/best-automatic-family-pack-rusk-packaging-machine/p1.webp",
      description: "Looking for a family pack rusk packaging machine in Noida? Jawla Advance Technology offers 50–400 g packing with output up to 60 packs per minute.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Pack size", value: "50 g to 400 g family packs" },
        { "@type": "PropertyValue", name: "Output", value: "Up to 60 packs per minute" },
        { "@type": "PropertyValue", name: "Feeding", value: "Automatic, with pushing chain and feeder belt" },
        { "@type": "PropertyValue", name: "Sealing", value: "Centre seal with front and back sealing" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/automatic-family-pack-rusk-packaging-machine-in-noida",
        priceCurrency: "INR",
        price: "750000",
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
          name: "Automatic Family Pack Rusk Packaging Machine in Noida",
          item: "https://www.jawlaadvancetechnology.com/automatic-family-pack-rusk-packaging-machine-in-noida",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who manufactures family pack rusk packaging machines for businesses in Noida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Jawla Advance Technology manufactures family pack rusk packaging machines at its Ballabgarh, Faridabad facility and supplies machinery to customers across Noida and Delhi NCR.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of an automatic family pack rusk packaging machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed price is ₹7,50,000 per unit. Contact the company to confirm the latest quotation and purchasing details.",
          },
        },
        {
          "@type": "Question",
          name: "What is the packing capacity of this machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine supports packet weights from 50 g to 400 g, making it suitable for different family-size bakery products.",
          },
        },
        {
          "@type": "Question",
          name: "How many packets can the machine produce per minute?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It offers a production capacity of up to 60 packs per minute, depending on product dimensions and operating conditions.",
          },
        },
        {
          "@type": "Question",
          name: "Can this machine pack biscuits and cakes along with rusk?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is suitable for rusk, toast, biscuits, cookies, cakes and similar bakery products.",
          },
        },
        {
          "@type": "Question",
          name: "What type of packaging film does the machine use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It uses heat-sealable laminated packaging film to create properly sealed family-size packets.",
          },
        },
        {
          "@type": "Question",
          name: "Does Jawla Advance Technology provide installation and operator training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The company provides installation, commissioning, operator training and after-sales maintenance assistance.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Jawla Advance Technology's manufacturing facility located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The manufacturing facility is located at Plot No. 51/A, Gali No. 1, Sarurpur Industrial Area, Sohna Road, Ballabgarh, Faridabad, Haryana – 121004.",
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

const packableProducts = [
  {
    title: "Rusk and Toast:",
    desc: "Suitable for packaging different types of rusk and toast while helping minimise product crumbling during handling.",
  },
  {
    title: "Biscuits and Cookies:",
    desc: "Helps biscuit manufacturers prepare uniform family packs for grocery stores, supermarkets and wholesale distribution.",
  },
  {
    title: "Cakes and Bakery Products:",
    desc: "Can handle suitable cakes and bakery slices based on product dimensions and packaging requirements.",
  },
];

const workingSteps = [
  { title: "Product Feeding:", desc: "A pushing chain transfers rusk or biscuits towards the feeder belt." },
  { title: "Product Loading:", desc: "An 8-foot conveyor moves grouped products into the packaging section." },
  { title: "Film Wrapping:", desc: "Heat-sealable laminated film wraps around the grouped products." },
  { title: "Centre Sealing:", desc: "The machine creates a centre seal along the packaging film." },
  { title: "End Sealing:", desc: "Front and back sealing closes the packet securely." },
  { title: "Product Discharge:", desc: "Finished packets move out of the machine for further handling and carton packing." },
];

const whyBakeriesNeed = [
  { title: "Consistent Pack Sizes:", desc: "Supports family packs from 50 g to 400 g." },
  { title: "Better Production Efficiency:", desc: "Offers an output of up to 60 packs per minute." },
  { title: "Reduced Product Handling:", desc: "The pushing chain and feeder belt help move products through the packaging section." },
  { title: "Improved Packaging Appearance:", desc: "Centre and end sealing create neat, finished packets." },
  { title: "Multiple Product Applications:", desc: "Suitable for rusk, biscuits, cookies and cakes." },
  { title: "Reliable Construction:", desc: "A rust-resistant powder-coated frame supports industrial use." },
];

const whyChooseReasons = [
  {
    heading: "1. Product Testing Facility",
    text: "Customers can discuss testing their own rusk or biscuits at our manufacturing facility before purchasing.",
  },
  {
    heading: "2. Machine Setup Assistance",
    text: "Our technical team helps configure the machine according to product dimensions and required pack sizes.",
  },
  {
    heading: "3. Installation and Operator Training",
    text: "We provide installation, commissioning and operator training to help businesses understand machine operation.",
  },
  {
    heading: "4. Maintenance and Spare Parts",
    text: "Customers can get assistance with preventive maintenance, breakdown support and spare parts requirements.",
  },
  {
    heading: "5. Delhi NCR Supply and Support",
    text: "We serve customers across Noida, Greater Noida, Ghaziabad, Faridabad, Delhi and Gurugram.",
  },
];

const tradeInfo = [
  { feature: "Price", value: "₹7,50,000 / Unit" },
  { feature: "Minimum Order Quantity", value: "1 Unit" },
  { feature: "Payment Terms", value: "Cash in Advance (CID)" },
  { feature: "Supply Ability", value: "50 Units Per Month" },
  { feature: "Delivery Time", value: "10 Days" },
  { feature: "Main Domestic Market", value: "All India" },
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
          title={"Automatic Family Pack Rusk Packaging Machine in Noida"}
          image={
            "/PRODUCTS/best-automatic-family-pack-rusk-packaging-machine/top.webp"
          }
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={
            "/PRODUCTS/best-automatic-family-pack-rusk-packaging-machine/p1.webp"
          }
          showRating={false}
        >
          <div className="pt-1">
            <h3 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg mb-3">
              Technical Specifications of Automatic Family Pack Rusk
              Packaging Machine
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
            Automatic Family Pack Rusk Packaging Machine in Noida – Jawla
            Advance Technology
          </h2>
          <div className="relative w-full max-w-2xl h-64 sm:h-72 md:h-68 lg:h-80">
            <Image
              src="/PRODUCTS/best-automatic-family-pack-rusk-packaging-machine/p2.webp"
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
            Jawla Advance Technology manufactures family pack rusk
            packaging machines for bakeries, biscuit manufacturers and
            food processing businesses looking for consistent packaging
            quality. Our{" "}
            <Link
              href="/best-automatic-family-pack-rusk-packaging-machine"
              className="text-[#E13538] font-bold hover:underline"
            >
              Automatic Family Pack Rusk Packaging Machine In Noida
            </Link>{" "}
            is designed to pack rusk, biscuits and cakes into family-size
            packets ranging from 50 g to 400 g, with a production capacity
            of up to 60 packs per minute. It uses a pushing chain, feeder
            belt and sealing system to simplify product handling and
            packaging.
          </p>
          <p className="leading-relaxed">
            With our manufacturing facility in Ballabgarh, Faridabad, we
            serve customers across Noida, Greater Noida and Delhi NCR. Our
            packaging solutions help bakery businesses reduce manual
            handling, minimise product breakage and prepare attractive
            packets for retail distribution.
          </p>
        </div>

        {/* What Is an Automatic Family Pack Rusk Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            What Is an Automatic Family Pack Rusk Packaging Machine?
          </h2>
          <p className="leading-relaxed">
            An automatic family pack rusk packaging machine is used to
            group, wrap and seal multiple pieces of bakery products into
            larger packets. It is suitable for manufacturers who sell
            rusk, toast, biscuits and cakes in household-size packaging.
          </p>
          <p className="leading-relaxed">
            <span className="font-bold text-black">Quick Answer: </span>
            Jawla Advance Technology offers a family pack rusk packaging
            machine with a packing range of 50 g to 400 g and an output of
            up to 60 packs per minute. It features a pushing chain, 8-foot
            loading conveyor, centre sealing and front and back sealing
            arrangements.
          </p>
          <p className="leading-relaxed">
            For bakery manufacturers searching for an{" "}
            <span className="font-bold text-black">
              Automatic Family Pack Rusk Packaging Machine In Noida
            </span>
            , this solution provides a practical way to improve packaging
            consistency and handle larger product packs.
          </p>
        </div>

        {/* Which Products Can Be Packed */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Which Products Can Be Packed Using This Machine?
          </h2>
          <p className="leading-relaxed">
            This packaging machine is designed for bakery products that
            need to be packed in larger retail and family-size packets.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {packableProducts.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            The machine supports multiple bakery applications, making it
            useful for manufacturers handling different product
            categories.
          </p>
        </div>

        {/* How Does a Family Pack Rusk Packaging Machine Work */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How Does a Family Pack Rusk Packaging Machine Work?
          </h2>
          <p className="leading-relaxed">
            The machine uses a systematic feeding and wrapping process to
            prepare sealed family packs.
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
            This process helps maintain uniform packaging and reduces
            unnecessary manual handling of fragile bakery products.
          </p>
        </div>

        {/* Why Do Bakeries Need a Family Pack Rusk Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Do Bakeries Need a Family Pack Rusk Packaging Machine?
          </h2>
          <p className="leading-relaxed">
            Family-size rusk and biscuit packets are commonly used for
            household consumption and retail distribution. As bakery
            businesses increase their production, manual packaging can
            create problems such as uneven packet sizes, slow output and
            product breakage.
          </p>
          <p className="leading-relaxed">
            An Automatic Family Pack Rusk Packaging Machine In Noida can
            help businesses address these challenges through:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {whyBakeriesNeed.map((item, index) => (
              <li key={index}>
                <strong className="font-bold text-black">
                  {item.title}
                </strong>{" "}
                {item.desc}
              </li>
            ))}
          </ul>
        </div>

        {/* Why Choose Jawla Advance Technology in Noida */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Choose Jawla Advance Technology in Noida?
          </h2>
          <p className="leading-relaxed">
            Jawla Advance Technology provides packaging machinery for
            bakery and food processing businesses across Noida and other
            industrial locations.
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

        {/* Price */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Price of Automatic Family Pack Rusk Packaging Machine
          </h2>
          <p className="leading-relaxed">
            The price of Jawla Advance Technology&apos;s family pack rusk
            packaging machine is ₹7,50,000 per unit.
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
            Businesses looking for an Automatic Family Pack Rusk Packaging
            Machine In Noida can contact our team for pricing confirmation,
            product testing and machine details.
          </p>
        </div>

        {/* Get a Quote */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Get a Quote for Your Bakery Packaging Requirements
          </h2>
          <p className="leading-relaxed">
            Planning to upgrade your rusk or biscuit packaging operations?
            Jawla Advance Technology provides packaging solutions for
            businesses that need uniform family packs, controlled product
            feeding and consistent sealing.
          </p>
          <p className="leading-relaxed">
            Share your product dimensions, required packet weight and
            daily production target with our team. We can help you
            understand machine suitability, technical specifications,
            pricing and installation requirements.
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
