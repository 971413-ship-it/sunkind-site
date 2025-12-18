"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sun, Home, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from '@supabase/supabase-js'
import supabaseConfig from '@/lib/supabase'

const supabase = createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabaseKey)

export default function Navigation() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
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

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/impact", label: "Impact" },
    { href: "/transparency", label: "Transparency" },
    ...(user ? [{ href: "/cart", label: "Cart" }] : []),
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-yellow-200"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Home Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/">
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 transition-all duration-300 rounded-full px-4 py-2"
            >
              <motion.div
                animate={{ rotate: pathname === "/" ? 0 : 360 }}
                transition={{ duration: 0.5 }}
              >
                <Home className="w-5 h-5" />
              </motion.div>
              <Sun className="w-4 h-4" />
              <span className="font-bold">SunKind</span>
            </Button>
          </Link>
        </motion.div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <motion.div
              key={item.href}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link href={item.href}>
                <Button
                  variant={pathname === item.href ? "default" : "ghost"}
                  className={`transition-all duration-300 rounded-full px-6 py-2 ${
                    pathname === item.href
                      ? "bg-yellow-500 text-white shadow-lg"
                      : "text-gray-700 hover:text-yellow-600 hover:bg-yellow-50"
                  }`}
                >
                  {item.label}
                </Button>
              </Link>
            </motion.div>
          ))}

          {/* Login/Logout Button */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {user ? (
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-300 rounded-full px-6 py-2"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            ) : (
              <Link href="/login">
                <Button
                  variant={pathname === "/login" ? "default" : "ghost"}
                  className={`transition-all duration-300 rounded-full px-6 py-2 ${
                    pathname === "/login"
                      ? "bg-yellow-500 text-white shadow-lg"
                      : "text-gray-700 hover:text-yellow-600 hover:bg-yellow-50"
                  }`}
                >
                  Login
                </Button>
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}