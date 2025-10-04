'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Smartphone, Lock, BarChart3, Download, Globe, CheckCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Homepage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm">
                  <Star className="w-4 h-4" />
                  Blockchain-Powered Personal Finance
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Master Your
                  <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> Dirham </span>
                  Journey
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                  The first blockchain-secured personal finance ledger designed specifically for Moroccan Dirhams.
                  Track every transaction with military-grade security and crystal-clear insights.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/app">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 text-lg">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/product">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-5 h-5 text-orange-400" />
                  <span>Free Forever</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-5 h-5 text-orange-400" />
                  <span>No Registration</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-5 h-5 text-orange-400" />
                  <span>100% Private</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-pink-500/5"></div>
                <div className="relative p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Total Balance</h3>
                    <Shield className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">15,450.75 د.م</div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-orange-500/10 rounded-lg p-3">
                      <div className="text-orange-400 text-sm">Monthly Income</div>
                      <div className="text-white font-semibold">8,200.00 د.م</div>
                    </div>
                    <div className="bg-pink-500/10 rounded-lg p-3">
                      <div className="text-pink-400 text-sm">Monthly Expenses</div>
                      <div className="text-white font-semibold">3,750.25 د.م</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Built for Modern Morocco
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every feature designed with Moroccan financial habits in mind.
              From Dirham calculations to Arabic interface support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="bg-gray-800/50 border-gray-700 p-6 group hover:bg-gray-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Blockchain Security</h3>
              <p className="text-gray-300">
                Every transaction is cryptographically secured with SHA-256 hashing.
                Your financial data integrity is mathematically guaranteed.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-gray-800/50 border-gray-700 p-6 group hover:bg-gray-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Smart Analytics</h3>
              <p className="text-gray-300">
                Visualize your spending patterns with interactive charts.
                Get insights into your financial habits and make smarter decisions.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-gray-800/50 border-gray-700 p-6 group hover:bg-gray-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Arabic & RTL Support</h3>
              <p className="text-gray-300">
                Full Arabic interface with right-to-left text support.
                Navigate comfortably in your preferred language.
              </p>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/features">
              <Button
                variant="outline"
                size="lg"
                className="border-gray-600 text-gray-300 hover:bg-gray-800"
              >
                View All Features
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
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
                Ready to Transform Your Financial Future?
              </h2>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Join thousands of Moroccans who have taken control of their finances with DirhamLedger.
                Start your journey today – completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/app">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                    Get Started — It's Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                  >
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
