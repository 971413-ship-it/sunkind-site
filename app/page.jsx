"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Heart, Sparkles, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SunKindLanding() {
  return (
    <div className="pt-20">
    <div className="bg-[#FFF6E5] text-[#2E2E2E] min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-300/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12"
        >
          <div>
            <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6">
              Carry the <span className="text-yellow-500">Sun</span>.
              <br />Share the <span className="text-yellow-600">Hope</span>.
            </h1>
            <p className="text-lg max-w-xl mb-8">
              SunKind Studio creates hand‑crocheted sunflower charms — symbols of joy, resilience, and success for the Year of the Sun, 2026.
            </p>
            <div className="flex gap-4">
              <Link href="/shop">
                <Button className="rounded-full px-8 py-6 text-lg shadow-xl">
                  Shop the Sunflower
                </Button>
              </Link>
              <Link href="/impact">
                <Button variant="outline" className="rounded-full px-8 py-6 text-lg">
                  Our Impact
                </Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="relative"
          >
            <div className="rounded-[3rem] bg-white shadow-2xl p-10 rotate-2">
              <Image
                src="/sunflower-charm.jpeg"
                alt="Crochet Sunflower Charm"
                width={300}
                height={300}
                className="rounded-3xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* STORY */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-10">
        {[{ icon: Sun, title: "Year of the Sun", text: "2026 represents warmth, growth, and renewal — the sunflower carries that energy with you." },
          { icon: Sparkles, title: "Handmade Meaning", text: "Every charm is crocheted slowly, intentionally, and with care — no two are the same." },
          { icon: Heart, title: "Hope in Every Loop", text: "A portion of every purchase supports sick children through registered Canadian charities." }
        ].map((item, i) => (
          <Card key={i} className="rounded-3xl shadow-lg bg-white/90">
            <CardContent className="p-10">
              <item.icon className="w-12 h-12 text-yellow-500 mb-6" />
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p>{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* PRODUCT FEATURE */}
      <section className="bg-white py-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16"
        >
          <Image
            src="/sunflower-on-charm.jpeg"
            alt="Sunflower charm on bag"
            width={500}
            height={400}
            className="rounded-[3rem] shadow-2xl"
          />
          <div>
            <h2 className="text-5xl font-bold mb-6">Designed to Go Everywhere</h2>
            <ul className="space-y-4 text-lg">
              <li>🌻 Attaches to bags, purses, backpacks & laptops</li>
              <li>🧶 Durable cotton yarn & reinforced stitching</li>
              <li>🎒 Lightweight, soft, and eye‑catching</li>
              <li>🎁 A meaningful gift with real impact</li>
            </ul>
            <Link href="/shop">
              <Button className="mt-10 rounded-full px-10 py-6 text-lg shadow-xl">
                <ShoppingBag className="mr-2" /> Get Yours
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* IMPACT */}
      <section className="bg-[#FFF6E5] py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-6"
        >
          <h2 className="text-5xl font-bold mb-6">More Than a Charm</h2>
          <p className="text-lg mb-10">
            Every SunKind sunflower helps fund care, comfort, and hope for sick children in Canada. We share donation updates openly — because impact should be visible.
          </p>
          <Link href="/transparency">
            <Button variant="outline" className="rounded-full px-10 py-6 text-lg">
              See Our Transparency
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2E2E2E] text-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-4">SunKind Studio</h3>
            <p className="text-sm">Crocheted sunshine with purpose.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Links</h4>
            <ul className="space-y-2 text-sm">
              <li>Shop</li>
              <li>Our Impact</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Canada Based</h4>
            <p className="text-sm">Supporting registered children’s health charities.</p>
          </div>
        </div>
      </footer>
    </div>
    </div>
  );
}
