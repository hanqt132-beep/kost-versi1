/**
 * Landing Page - Institutional Digital Platform
 * Production-Grade Homepage
 * 
 * Design Principles:
 * - Authoritative hero section
 * - Structured value proposition
 * - Trust indicators
 * - Enterprise-grade footer
 * - Subtle call-to-actions
 */

import React from 'react';
import {
  Shield, TrendingUp, Zap, Users, Check, ChevronRight,
  Building, Award, Globe, Lock, BarChart3, Clock
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-carbon-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                K
              </div>
              <span className="text-xl font-bold text-carbon-900">KostApp</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-carbon-600 hover:text-carbon-900 font-medium transition-colors">Features</a>
              <a href="#pricing" className="text-carbon-600 hover:text-carbon-900 font-medium transition-colors">Pricing</a>
              <a href="#about" className="text-carbon-600 hover:text-carbon-900 font-medium transition-colors">About</a>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onLogin}
                className="px-4 py-2 text-carbon-700 hover:text-carbon-900 font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={onGetStarted}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-carbon-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Trusted by 10,000+ users</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-carbon-900 mb-6 leading-tight">
              Enterprise-Grade<br />
              <span className="text-primary-600">Rental Management</span>
            </h1>

            <p className="text-xl text-carbon-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Streamline your property rental operations with our production-ready platform. 
              Built for scale, security, and institutional reliability.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg flex items-center gap-2 shadow-lg"
              >
                Start Free Trial
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-carbon-300 text-carbon-900 rounded-lg hover:bg-carbon-50 transition-colors font-semibold text-lg">
                Schedule Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex items-center justify-center gap-12 text-sm text-carbon-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success-500" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-500" />
                <span>Bank-Level Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-midnight-800" />
                <span>99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-carbon-900 mb-4">
              Built for Modern Operations
            </h2>
            <p className="text-xl text-carbon-600 max-w-2xl mx-auto">
              Enterprise features that scale with your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Financial-Grade Security"
              description="End-to-end encryption, secure payment processing, and compliance with industry standards."
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="Advanced Analytics"
              description="Real-time insights, revenue tracking, and comprehensive reporting dashboards."
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Automated Workflows"
              description="Streamline operations with intelligent automation and notification systems."
            />
            <FeatureCard
              icon={<Users className="w-6 h-6" />}
              title="User Management"
              description="Role-based access control with granular permissions and audit trails."
            />
            <FeatureCard
              icon={<Clock className="w-6 h-6" />}
              title="24/7 Support"
              description="Dedicated support team ready to help you succeed at any time."
            />
            <FeatureCard
              icon={<Lock className="w-6 h-6" />}
              title="Data Privacy"
              description="GDPR compliant with data residency options and privacy-first architecture."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-carbon-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-carbon-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-carbon-600">
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              name="Starter"
              price="Free"
              features={[
                '5 properties',
                'Basic analytics',
                'Email support',
                'Mobile app access',
              ]}
            />
            <PricingCard
              name="Professional"
              price="Rp 199K"
              period="/month"
              features={[
                'Unlimited properties',
                'Advanced analytics',
                'Priority support',
                'API access',
                'Custom reports',
              ]}
              popular
            />
            <PricingCard
              name="Enterprise"
              price="Custom"
              features={[
                'Everything in Pro',
                'Dedicated support',
                'Custom integrations',
                'SLA guarantee',
                'White-label options',
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-midnight-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-carbon-300 mb-10">
            Join thousands of businesses already using KostApp to streamline their rental management.
          </p>
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg shadow-xl"
          >
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-carbon-900 text-carbon-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-carbon-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                K
              </div>
              <span className="font-semibold text-white">KostApp</span>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <span>© 2026 KostApp. All rights reserved.</span>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                <span>Enterprise Ready</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: any) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-carbon-200 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-carbon-900 mb-2">{title}</h3>
      <p className="text-carbon-600">{description}</p>
    </div>
  );
}

// Pricing Card Component
function PricingCard({ name, price, period, features, popular }: any) {
  return (
    <div className={`relative bg-white rounded-xl p-8 shadow-sm ${popular ? 'border-2 border-primary-500' : 'border border-carbon-200'}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="px-4 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-carbon-900 mb-2">{name}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold text-carbon-900">{price}</span>
          {period && <span className="text-carbon-500">{period}</span>}
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature: string, idx: number) => (
          <li key={idx} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
            <span className="text-carbon-600">{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
        popular
          ? 'bg-primary-600 text-white hover:bg-primary-700'
          : 'bg-carbon-900 text-white hover:bg-carbon-800'
      }`}>
        Get Started
      </button>
    </div>
  );
}

// Helper component
function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}
