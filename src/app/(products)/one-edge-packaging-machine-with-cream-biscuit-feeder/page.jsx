import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";
import SuppliedProductContent from "@/components/SuppliedProductContent";
import { suppliedProductContent } from "@/lib/suppliedProductContent";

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

export const metadata = {
  alternates: { canonical: "/one-edge-packaging-machine-with-cream-biscuit-feeder" },
  title: "Best One-edge Packaging Machine with Cream Biscuit Feeder",
  description:
    "Buy One-Edge Packaging Machine With Cream Biscuit Feeder from Jawla Advance Technology. Dedicated feeder for sandwich & cream biscuits (80–150 packs/min).",
  keywords: [
    "One-edge Packaging Machine with Cream Biscuit Feeder",
    "One-edge Packaging Machine with Cream Biscuit Feeder Manufacturer In Delhi Ncr",
    "One-edge Packaging Machine with Cream Biscuit Feeder Price",
  ],
};

export default function ProductDetailSection() {
  return (
    <>
      <section className="w-full bg-white font-sans">
        {/* Top Red Header Container */}
        <TopCard
          as="h1"
          title={"One-edge Packaging Machine with Cream Biscuit Feeder"}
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
              Technical Specifications of One-edge Packaging Machine with Cream Biscuit Feeder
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

        {/* Title, Rating, Packing Products */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-8 space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-bold text-[#bd2a2a] tracking-tight leading-snug">
            One-edge Packaging Machine with Cream Biscuit Feeder
          </h2>
          <div className="flex items-center gap-1 text-yellow-500 text-xs sm:text-sm">
            {[...Array(5)].map((_, index) => (
              <FaStar key={index} />
            ))}
          </div>
          <h3 className="text-black font-bold text-sm sm:text-base md:text-base lg:text-lg pt-1 sm:pt-2">
            Packing Products
          </h3>
          <p className="text-gray-500 text-sm sm:text-base md:text-sm lg:text-base leading-relaxed max-w-2xl">
            Cream Biscuit
          </p>
          <p className="text-gray-500 font-bold text-sm sm:text-base md:text-sm lg:text-base leading-relaxed pt-1">
            Cream Biscuit Packaging Machine—Optimum Production, Minimum
            Downtime
          </p>
        </div>

        {/* Sample Packaging Products */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-8 pb-8 sm:pb-10 md:pb-12">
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

      <section className="w-full bg-white font-sans px-4 md:px-8 lg:px-20 pt-10">
       {/*  <h3 className="text-2xl md:text-3xl font-bold text-black">
          One-edge Packaging Machine with Cream Biscuit Feeder
        </h3> */}
      </section>
      <SuppliedProductContent page={suppliedProductContent.creamBiscuit} />
    </>
  );
}
