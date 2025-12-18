"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from '@supabase/supabase-js'
import supabaseConfig from '@/lib/supabase'

const supabase = createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabaseKey)

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/login";
        return;
      }
      setUser(user);

      // Load cart from localStorage (in production, this would be from database)
      const savedCart = localStorage.getItem(`cart_${user.id}`) || "[]";
      setCart(JSON.parse(savedCart));
      setLoading(false);
    };

    getUser();
  }, []);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Redirect to Amazon for purchase
    // You can customize this URL to point to your specific Amazon product page
    window.location.href = "https://www.amazon.com";
  };

  const updateCart = (newCart) => {
    setCart(newCart);
    if (user) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(newCart));
    }
  };

  const addItem = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      updateCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      updateCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeItem = (productId) => {
    updateCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }
    updateCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price.replace('$', '')) * item.quantity), 0);
  };

  if (loading) return <div className="pt-20 flex items-center justify-center min-h-screen"><div>Loading...</div></div>;
  if (!user) return null;

  return (
    <div className="pt-20">
    <div className="bg-[#FFF6E5] text-[#2E2E2E] min-h-screen">
      {/* HEADER */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="flex items-center gap-2">
              ← Back to Shop
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-yellow-600">Your Cart</h1>
          <div></div>
        </div>
      </header>

      {/* CART CONTENT */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some SunKind charms to get started!</p>
            <Link href="/shop">
              <Button className="rounded-xl px-8 py-3">
                Browse Products
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* CART ITEMS */}
            <div className="space-y-4">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="rounded-xl shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-6">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-bold">{item.name}</h3>
                          <p className="text-gray-600">{item.description}</p>
                          <p className="text-lg font-semibold text-yellow-600 mt-1">{item.price}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="rounded-full w-8 h-8 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="rounded-full w-8 h-8 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* CART SUMMARY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="rounded-xl shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold">Cart Total</h3>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-yellow-600">${getTotal().toFixed(2)}</p>
                      <p className="text-sm text-gray-600">Free shipping on all orders</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Link href="/shop" className="flex-1">
                      <Button variant="outline" className="w-full rounded-xl py-3">
                        Continue Shopping
                      </Button>
                    </Link>
                    <Button
                      className="flex-1 rounded-xl py-3"
                      onClick={handleCheckout}
                      disabled={cart.length === 0}
                    >
                      <ShoppingBag className="mr-2 w-4 h-4" />
                      Order on Amazon
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="bg-[#2E2E2E] text-white py-16 text-center mt-16">
        <p>© 2025 SunKind Studio. All rights reserved.</p>
      </footer>
    </div>
    </div>
  );
}