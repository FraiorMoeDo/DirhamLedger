import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  Shield,
  TrendingUp,
  Lock,
  BarChart3,
  Download,
  Globe,
  Smartphone,
  Zap,
  Database,
  FileText,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Eye,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Features - DirhamLedger | Complete Feature Overview',
  description: 'Explore all DirhamLedger features: blockchain security, smart analytics, Arabic support, data export/import, mobile optimization, and more.',
  keywords: ['dirham ledger features', 'blockchain finance', 'personal finance features', 'moroccan dirham', 'financial analytics'],
  openGraph: {
    title: 'DirhamLedger Features - Comprehensive Personal Finance Tools',
    description: 'Discover every feature that makes DirhamLedger the most advanced personal finance platform for Morocco.',
  },
};

const coreFeatures = [
  {
    icon: Shield,
    title: 'Blockchain Security',
    description: 'Every transaction is cryptographically secured with SHA-256 hashing. Your financial data integrity is mathematically guaranteed.',
    details: [
      'SHA-256 cryptographic hashing',
      'Immutable transaction records',
      'Tamper-proof financial history',
      'Military-grade data protection'
    ],
    gradient: 'from-orange-500 to-pink-500'
  },
  {
    icon: TrendingUp,
    title: 'Smart Analytics',
    description: 'Visualize your spending patterns with interactive charts. Get insights into your financial habits and make smarter decisions.',
    details: [
      'Interactive charts and graphs',
      'Monthly spending analysis',
      'Income vs expense tracking',
      'Financial trend identification'
    ],
    gradient: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Globe,
    title: 'Arabic & RTL Support',
    description: 'Full Arabic interface with right-to-left text support. Navigate comfortably in your preferred language.',
    details: [
      'Complete Arabic localization',
      'Right-to-left text direction',
      'Cultural financial context',
      'Moroccan Dirham formatting'
    ],
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Download,
    title: 'Export & Import',
    description: 'Seamlessly export your data to CSV or JSON formats. Import existing financial data with ease.',
    details: [
      'CSV export for spreadsheets',
      'JSON format for developers',
      'Bulk data import capability',
      'Backup and restore functionality'
    ],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Perfect experience on all devices. Manage your finances on-the-go with our responsive design.',
    details: [
      'Responsive design for all screens',
      'Touch-friendly interface',
      'Offline capability',
      'Progressive web app features'
    ],
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built with modern web technologies for instant loading and smooth interactions. No waiting, just managing.',
    details: [
      'Instant page loads',
      'Real-time data updates',
      'Smooth animations',
      'Optimized performance'
    ],
    gradient: 'from-yellow-500 to-orange-500'
  }
];

const advancedFeatures = [
  {
    icon: Database,
    title: 'Append-Only Ledger',
    description: 'Blockchain-inspired append-only design ensures complete transaction history preservation.',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    icon: Eye,
    title: 'Ledger Integrity Verification',
    description: 'Real-time verification of your financial data integrity with cryptographic proof.',
    gradient: 'from-rose-500 to-pink-500'
  },
  {
    icon: FileText,
    title: 'Detailed Transaction Records',
    description: 'Comprehensive transaction tracking with categories, descriptions, and timestamps.',
    gradient: 'from-slate-500 to-gray-500'
  },
  {
    icon: AlertTriangle,
    title: 'Crisis Simulation',
    description: 'Financial stress testing to prepare for economic uncertainties and plan accordingly.',
    gradient: 'from-amber-500 to-yellow-500'
  },
  {
    icon: RefreshCw,
    title: 'Real-Time Balance Updates',
    description: 'Instant balance calculations and updates as you add or modify transactions.',
    gradient: 'from-teal-500 to-cyan-500'
  },
  {
    icon: BarChart3,
    title: 'Advanced Reporting',
    description: 'Comprehensive financial reports with charts, trends, and actionable insights.',
    gradient: 'from-indigo-500 to-blue-500'
  }
];

export default function FeaturesPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              Complete Feature Overview
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
              Every Feature You Need for
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> Financial Success</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              DirhamLedger combines cutting-edge blockchain technology with intuitive design
              to deliver the most comprehensive personal finance platform for Morocco.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/app">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 text-lg">
                  Try All Features Free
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
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Core Features
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The fundamental capabilities that make DirhamLedger the most trusted
              personal finance platform in Morocco.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {coreFeatures.map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 p-8 hover:bg-gray-700/50 transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-3 text-gray-400">
                      <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="relative px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Advanced Capabilities
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional-grade features for users who demand the highest level
              of financial management and security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedFeatures.map((feature, index) => (
              <Card key={index} className="bg-gray-800/30 border-gray-700 p-6 hover:bg-gray-700/30 transition-all duration-300 group">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Focus */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-white">
                  Security-First Design
                </h2>
                <p className="text-xl text-gray-300">
                  Your financial data deserves military-grade protection.
                  DirhamLedger uses the same cryptographic principles that secure
                  blockchain networks worldwide.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center mt-1">
                    <Lock className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Offline-First Architecture</h3>
                    <p className="text-gray-400">Your data never leaves your device unless you explicitly export it.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mt-1">
                    <Shield className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Cryptographic Integrity</h3>
                    <p className="text-gray-400">Every transaction is hashed and linked, creating an unbreakable chain of financial records.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center mt-1">
                    <Eye className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Transparent Operations</h3>
                    <p className="text-gray-400">Full visibility into how your data is processed and stored, with no hidden operations.</p>
                  </div>
                </div>
              </div>

              <Link href="/security">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  Learn About Security
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-white">Ledger Integrity Status</h4>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-green-500/10 rounded-lg p-4">
                      <div className="text-green-400 text-sm mb-1">SHA-256 Hash Verification</div>
                      <div className="text-white font-mono text-xs">a1b2c3d4e5f6...verified ✓</div>
                    </div>

                    <div className="bg-blue-500/10 rounded-lg p-4">
                      <div className="text-blue-400 text-sm mb-1">Block Chain Status</div>
                      <div className="text-white text-sm">247 blocks, all valid ✓</div>
                    </div>

                    <div className="bg-orange-500/10 rounded-lg p-4">
                      <div className="text-orange-400 text-sm mb-1">Data Integrity</div>
                      <div className="text-white text-sm">100% verified ✓</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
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
                Experience Every Feature Today
              </h2>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Don't just read about features – experience them yourself.
                DirhamLedger is completely free and requires no registration.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/app">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                    Try All Features Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/docs">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                  >
                    Read Documentation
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
