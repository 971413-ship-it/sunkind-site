"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from '@supabase/supabase-js'
import supabaseConfig from '@/lib/supabase'
import Image from "next/image";

const supabase = createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabaseKey)

// EASY TO EDIT: All Amazon redirect URLs in one place
const AMAZON_URLS = {
  1: "https://www.amazon.com/sunkind-classic-sunflower-charm",
  2: "https://www.amazon.com/sunkind-deluxe-sunflower-set", 
  3: "https://www.amazon.com/sunkind-mini-sunflower-pin"
};

export default function ShopPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  const products = [
    {
      id: 1,
      name: "Classic Sunflower Charm",
      price: "$25",
      image: "/sunflower-charm.jpeg",
      description: "Hand-crocheted yellow sunflower charm, perfect for bags and backpacks.",
      amazonUrl: AMAZON_URLS[1]
    },
    {
      id: 2,
      name: "Deluxe Sunflower Set",
      price: "$45",
      image: "/sunflower-on-charm.jpeg",
      description: "Set of two charms with reinforced stitching for extra durability.",
      amazonUrl: AMAZON_URLS[2]
    },
    {
      id: 3,
      name: "Mini Sunflower Pin",
      price: "$15",
      image: "/sunflower-charm.jpeg",
      description: "Smaller version ideal for jackets and hats.",
      amazonUrl: AMAZON_URLS[3]
    }
  ];

  const handleAddToCart = (product) => {
    if (!user) {
      // Redirect to login if not logged in
      router.push("/login");
      return;
    }

    // Add to cart in localStorage
    const cart = JSON.parse(localStorage.getItem(`cart_${user.id}`) || "[]");
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart));

    // Redirect to cart
    router.push("/cart");
  };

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
            Choose Your <span className="text-yellow-500">Sunflower</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Each charm is handmade with love and supports children&apos;s health charities.
          </p>
        </motion.div>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <Card className="rounded-3xl shadow-xl bg-white overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="p-6">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover rounded-2xl mb-4"
                  />
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-yellow-600">{product.price}</span>
                      <Button 
                        className="rounded-full px-6 py-3 shadow-lg"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingBag className="mr-2 w-4 h-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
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