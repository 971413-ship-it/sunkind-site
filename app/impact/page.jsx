"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Heart, Sparkles } from "lucide-react";
import Link from "next/link";

export default function ImpactPage() {
  const impacts = [
    {
      icon: Heart,
      title: "Children's Health Support",
      description: "Every purchase funds medical care, therapy, and comfort items for sick children across Canada."
    },
    {
      icon: Sparkles,
      title: "Community Programs",
      description: "Supporting local hospitals and charities that provide emotional and physical support to families."
    },
    {
      icon: Sun,
      title: "Hope and Joy",
      description: "Bringing smiles and positivity to children during their toughest times through our handmade crafts."
    }
  ];

  return (
    <div className="pt-20">
    <div className="bg-[#FFF6E5] text-[#2E2E2E] min-h-screen">
      {/* HERO */}
      <section className="text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-extrabold mb-6">
            Making a <span className="text-yellow-500">Difference</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Your SunKind purchase goes beyond a beautiful charm — it brings hope and healing to children in need.
          </p>
        </motion.div>
      </section>

      {/* IMPACT CARDS */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-10">
        {impacts.map((impact, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
          >
            <Card className="rounded-3xl shadow-lg bg-white/90 hover:shadow-xl transition-shadow">
              <CardContent className="p-10 text-center">
                <impact.icon className="w-16 h-16 text-yellow-500 mb-6 mx-auto" />
                <h3 className="text-2xl font-bold mb-4">{impact.title}</h3>
                <p className="text-gray-600">{impact.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* STATS */}
      <section className="bg-white py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <h3 className="text-4xl font-bold mb-8">Impact in Numbers</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-extrabold text-yellow-500 mb-2">0</div>
              <p className="text-lg">Children Supported</p>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-yellow-500 mb-2">$0</div>
              <p className="text-lg">Donated to Charities</p>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-yellow-500 mb-2">0</div>
              <p className="text-lg">Partner Organizations</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2E2E2E] text-white py-16 text-center">
        <p>© 2025 SunKind Studio. All rights reserved.</p>
      </footer>
    </div>
    </div>
  );
}