import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  DollarSign, 
  Wrench, 
  Smartphone, 
  Shield, 
  Globe,
  Mail,
  Search,
  Users,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const HomePage = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Fast Setup',
      description: 'Your website live in days, not weeks.'
    },
    {
      icon: DollarSign,
      title: 'Affordable',
      description: 'Just $20/month, no hidden fees.'
    },
    {
      icon: Wrench,
      title: 'Maintenance Included',
      description: 'Updates, backups, and security handled for you.'
    },
    {
      icon: Smartphone,
      title: 'Mobile-Friendly',
      description: 'Looks perfect on phones, tablets, and desktops.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Tell us about your business',
      description: 'Share your vision, goals, and what makes your business special.'
    },
    {
      number: '02',
      title: 'We builds your website',
      description: 'Professional design and development tailored to your needs.'
    },
    {
      number: '03',
      title: 'Go live & attract more customers',
      description: 'Launch your website and start growing your business online.'
    }
  ];

  const features = [
    { icon: Smartphone, text: 'Mobile-Friendly Design' },
    { icon: Zap, text: 'Free Setup' },
    { icon: Globe, text: 'Custom Domain Support' },
    { icon: Shield, text: 'Secure Hosting & SSL' },
    { icon: Mail, text: 'Business Email Setup' },
    { icon: Wrench, text: '3 Free Updates per Month' },
    { icon: Search, text: 'Basic SEO Setup' },
    { icon: Users, text: 'Google Business Profile Integration' }
  ];

  const reasons = [
    'No upfront cost',
    'Designed for Canadian small business owners',
    'Cancel anytime',
    'Friendly support'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-gradient-to-br from-red-50/20 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional Websites for{' '}
              <span className="text-red-500">Canadian Small Businesses</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-4">
              Just <span className="font-bold text-red-500">$20/Month</span>
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              No upfront costs for standard websites. Hosting, updates, and maintenance included.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Get Started Today
              </Link>
              <Link
                to="/pricing"
                className="border-2 border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200"
              >
                See Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-600 rounded-full mb-4">
                  <benefit.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">Simple steps to get your business online</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="text-5xl font-bold text-red-500 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Features Every Customer Gets
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <feature.icon className="h-5 w-5 text-red-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose RedLeafSites?
              </h2>
              <div className="space-y-4">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={reason}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{reason}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl">🍁</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Made in Canada
                  </h3>
                  <p className="text-gray-600">
                    Supporting Canadian small businesses with professional web design services.
                  </p>
                </div>
              </div>
            </motion.div>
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
              Ready to Grow Your Business Online?
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Get your professional website up and running in days, not weeks.
            </p>
            <Link
              to="/contact"
              className="bg-white text-red-500 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-block"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center mb-6">
              <span className="text-2xl">🍁</span>
              <span className="ml-2 text-xl font-bold">
                RedLeaf<span className="text-red-500">Sites</span>
              </span>
            </div>
            
            <div className="flex justify-center space-x-8 mb-6">
              <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                About
              </Link>
              <Link to="/pricing" className="text-gray-300 hover:text-white transition-colors duration-200">
                Pricing
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                Contact
              </Link>
            </div>
            
            <p className="text-gray-400">
              Copyright © 2025 RedLeafSites. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;