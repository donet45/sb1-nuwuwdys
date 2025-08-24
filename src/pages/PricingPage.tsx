import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertCircle } from 'lucide-react';

const PricingPage = () => {
  const features = [
    'Free Setup',
    'Up to 5 Pages',
    'Hosting + SSL Included',
    '3 Updates per Month',
    'Mobile-Friendly Design',
    'Maintenance & Security',
    'Basic SEO Setup',
    'Contact Form + Social Media Links',
    'Domain assistance (customer pays for domain)'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Simple, Transparent Pricing for{' '}
              <span className="text-red-500">Canadian Small Businesses</span>
            </h1>
            <p className="text-xl text-gray-600">
              No setup fees. No hidden costs. Cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white border-2 border-red-200 rounded-2xl shadow-xl p-8 lg:p-12">
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  All-In-One Website Package
                </h2>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-gray-900">$20</span>
                  <span className="text-xl text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">
                  Everything you need to get your business online
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <Link
                  to="/contact"
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-block"
                >
                  Get Started Now
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* E-commerce Add-on Section */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Need E-commerce?
            </h2>
            <p className="text-xl text-gray-600">
              We can add online store functionality to your website
            </p>
          </motion.div>

          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                E-commerce Add-on
              </h3>
              <div className="flex justify-center items-baseline space-x-2 mb-4">
                <span className="text-3xl font-bold text-red-500">$499</span>
                <span className="text-gray-600">setup fee</span>
                <span className="text-gray-400">+</span>
                <span className="text-3xl font-bold text-red-500">$50</span>
                <span className="text-gray-600">/month extra</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {[
                'Product catalog management',
                'Shopping cart functionality',
                'Secure payment processing',
                'Order management system',
                'Inventory tracking',
                'Customer accounts'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/contact"
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
              >
                Discuss E-commerce Needs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Compare the Value
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Traditional Agencies
                </h3>
                <div className="text-2xl font-bold text-red-500 mb-2">
                  $3,000 - $10,000
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  + $100-300/month hosting
                </div>
                <div className="text-sm text-gray-600">
                  6-12 weeks delivery
                </div>
              </div>

              <div className="bg-red-500 p-6 rounded-lg shadow-lg text-white transform scale-105">
                <h3 className="text-lg font-semibold mb-4">
                  RedLeafSites
                </h3>
                <div className="text-2xl font-bold mb-2">
                  $0 upfront
                </div>
                <div className="text-sm mb-4">
                  Just $20/month (everything included)
                </div>
                <div className="text-sm">
                  3-7 days delivery
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  DIY Platforms
                </h3>
                <div className="text-2xl font-bold text-red-500 mb-2">
                  $15-50/month
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  + your time & effort
                </div>
                <div className="text-sm text-gray-600">
                  Weeks to months (if you finish)
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                  Lock in Your Rate Today
                </h3>
                <p className="text-yellow-700">
                  As our services expand and we add new features, pricing may change for new customers. 
                  However, existing customers will always maintain their current rate. 
                  Start today and secure your $20/month rate forever.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "What happens if I want to cancel?",
                answer: "You can cancel anytime with no penalties. We believe in earning your business every month."
              },
              {
                question: "Do you really include hosting and maintenance?",
                answer: "Yes! Your $20/month includes everything: hosting, SSL certificate, security updates, backups, and basic maintenance."
              },
              {
                question: "How many updates do I get per month?",
                answer: "You get 3 content updates per month included in your plan. Need more? We can discuss custom arrangements."
              },
              {
                question: "What if I need a custom feature?",
                answer: "We're happy to discuss custom features and modifications. Additional development work is billed separately at fair rates."
              },
              {
                question: "Who pays for the domain name?",
                answer: "The customer is responsible for purchasing and maintaining their domain name. We're happy to help you choose and register the perfect domain for your business."
              },
              {
                question: "How many pages are included?",
                answer: "Our standard package includes up to 5 pages, which covers most small business needs (Home, About, Services, Contact, etc.). Need more pages? We can discuss additional options."
              },
              {
                question: "Do you work with all types of businesses?",
                answer: "We specialize in Canadian small businesses across various industries. Our focus is on helping local entrepreneurs establish their online presence effectively."
              }
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Join the growing number of Canadian businesses choosing RedLeafSites.
            </p>
            <Link
              to="/contact"
              className="bg-white text-red-500 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-block"
            >
              Start Your Website Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;