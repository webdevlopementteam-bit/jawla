import React from "react";
import TopCard from "@/components/TopCard";
import MainProductDetails from "@/components/MainProductDetails";
import SuppliedProductContent from "@/components/SuppliedProductContent";
import { suppliedProductContent } from "@/lib/suppliedProductContent";

export const metadata = {
  alternates: { canonical: "/ffs-liquid-packaging-machine" },
  title: "Best Liquid Packaging Machine Manufacturer In Delhi Ncr",
  description:
    "Buy Liquid Packaging Machine from Jawla Advance Technology. Dosing oil, shampoo, lubricants, sauces & syrups (2ml–100ml) at 50–60 pouches/min.",
  keywords: [
    "Liquid Packaging Machine",
    "Liquid Packaging Machine Manufacturer in delhi ncr",
  ],
};

export default function ProductDetailSection() {
  return (
    <>
      <section className="w-full bg-white font-sans">
        {/* Top Red Header Container */}
        <TopCard
          as="h1"
          title={"Liquid Packaging Machine"}
          image={"/PRODUCTS/normal-ffs-packaging-machine-jat-301/top.webp"}
        />

        {/* Main Details Section */}
        <MainProductDetails
          MachineImage={"/PRODUCTS/ffs-liquid-packaging-machine/p1.webp"}
          sampleImage={"/PRODUCTS/ffs-liquid-packaging-machine/p2.webp"}
          productTitle={"Liquid Packaging Machine"}
          productDescription={"Shampoo, Oils, Lubricant, Liquid Chocolate etc."}
          productTagline={"Quickly Sealing the Novelty of Liquid Products"}
        />
      </section>

      <section className="w-full bg-white font-sans px-4 md:px-8 lg:px-20 pt-10">
        <h3 className="text-2xl md:text-3xl font-bold text-black">
          Liquid Packaging Machine Manufacturer In Delhi Ncr
        </h3>
      </section>
      <SuppliedProductContent page={suppliedProductContent.liquid} />
    </>
  );
}
