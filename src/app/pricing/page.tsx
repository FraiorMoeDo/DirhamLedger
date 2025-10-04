import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  Check,
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  Zap,
  Crown,
  Building,
  Star,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Pricing - DirhamLedger | Simple, Transparent Pricing',
  description: 'Choose the perfect DirhamLedger plan for your needs. Free tier available. Pro and Enterprise plans with advanced features. All prices in Moroccan Dirhams (MAD).',
  keywords: ['dirham ledger pricing', 'morocco finance pricing', 'mad pricing', 'personal finance plans', 'blockchain finance cost'],
  openGraph: {
    title: 'DirhamLedger Pricing - Choose Your Plan',
    description: 'Simple, transparent pricing for the most advanced personal finance platform in Morocco. Free tier available.',
  },
};

const pricingPlans = [
  {
    name: 'Free',
    price: '0',
    period: 'Forever',
    description: 'Perfect for individuals getting started with personal finance management',
    features: [
      'Unlimited transactions',
      'Basic analytics & reports',
      'CSV/JSON export',
      'Mobile responsive design',
      'Arabic & RTL support',
      'Blockchain security',
      'Offline-first storage',
      'Community support'
    ],
    notIncluded: [
      'Advanced analytics',
      'Premium integrations',
      'Priority support',
      'Custom categories'
    ],
    cta: 'Get Started Free',
    href: '/app',
    popular: false,
    gradient: 'from-gray-600 to-gray-700'
  },
  {
    name: 'Pro',
    price: '99',
    period: 'per month',
    description: 'For power users who need advanced features and priority support',
    features: [
      'Everything in Free',
      'Advanced analytics & insights',
      'Custom transaction categories',
      'Premium chart visualizations',
      'Automated backup & sync',
      'Priority email support',
      'Advanced export formats',
      'Financial goal tracking',
      'Budget planning tools',
      'Expense trend analysis'
    ],
    notIncluded: [
      'Multi-user access',
      'API access',
      'Custom integrations'
    ],
    cta: 'Start Pro Trial',
    href: '/contact',
    popular: true,
    gradient: 'from-orange-500 to-pink-500'
  },
  {
    name: 'Enterprise',
    price: '299',
    period: 'per month',
    description: 'For businesses and organizations requiring team collaboration',
    features: [
      'Everything in Pro',
      'Multi-user collaboration',
      'Team analytics dashboard',
      'API access & integrations',
      'Custom branding options',
      'Advanced security features',
      'Dedicated account manager',
      'SLA guarantee (99.9% uptime)',
      'Custom reporting',
      'Bulk data management',
      'GDPR compliance tools',
      'Enterprise SSO'
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    href: '/contact',
    popular: false,
    gradient: 'from-purple-500 to-indigo-500'
  }
];

const faqs = [
  {
    question: 'Why are prices in Moroccan Dirhams?',
    answer: 'DirhamLedger is built specifically for the Moroccan market. All our pricing is transparent and displayed in MAD (د.م) to avoid currency conversion confusion.'
  },
  {
    question: 'Is the Free tier really free forever?',
    answer: 'Yes! The Free tier includes all core features and will always remain free. We believe everyone deserves access to secure personal finance management.'
  },
  {
    question: 'Can I switch between plans?',
    answer: 'Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we will prorate any charges accordingly.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and local Moroccan payment methods including CIH Bank and Attijariwafa Bank transfers.'
  },
  {
    question: 'Is my financial data secure?',
    answer: 'Yes. All plans include military-grade encryption and blockchain-level security. Your data is stored offline-first and never shared with third parties.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes, we offer a 30-day money-back guarantee for all paid plans. If you are not satisfied, we will refund your payment in full.'
  }
];

export default function PricingPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm">
              <Crown className="w-4 h-4" />
              Simple, Transparent Pricing
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
              Choose the Perfect Plan for
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> Your Needs</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Start with our free tier and upgrade as you grow. All plans include
              blockchain security, Arabic support, and mobile optimization.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Check className="w-5 h-5 text-orange-400" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Check className="w-5 h-5 text-orange-400" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Check className="w-5 h-5 text-orange-400" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative bg-gray-800/50 border-gray-700 p-8 ${
                  plan.popular
                    ? 'ring-2 ring-orange-500 transform scale-105'
                    : 'hover:bg-gray-700/50'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center space-y-6">
                  {/* Plan Header */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-gray-400 text-sm">{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-gray-400">د.م</span>
                    </div>
                    <p className="text-gray-400 text-sm">{plan.period}</p>
                  </div>

                  {/* CTA Button */}
                  <Link href={plan.href}>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white'
                          : 'bg-gray-700 hover:bg-gray-600 text-white'
                      }`}
                      size="lg"
                    >
                      {plan.cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>

                  {/* Features List */}
                  <div className="text-left space-y-4">
                    <h4 className="font-semibold text-white">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.notIncluded.length > 0 && (
                      <div className="pt-4 border-t border-gray-700">
                        <ul className="space-y-2">
                          {plan.notIncluded.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-3">
                              <div className="w-4 h-4 flex-shrink-0 mt-0.5">
                                <div className="w-full h-full border border-gray-500 rounded-sm"></div>
                              </div>
                              <span className="text-gray-500 text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Feature Comparison
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Compare all features across our pricing tiers to find the perfect fit for your needs.
            </p>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left p-6 text-white font-semibold">Features</th>
                    <th className="text-center p-6 text-white font-semibold">Free</th>
                    <th className="text-center p-6 text-white font-semibold">Pro</th>
                    <th className="text-center p-6 text-white font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Unlimited Transactions</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Blockchain Security</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Arabic & RTL Support</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Advanced Analytics</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Priority Support</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="p-6 text-gray-300">Multi-user Access</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-300">API Access</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center text-gray-500">—</td>
                    <td className="p-6 text-center"><Check className="w-5 h-5 text-orange-400 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300">
              Have questions about our pricing? We've got answers.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 p-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                    <p className="text-gray-300">{faq.answer}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24 bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-orange-600 to-pink-600 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl font-bold text-white">
                Ready to Start Your Financial Journey?
              </h2>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Join thousands of Moroccans who trust DirhamLedger for secure,
                transparent personal finance management. Start free today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/app">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                    Start Free Today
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
          </div>
        </div>
      </section>
    </div>
  );
}
