import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  Book,
  ArrowRight,
  Play,
  Settings,
  Shield,
  Download,
  BarChart3,
  AlertCircle,
  CheckCircle,
  Code,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Documentation - DirhamLedger | Complete User Guide',
  description: 'Complete documentation for DirhamLedger. Learn how to manage your personal finances with blockchain security, export data, and use advanced features.',
  keywords: ['dirham ledger docs', 'personal finance guide', 'blockchain finance documentation', 'morocco finance help'],
  openGraph: {
    title: 'DirhamLedger Documentation - Complete User Guide',
    description: 'Everything you need to know about using DirhamLedger for secure personal finance management.',
  },
};

const sidebarSections = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Quick Start Guide', href: '#quick-start', icon: Play },
      { title: 'First Transaction', href: '#first-transaction', icon: CheckCircle },
      { title: 'Interface Overview', href: '#interface', icon: Book }
    ]
  },
  {
    title: 'Managing Data',
    items: [
      { title: 'Adding Transactions', href: '#transactions', icon: Code },
      { title: 'Categories & Labels', href: '#categories', icon: Settings },
      { title: 'Export & Import', href: '#export-import', icon: Download }
    ]
  },
  {
    title: 'Advanced Features',
    items: [
      { title: 'Analytics & Reports', href: '#analytics', icon: BarChart3 },
      { title: 'Blockchain Verification', href: '#blockchain', icon: Shield },
      { title: 'Data Security', href: '#security', icon: AlertCircle }
    ]
  }
];

export default function DocsPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm">
              <Book className="w-4 h-4" />
              Complete Documentation
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
              Everything You Need to Know About
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> DirhamLedger</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Comprehensive guides, tutorials, and references to help you master
              personal finance management with blockchain security.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="#quick-start">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 text-lg">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/app">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
                >
                  Try DirhamLedger
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Content */}
      <section className="relative px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <h3 className="text-lg font-semibold text-white mb-4">Documentation</h3>

                {sidebarSections.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                      {section.title}
                    </h4>
                    <ul className="space-y-1">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <a
                            href={item.href}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors group"
                          >
                            <item.icon className="w-4 h-4 text-gray-500 group-hover:text-orange-400" />
                            <span className="text-sm">{item.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="pt-6 border-t border-gray-700">
                  <Link href="/api">
                    <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
                      API Reference
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="prose prose-invert max-w-none">
                {/* Getting Started */}
                <div id="quick-start" className="space-y-8 mb-16">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Quick Start Guide</h2>
                    <p className="text-gray-300 text-lg mb-6">
                      Get up and running with DirhamLedger in less than 5 minutes.
                      No registration required, no data stored on external servers.
                    </p>
                  </div>

                  <Card className="bg-gray-800/50 border-gray-700 p-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-orange-400 font-semibold">1</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-2">Open DirhamLedger</h3>
                          <p className="text-gray-300">
                            Navigate to the application and you'll see the main dashboard.
                            Everything runs in your browser with no setup required.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-orange-400 font-semibold">2</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-2">Add Your First Transaction</h3>
                          <p className="text-gray-300">
                            Click "أضف دخل" (Add Income) or "أضف نفقة" (Add Expense) to record your first transaction.
                            All amounts are automatically formatted in Moroccan Dirhams (د.م).
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-orange-400 font-semibold">3</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-2">View Your Balance</h3>
                          <p className="text-gray-300">
                            Your total balance updates instantly, with monthly income and expense breakdowns.
                            The blockchain integrity indicator shows your data is secure.
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Interface Overview */}
                <div id="interface" className="space-y-8 mb-16">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Interface Overview</h2>
                    <p className="text-gray-300 text-lg mb-6">
                      Understanding the DirhamLedger interface and its key components.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                        <BarChart3 className="w-6 h-6 text-blue-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">Balance Dashboard</h3>
                      <p className="text-gray-300 text-sm">
                        The main balance card shows your total funds, monthly income,
                        expenses, and blockchain integrity status in real-time.
                      </p>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">Quick Actions</h3>
                      <p className="text-gray-300 text-sm">
                        Four main action cards for adding income, expenses, viewing the ledger,
                        and exporting data with one-click access.
                      </p>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                        <Settings className="w-6 h-6 text-purple-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">Transaction List</h3>
                      <p className="text-gray-300 text-sm">
                        Recent transactions appear at the bottom with edit/delete options.
                        Full transaction history available in the ledger view.
                      </p>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                        <Shield className="w-6 h-6 text-orange-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">Security Indicators</h3>
                      <p className="text-gray-300 text-sm">
                        Blockchain integrity status, total blocks, and security indicators
                        provide real-time verification of your data.
                      </p>
                    </Card>
                  </div>
                </div>

                {/* Managing Transactions */}
                <div id="transactions" className="space-y-8 mb-16">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Adding Transactions</h2>
                    <p className="text-gray-300 text-lg mb-6">
                      Learn how to effectively record and manage your income and expenses.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Transaction Types</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-green-400 mb-2">Income Transactions</h4>
                          <ul className="text-gray-300 text-sm space-y-1">
                            <li>• Salary and wages</li>
                            <li>• Business revenue</li>
                            <li>• Investment returns</li>
                            <li>• Gifts and bonuses</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-red-400 mb-2">Expense Transactions</h4>
                          <ul className="text-gray-300 text-sm space-y-1">
                            <li>• Daily expenses</li>
                            <li>• Bills and utilities</li>
                            <li>• Shopping and entertainment</li>
                            <li>• Investments and savings</li>
                          </ul>
                        </div>
                      </div>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Best Practices</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-300">
                              <strong className="text-white">Record transactions immediately</strong> -
                              Don't wait until the end of the day or week to maintain accuracy.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-300">
                              <strong className="text-white">Use descriptive notes</strong> -
                              Add context to help you remember what each transaction was for.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-300">
                              <strong className="text-white">Regular backups</strong> -
                              Export your data regularly as CSV or JSON for safekeeping.
                            </p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                {/* Export & Import */}
                <div id="export-import" className="space-y-8 mb-16">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Export & Import Data</h2>
                    <p className="text-gray-300 text-lg mb-6">
                      Keep your data portable and create backups with DirhamLedger's
                      export and import functionality.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Export Options</h3>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-blue-400 mb-2">CSV Format</h4>
                          <p className="text-gray-300 text-sm">
                            Perfect for spreadsheets like Excel or Google Sheets.
                            Includes all transaction data with headers.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-purple-400 mb-2">JSON Format</h4>
                          <p className="text-gray-300 text-sm">
                            Machine-readable format ideal for developers or data analysis.
                            Preserves all metadata and structure.
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700 p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Import Guidelines</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-300 text-sm">
                            Ensure your data follows the correct format before importing
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-300 text-sm">
                            Backup existing data before performing large imports
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-300 text-sm">
                            Verify imported data accuracy after the process completes
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                {/* Get Help */}
                <div className="bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">Need More Help?</h3>
                  <p className="text-orange-100 mb-6">
                    Can't find what you're looking for? Our support team is here to help
                    you get the most out of DirhamLedger.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact">
                      <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                        Contact Support
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                    <Link href="/api">
                      <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                        API Reference
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
