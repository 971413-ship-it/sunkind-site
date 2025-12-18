"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Home, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FFF6E5] flex items-center justify-center p-8">
      <div className="text-center max-w-2xl">
        {/* 404 Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-bold text-[#2E2E2E] mb-4 opacity-20">404</h1>
          <h2 className="text-4xl font-bold text-gray-700 mb-6">Page Not Found</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Oops! The page you&apos;re looking for seems to have wandered off.
            Don&apos;t worry, it happens to the best of us.
          </p>

          <div className="bg-white rounded-3xl p-8 shadow-xl mb-8 max-w-md mx-auto">
            <Search className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <p className="text-gray-600">
              Maybe try checking the URL or head back to explore our beautiful SunKind Studio collection.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="rounded-full px-8 py-3 shadow-lg bg-yellow-500 hover:bg-yellow-600 text-white">
                <Home className="mr-2 w-4 h-4" />
                Go Home
              </Button>
            </Link>

            <Link href="/shop">
              <Button variant="outline" className="rounded-full px-8 py-3 shadow-lg border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Browse Shop
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Fun Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12"
        >
          <div className="flex justify-center space-x-4 mb-6">
            <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
            <div className="w-4 h-4 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-4 h-4 bg-yellow-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>

          <p className="text-sm text-gray-500 italic">
            &ldquo;Even in the sunshine, sometimes we lose our way. But every path leads back to kindness.&rdquo;
          </p>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-gray-500"
        >
          <p>© 2025 SunKind Studio. Spreading sunshine, one page at a time.</p>
        </motion.footer>
      </div>
    </div>
  );
}