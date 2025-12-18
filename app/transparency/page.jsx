"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Heart, Sparkles, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function TransparencyPage() {
  const updates = [];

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
            <span className="text-yellow-500">Open</span> and Accountable
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            We believe in complete transparency. See exactly how your purchases make a difference.
          </p>
        </motion.div>
      </section>

      {/* DONATION BREAKDOWN */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-white rounded-3xl shadow-xl p-10"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">How Your Money Helps</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-extrabold text-yellow-500 mb-2">80%</div>
              <p className="text-lg">Direct to Charities</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-yellow-500 mb-2">15%</div>
              <p className="text-lg">Materials & Production</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-yellow-500 mb-2">5%</div>
              <p className="text-lg">Operations & Shipping</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* DONATION UPDATES */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h3 className="text-4xl font-bold mb-12 text-center">Recent Donation Updates</h3>
        <div className="space-y-6">
          {updates.length > 0 ? (
            updates.map((update, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Card className="rounded-2xl shadow-lg bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CheckCircle className="w-6 h-6 text-green-500" />
                          <span className="text-sm font-semibold text-gray-500">{update.date}</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-2">{update.title}</h4>
                        <p className="text-gray-600 mb-4">{update.description}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-lg font-semibold text-yellow-600">{update.amount}</span>
                          <span className="text-sm text-green-600 font-medium">{update.status}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <Card className="rounded-2xl shadow-lg bg-white">
                <CardContent className="p-12">
                  <h4 className="text-2xl font-bold mb-4">No Donation Updates Yet</h4>
                  <p className="text-gray-600">Check back soon for updates on our charitable contributions.</p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2E2E2E] text-white py-16 text-center">
        <p>© 2025 SunKind Studio. All rights reserved.</p>
      </footer>
    </div>
    </div>
  );
}