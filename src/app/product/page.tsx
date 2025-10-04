import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight, Shield, TrendingUp, Lock, BarChart3, Download, Globe, Smartphone, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Product - DirhamLedger | Personal Finance for Morocco',
  description: 'Discover how DirhamLedger revolutionizes personal finance management for Moroccan Dirhams with blockchain security, smart analytics, and Arabic support.',
  keywords: ['dirham ledger', 'personal finance', 'morocco', 'blockchain', 'financial management', 'mad'],
  openGraph: {
    title: 'DirhamLedger Product - Blockchain Finance for Morocco',
    description: 'Secure, transparent, and intelligent personal finance management designed specifically for Moroccan Dirhams.',
  },
};

export default function ProductPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm">
              <Shield className="w-4 h-4" />
              Blockchain-Secured Personal Finance
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
              Personal Finance
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> Reimagined </span>
              for Morocco
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              DirhamLedger is the first blockchain-secured personal finance ledger designed specifically
              for Moroccan Dirhams. Experience unparalleled transparency, security, and insights into
              your financial journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/app">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 text-lg">
                  Try DirhamLedger Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/features">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
                >
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Why Choose DirhamLedger?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We've built the most comprehensive and secure personal finance platform
              tailored specifically for Moroccan financial culture and currency.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Transparency */}
            <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Complete Transparency</h3>
              <p className="text-gray-300 leading-relaxed">
                Every dirham tracked with blockchain-level integrity. View complete transaction
                history with cryptographic proof of authenticity. Your data, your control.
              </p>
            </Card>

            {/* Security */}
            <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Military-Grade Security</h3>
              <p className="text-gray-300 leading-relaxed">
                SHA-256 cryptographic hashing ensures your financial data cannot be tampered with.
                Offline-first design keeps your information private and secure.
              </p>
            </Card>

            {/* Intelligence */}
            <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Smart Insights</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced analytics reveal spending patterns, savings opportunities, and financial trends.
                Make informed decisions with AI-powered insights.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Built for Moroccan Finance
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every feature designed with Moroccan Dirham calculations, Arabic interface,
              and local financial habits in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-6 hover:bg-gray-700/30 transition-colors">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Arabic & RTL Support</h3>
              <p className="text-gray-400 text-sm">Full Arabic interface with right-to-left text support</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-6 hover:bg-gray-700/30 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Export & Import</h3>
              <p className="text-gray-400 text-sm">Seamless data portability with CSV and JSON formats</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-6 hover:bg-gray-700/30 transition-colors">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Mobile Optimized</h3>
              <p className="text-gray-400 text-sm">Perfect experience across all devices and screen sizes</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-6 hover:bg-gray-700/30 transition-colors">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Lightning Fast</h3>
              <p className="text-gray-400 text-sm">Instant loading with modern web technologies</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              How DirhamLedger Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple, secure, and transparent financial management in three easy steps.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Track Transactions</h3>
              <p className="text-gray-300">
                Record your income and expenses in Moroccan Dirhams. Each transaction is
                cryptographically secured and added to your personal blockchain.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Analyze Patterns</h3>
              <p className="text-gray-300">
                View interactive charts and analytics that reveal your spending patterns,
                savings opportunities, and financial trends over time.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Make Decisions</h3>
              <p className="text-gray-300">
                Use insights to make informed financial decisions. Export data for
                accountants, set budgets, and track progress toward financial goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-orange-600 to-pink-600 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl font-bold text-white">
                Start Your Financial Journey Today
              </h2>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Join thousands of Moroccans who trust DirhamLedger for secure,
                transparent personal finance management.
              </p>

              <div className="flex items-center justify-center gap-8 py-6">
                <div className="flex items-center gap-2 text-orange-100">
                  <CheckCircle className="w-5 h-5" />
                  <span>Free Forever</span>
                </div>
                <div className="flex items-center gap-2 text-orange-100">
                  <CheckCircle className="w-5 h-5" />
                  <span>No Registration</span>
                </div>
                <div className="flex items-center gap-2 text-orange-100">
                  <CheckCircle className="w-5 h-5" />
                  <span>100% Private</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/app">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                    Try DirhamLedger Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
