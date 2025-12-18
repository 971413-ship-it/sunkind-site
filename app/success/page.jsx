"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, CheckCircle, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from '@supabase/supabase-js'
import supabaseConfig from '@/lib/supabase'

const supabase = createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabaseKey)

export default function SuccessPage() {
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
      setLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        window.location.href = "/login";
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return null;

  return (
    <div className="pt-20">
    <div className="bg-[#FFF6E5] text-[#2E2E2E] min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full mx-6 text-center"
      >
        <Card className="rounded-3xl shadow-2xl bg-white">
          <CardContent className="p-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6"
            >
              <CheckCircle className="w-10 h-10 text-green-600" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
              <p className="text-gray-600 mb-6">
                You have successfully logged in as <strong>{user.user_metadata?.name || user.email}</strong>
              </p>

              <div className="bg-yellow-50 rounded-xl p-4 mb-6">
                <Sun className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-sm text-yellow-800">
                  Thank you for being part of the SunKind community!
                </p>
              </div>

              <div className="space-y-3">
                <Link href="/shop">
                  <Button className="w-full rounded-xl py-3 shadow-lg">
                    Browse Our Shop
                  </Button>
                </Link>

                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="w-full rounded-xl py-3 border-red-200 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
    </div>
  );
}