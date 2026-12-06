import React from "react";
import Image from "next/image";
import Link from "next/link";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";

export const metadata = {
  alternates: {
    canonical: "/one-edge-packaging-machine-with-cream-biscuit-feeder-in-noida",
  },
  title: "One-Edge Packaging Machine With Cream Biscuit Feeder In Noida",
  description:
    "One-Edge Packaging Machine With Cream Biscuit Feeder in Noida from a 19+ year manufacturer. 80–150 packs/min, ₹8,50,000, live demo and 1-year warranty. Call now.",
  keywords: ["One-Edge Packaging Machine With Cream Biscuit Feeder In Noida"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://www.jawlaadvancetechnology.com/one-edge-packaging-machine-with-cream-biscuit-feeder-in-noida#product",
      name: "One-Edge Packaging Machine With Cream Biscuit Feeder In Noida",
      category: "Biscuit Packaging Machine",
      image: "https://www.jawlaadvancetechnology.com/PRODUCTS/one-edge-packaging-machine-with-cream-biscuit-feeder/p1.webp",
      description: "One-Edge Packaging Machine With Cream Biscuit Feeder in Noida from a 19+ year manufacturer. 80–150 packs/min, ₹8,50,000, live demo and 1-year warranty. Call now.",
      brand: { "@type": "Brand", name: "Jawla Advance Technology" },
      manufacturer: { "@id": "https://www.jawlaadvancetechnology.com/#organization" },
      weight: { "@type": "QuantitativeValue", value: 1400, unitCode: "KGM" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Pack sizes", value: "50 g, 75 g and 100 g" },
        { "@type": "PropertyValue", name: "Output", value: "80 to 150 packs per minute" },
        { "@type": "PropertyValue", name: "Drive", value: "Servo-driven" },
        { "@type": "PropertyValue", name: "Film width", value: "250 mm" },
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.jawlaadvancetechnology.com/one-edge-packaging-machine-with-cream-biscuit-feeder-in-noida",
        priceCurrency: "INR",
        price: "850000",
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
          name: "One-Edge Packaging Machine With Cream Biscuit Feeder In Noida",
          item: "https://www.jawlaadvancetechnology.com/one-edge-packaging-machine-with-cream-biscuit-feeder-in-noida",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who supplies One-Edge Packaging Machine With Cream Biscuit Feeder In Noida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Jawla Advance Technology LLP, based in Ballabgarh, Faridabad, supplies and services this machine in Noida. It has 19+ years of experience and 500+ clients, and it tests your shells and cream before you order.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of a cream biscuit packaging machine in Noida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The machine is priced at ₹8,50,000 per unit. Final cost can vary with customisation and feeder setup, so share your shell size and cream details for an exact quote.",
          },
        },
        {
          "@type": "Question",
          name: "How many packs per minute does the machine make?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It makes 80 to 150 packs per minute for 50 g, 75 g and 100 g packs, roughly 4,800 to 9,000 packs an hour, depending on biscuit size and pack weight.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see a live demo before buying?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can visit our factory in Ballabgarh, Faridabad to see the machine running and test your own product, or request a video demo.",
          },
        },
        {
          "@type": "Question",
          name: "Is it suitable for cream sandwich biscuits?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is designed specifically for cream sandwich biscuits, with automatic shell feeding, an integrated cream feeder and one-edge wrapping.",
          },
        },
        {
          "@type": "Question",
          name: "Is the machine hygienic for food production?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Contact parts are stainless steel and food-grade plastic, and the machine allows quick cleaning between batches.",
          },
        },
        {
          "@type": "Question",
          name: "What are the film, power and weight details?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It uses 250 mm heat-sealable laminated roll film, runs on about 3 kW and weighs about 1,400 kg.",
          },
        },
        {
          "@type": "Question",
          name: "How fast can you deliver to Noida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Delivery time is about 10 days, with supply ability of 50 units per month.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide installation, training and warranty?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We install and commission the machine at your Noida plant, train your operators and provide a 1-year warranty, with spare parts and service support.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between this and the One-Edge Biscuit Packaging Machine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "This model includes a cream feeder to make and wrap cream sandwich biscuits. The One-Edge Biscuit Packaging Machine wraps plain biscuits with a dual feeder at up to 200 packs per minute.",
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

const suitsYouList = [
  "make cream sandwich biscuits or cream-filled cookies in Noida,",
  "want to move from manual to automatic packing,",
  "need 50 g, 75 g or 100 g retail packs,",
  "want one supplier for the machine, installation, training and service.",
];

const trustReasons = [
  "19+ years of experience in packaging machine manufacturing.",
  "500+ clients and exports to 25+ countries.",
  "Own factory in Ballabgarh, Faridabad, building 15 models in-house.",
  "Trusted by food brands: our client list includes names such as Priyagold, Nathu's, Pankaj's, A1 Bakery, Richlite and SBM Group.",
  "Seen at leading trade shows: AAHAR, ANUGA FoodTec India, IndusFood and the World Mithai Namkeen Convention & Expo.",
  "Live demo before you pay: visit the factory or ask for a video demo, and we will test your own shells and cream.",
  "1-year warranty, genuine spare parts and an in-house service team.",
];

const priceTradeInfo = [
  { feature: "Price", value: "₹8,50,000 / Unit" },
  { feature: "Minimum Order Quantity", value: "1 Unit" },
  { feature: "Payment Terms", value: "Cash in Advance" },
  { feature: "Supply Ability", value: "50 Units per Month" },
  { feature: "Delivery Time", value: "10 Days" },
  { feature: "Supply Location", value: "Noida" },
];

const workingSteps = [
  "Biscuit shells are fed automatically along the L-shape conveyor.",
  "The integrated cream feeder deposits a controlled layer of cream.",
  "A top shell is placed to form the cream sandwich.",
  "Sandwiched biscuits are arranged for the selected pack size.",
  "The one-edge wrapper seals and cuts each pack.",
];

const whyChooseReasons = [
  "Own factory: every machine is built in-house.",
  "Trial before you order: we test your own shells and cream.",
  "Customised feeding: feeders are matched to your biscuit size and shape.",
  "Line integration: the machine can connect with your existing oven and cooling line.",
  "Full support: installation, commissioning and operator training.",
  "Quick service: fast response for Noida plants.",
];

const featuresBenefits = [
  "Integrated line: shell feeding, cream filling and wrapping in one machine.",
  "High output: 80 to 150 packs per minute, about 4,800 to 9,000 packs an hour.",
  "Hygienic design: stainless steel and food-grade plastic contact parts, easy to clean.",
  "Built for long shifts: suited for demanding plant conditions.",
  "Less labour: integrated product handling cuts manual work.",
  "Flexible packs: handles different pouch styles and wrapping materials.",
];

const whoCanUse = [
  "Cream sandwich biscuit and cream cookie manufacturers",
  "Bakery and snack units in Noida Phase 1, Phase 2, Sector 63 and Sector 80",
  "New biscuit startups setting up a unit in Noida",
  "Contract packing companies",
];

const installationSupport = [
  "Installation and commissioning at your site",
  "Operator training",
  "Preventive and breakdown maintenance",
  "Genuine spare parts",
  "Quick service response for Noida",
];

const buyersChecklist = [
  "Shell size: share biscuit shell dimensions and thickness.",
  "Cream type: tell us your cream consistency and cream weight per sandwich.",
  "Pack weight: confirm 50 g, 75 g or 100 g.",
  "Hygiene needs: check cleaning access for cream-contact parts.",
  "Floor space: plan room for the L-shape conveyor and a 1,400 kg machine.",
  "Maintenance: agree on a preventive maintenance schedule if you run long shifts.",
];

const maintenanceTips = [
  "Clean cream-contact parts at every product change and at end of day.",
  "Check settings and sensors during weekly maintenance.",
  "Wipe sealing jaws regularly for neat one-edge seals.",
  "Keep a spare kit of wear parts for continuous production.",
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
          title={"One-Edge Packaging Machine With Cream Biscuit Feeder In Noida"}
          image={
            "/PRODUCTS/one-edge-packaging-machine-with-cream-biscuit-feeder/top.webp"
          }
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={
            "/PRODUCTS/one-edge-packaging-machine-with-cream-biscuit-feeder/p1.webp"
          }
          showRating={false}
        >
          <div className="pt-1">
            <h3 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg mb-3">
              Technical Specifications of One-edge Packaging Machine with
              Cream Biscuit Feeder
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
            One-Edge Packaging Machine With Cream Biscuit Feeder In Noida
          </h2>
          <div className="relative w-full max-w-2xl h-64 sm:h-72 md:h-68 lg:h-80">
            <Image
              src="/PRODUCTS/one-edge-packaging-machine-with-cream-biscuit-feeder/p2.webp"
              alt="Sample Packaging Products"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1024px) 60vw, 650px"
              className="object-contain object-left"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFBFB] py-12 px-4 md:px-8 lg:px-20 text-gray-700 border-t border-gray-200 font-sans space-y-10">
        {/* Quick Answer */}
        <div className="space-y-3">
          <p className="leading-relaxed">
            <span className="font-bold text-black">Quick answer: </span>
            Jawla Advance Technology supplies the{" "}
            <Link
              href="/one-edge-packaging-machine-with-cream-biscuit-feeder"
              className="text-[#E13538] font-bold hover:underline"
            >
              One-Edge Packaging Machine With Cream Biscuit Feeder In Noida
            </Link>{" "}
            from its own factory in Ballabgarh, Faridabad. The machine
            feeds biscuit shells, applies cream, sandwiches the biscuits
            and wraps them into 50 g, 75 g and 100 g packs at 80 to 150
            packs per minute. Jawla has 19+ years of experience, 500+
            clients and exports to 25+ countries.
          </p>
        </div>

        {/* Cream Biscuit Packaging Machine for Noida Manufacturers */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Cream Biscuit Packaging Machine for Noida Manufacturers
          </h2>
          <p className="leading-relaxed">
            Noida has a growing number of bakery, biscuit and snack units.
            Many make cream sandwich biscuits, and many still depend on
            manual sandwiching and separate wrapping. This slows
            production, causes breakage and makes pack quality uneven.
          </p>
          <p className="leading-relaxed">
            Our machine combines shell feeding, cream application,
            sandwiching and one-edge wrapping in one integrated line. You
            get faster output, less labour and neat, consistent retail
            packs.
          </p>
          <p className="leading-relaxed">This machine suits you if you:</p>
          <ul className="list-disc pl-5 space-y-2">
            {suitsYouList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Why You Can Trust Jawla Advance Technology */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why You Can Trust Jawla Advance Technology
          </h2>
          <p className="leading-relaxed">
            When you buy a machine worth lakhs, you should know who is
            behind it. Here is what we can show you.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {trustReasons.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Our customers mention the same things again and again: they
            saw the machine pack their own product first, engineers
            reached their factory quickly, and spare parts did not take
            long to arrive.
          </p>
          <p className="leading-relaxed border-l-4 border-[#BB2426] bg-white pl-4 py-3">
            &ldquo;In terms of quality and reliability, Jawla&apos;s
            machines are truly top-class. The installation was smooth and
            the team also provided proper training.&rdquo;{" "}
            <strong className="font-bold text-gray-900">
              — Vikram Singh
            </strong>
          </p>
          <p className="leading-relaxed border-l-4 border-[#BB2426] bg-white pl-4 py-3">
            &ldquo;Our production speed has improved significantly and
            machine breakdowns have reduced a lot. The entire team is very
            supportive.&rdquo;{" "}
            <strong className="font-bold text-gray-900">
              — Rahul Agarwal
            </strong>
          </p>
        </div>

        {/* Price */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Price of One-Edge Packaging Machine With Cream Biscuit Feeder
            In Noida
          </h2>
          <p className="leading-relaxed">
            The price of One-Edge Packaging Machine With Cream Biscuit
            Feeder In Noida is ₹8,50,000 per unit. This covers automatic
            biscuit feeding, cream application, sandwich formation and
            one-edge wrapping in one system.
          </p>
          <p className="leading-relaxed">
            The final quote can change slightly with your shell size,
            cream type and feeder setup. Share these details and we will
            confirm the exact price and a delivery plan for your plant.
          </p>
          <div className="overflow-x-auto border border-gray-200 rounded-sm">
            <table className="w-full text-left border-collapse text-base text-gray-700">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-3 font-bold text-black border-r border-gray-200 w-1/2">
                    Detail
                  </th>
                  <th className="p-3 font-bold text-black w-1/2">Information</th>
                </tr>
              </thead>
              <tbody>
                {priceTradeInfo.map((spec, index) => (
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
        </div>

        {/* How the Cream Biscuit Feeder Works */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How the Cream Biscuit Feeder Works
          </h2>
          <p className="leading-relaxed">
            The feeder keeps every step in sequence, so each pack has the
            same number of biscuits and the same cream layer.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            {workingSteps.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ol>
        </div>

        {/* Why Cream Biscuits Need a Dedicated Feeder */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Cream Biscuits Need a Dedicated Feeder
          </h2>
          <p className="leading-relaxed">
            Cream biscuits are harder to pack than plain ones. Cream can
            smear, shells can break and the sandwich can shift if feeding
            is not accurate. A regular biscuit packing machine does not
            handle these problems well.
          </p>
          <p className="leading-relaxed">
            A dedicated cream biscuit feeder keeps shell placement, cream
            deposit and wrapping in step. The result is fewer rejects,
            less wastage and a cleaner pack on the shelf.
          </p>
        </div>

        {/* Why Noida Biscuit Manufacturers Choose Jawla Advance Technology */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Why Noida Biscuit Manufacturers Choose Jawla Advance Technology
          </h2>
          <p className="leading-relaxed">
            Looking for a reliable{" "}
            <span className="font-bold text-black">
              One-Edge Packaging Machine With Cream Biscuit Feeder In
              Noida
            </span>
            ? Our factory is in Ballabgarh, Faridabad, close to Noida, so
            dispatch, installation and service are quicker.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {whyChooseReasons.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Features and Benefits */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Features and Benefits
          </h2>
          <p className="leading-relaxed">
            Because feeding, cream filling and wrapping happen in one
            line, operators spend less time handling product and more
            time running production.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {featuresBenefits.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Who Can Use This Machine in Noida */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Who Can Use This Machine in Noida
          </h2>
          <p className="leading-relaxed">
            Small and medium biscuit makers benefit most, because one
            machine replaces several manual steps.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {whoCanUse.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Installation, Training and After-Sales Support */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Installation, Training and After-Sales Support
          </h2>
          <p className="leading-relaxed">
            Buying the machine is only the first step. We install and
            commission it at your Noida plant, train your operators on
            running, changeovers, cleaning and basic troubleshooting, and
            supply genuine spare parts from our Faridabad factory. On-site
            and remote training are both available.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {installationSupport.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* How to Choose the Right Packaging Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            How to Choose the Right Packaging Machine
          </h2>
          <p className="leading-relaxed">
            Choose based on four things: product type, pack weight, daily
            output and pouch style. For solid items like biscuits, a flow
            wrap machine is the right fit. Cream sandwich biscuits need
            the added cream feeder. If you are unsure, share your product
            details and our engineers will recommend the right model
            after testing your product.
          </p>
        </div>

        {/* Buyer's Checklist */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Buyer&apos;s Checklist Before You Order
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            {buyersChecklist.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Maintenance Tips */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Maintenance Tips
          </h2>
          <p className="leading-relaxed">
            Cream residue should never be left overnight, and a little
            regular care extends machine life.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {maintenanceTips.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Choosing the Right Biscuit Packing Machine */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Choosing the Right Biscuit Packing Machine
          </h2>
          <p className="leading-relaxed">
            If you make cream sandwich biscuits, this model is the right
            choice. For other products, consider these from our range:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <span className="font-bold text-black">
                One-Edge Packaging Machine With Cream Biscuit Feeder In
                Noida:
              </span>{" "}
              cream sandwiching plus one-edge wrapping, 80 to 150 packs
              per minute.
            </li>
            <li>
              <Link
                href="/one-edge-biscuit-packaging-machine"
                className="font-bold text-[#E13538] hover:underline"
              >
                One-Edge Biscuit Packaging Machine:
              </Link>{" "}
              plain biscuits with dual feeder, up to 200 packs per minute.
            </li>
            <li>
              <Link
                href="/horizontal-flow-wrape-pillow-pack-high-speed-packaging-machine"
                className="font-bold text-[#E13538] hover:underline"
              >
                High Speed Pillow Pack Machine:
              </Link>{" "}
              small 2 or 4 biscuit packs, up to 300 packs per minute.
            </li>
            <li>
              <Link
                href="/best-automatic-family-pack-rusk-packaging-machine"
                className="font-bold text-[#E13538] hover:underline"
              >
                Automatic Family Pack Rusk Packaging Machine:
              </Link>{" "}
              family packs from 50 g to 400 g.
            </li>
          </ul>
        </div>

        {/* Get a Quote */}
        <div className="space-y-3">
          <h2 className="text-[#BB2426] text-xl md:text-2xl font-bold mb-1">
            Get a Quote for One-Edge Packaging Machine With Cream Biscuit
            Feeder In Noida
          </h2>
          <p className="leading-relaxed">
            Share your biscuit size, cream type and target output, and our
            team will send a tailored quote. You can also visit our
            Ballabgarh factory to see the machine running with your own
            product.
          </p>
          <p className="leading-relaxed">
            Call{" "}
            <a
              href="tel:+919990033381"
              className="text-[#E13538] font-bold hover:underline"
            >
              9990033381
            </a>
            , or use the{" "}
            <Link
              href="/contact"
              className="text-[#E13538] font-bold hover:underline"
            >
              enquiry form
            </Link>
            . Choose Jawla Advance Technology for your One-Edge Packaging
            Machine With Cream Biscuit Feeder In Noida and get a cream
            biscuit packaging machine backed by an experienced
            manufacturer.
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
                <p className="font-bold text-gray-800">{faq.question}</p>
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
