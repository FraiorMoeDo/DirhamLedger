'use client';

import React from 'react';
import { ArrowRight, Shield, TrendingUp, Download, BarChart3, Lock, Smartphone, Globe, CheckCircle, Star, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DirhamLedgerLogo from '@/components/DirhamLedgerLogo';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <DirhamLedgerLogo size="md" showText={true} className="text-white" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
            <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
            <Link href="/">
              <Button variant="outline" className="border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white">
                Open App
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm">
                  <Star className="w-4 h-4" />
                  Blockchain-Powered Personal Finance
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Master Your
                  <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Dirham </span>
                  Journey
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed max-w-xl">
                  The first blockchain-secured personal finance ledger designed specifically for Moroccan Dirhams.
                  Track every transaction with military-grade security and crystal-clear insights.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/">
                  <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-4 text-lg">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-4 text-lg"
                >
                  View Demo
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>Free Forever</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>No Registration</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>100% Private</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/5"></div>
                <div className="relative p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Total Balance</h3>
                    <Shield className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">15,450.75 د.م</div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-emerald-500/10 rounded-lg p-3">
                      <div className="text-emerald-400 text-sm">Monthly Income</div>
                      <div className="text-white font-semibold">8,200.00 د.م</div>
                    </div>
                    <div className="bg-red-500/10 rounded-lg p-3">
                      <div className="text-red-400 text-sm">Monthly Expenses</div>
                      <div className="text-white font-semibold">3,750.25 د.م</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative px-6 py-24 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Built for Modern Morocco
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Every feature designed with Moroccan financial habits in mind.
              From Dirham calculations to Arabic interface support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Blockchain Security</h3>
              <p className="text-slate-300">
                Every transaction is cryptographically secured with SHA-256 hashing.
                Your financial data integrity is mathematically guaranteed.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Smart Analytics</h3>
              <p className="text-slate-300">
                Visualize your spending patterns with interactive charts.
                Get insights into your financial habits and make smarter decisions.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Arabic & RTL Support</h3>
              <p className="text-slate-300">
                Full Arabic interface with right-to-left text support.
                Navigate comfortably in your preferred language.
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Download className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Export & Import</h3>
              <p className="text-slate-300">
                Seamlessly export your data to CSV or JSON formats.
                Import existing financial data with ease.
              </p>
            </Card>

            {/* Feature 5 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Mobile Optimized</h3>
              <p className="text-slate-300">
                Perfect experience on all devices. Manage your finances
                on-the-go with our responsive design.
              </p>
            </Card>

            {/* Feature 6 */}
            <Card className="bg-slate-800/50 border-slate-700 p-6 group hover:bg-slate-700/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Lightning Fast</h3>
              <p className="text-slate-300">
                Built with modern web technologies for instant loading
                and smooth interactions. No waiting, just managing.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-slate-800/30 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-xl text-slate-300 mb-6 italic">
              "Finally, a personal finance app that understands Moroccan financial culture.
              The blockchain security gives me complete peace of mind."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">Ahmed Benali</div>
                <div className="text-slate-400">Financial Consultant, Casablanca</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl font-bold text-white">
                Ready to Transform Your Financial Future?
              </h2>
              <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
                Join thousands of Moroccans who have taken control of their finances with DirhamLedger.
                Start your journey today – completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/">
                  <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                    Get Started — It's Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  Download Offline Version
                </Button>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-16 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="space-y-4">
              <DirhamLedgerLogo size="md" showText={true} className="text-white" />
              <p className="text-slate-400 text-sm leading-relaxed">
                The most secure and intuitive personal finance platform for Moroccan Dirhams.
                Built with blockchain technology.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                  <Globe className="w-4 h-4 text-slate-400 hover:text-white" />
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                  <Users className="w-4 h-4 text-slate-400 hover:text-white" />
                </div>
              </div>
            </div>

            {/* Product Column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Release Notes</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Media Kit</a></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Compliance</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 DirhamLedger. All rights reserved. Made with ❤️ for Morocco.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Status</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Support</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Community</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
