import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Heart, Users, Zap } from 'lucide-react';

const AboutPage = () => {
  const differences = [
    {
      icon: CheckCircle,
      title: 'Affordable pricing with no surprise costs',
      description: 'Transparent $20/month pricing with everything included.'
    },
    {
      icon: Heart,
      title: 'Personal support — you speak directly with me',
      description: 'No call centers or ticket systems. Direct communication with us.'
    },
    {
      icon: Zap,
      title: 'Simple, fast process — your website ready in days',
      description: 'Streamlined workflow gets you online quickly and efficiently.'
    },
    {
      icon: Users,
      title: 'Designed specifically for Canadian small businesses',
      description: 'Understanding the unique needs of Canadian entrepreneurs.'
    }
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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Helping Canadian Small Businesses{' '}
              <span className="text-red-500">Go Online</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-red-100 w-32 h-32 rounded-full mx-auto lg:mx-0 mb-8 flex items-center justify-center">
                <span className="text-6xl">👋</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Hi, I'm Donet
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p className="text-lg leading-relaxed mb-6">
                  I'm based in Canada and created RedLeafSites to help small businesses get 
                  professional websites at a price that makes sense. With no upfront fees 
                  and just $20/month, you get a fully hosted, maintained, and mobile-friendly 
                  website ready to attract customers.
                </p>
                <p className="text-lg leading-relaxed mb-6">
                  After seeing too many small business owners struggle with expensive web 
                  design agencies or complicated DIY solutions, I knew there had to be a 
                  better way. That's why I created a simple, affordable service that gets 
                  Canadian businesses online quickly and efficiently.
                </p>
                <p className="text-lg leading-relaxed">
                  When you work with RedLeafSites, you're not just getting a website – 
                  you're getting a partner who understands the unique challenges facing 
                  Canadian small businesses.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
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
              What Makes Us Different
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're not just another web design agency. Here's what sets us apart.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {differences.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 p-3 rounded-full flex-shrink-0">
                    <item.icon className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Canadian Pride Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-red-50 p-12 rounded-2xl">
              <div className="text-6xl mb-6">🍁</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Proudly Canadian
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                As a Canadian entrepreneur, I understand the unique challenges and 
                opportunities facing our small businesses. From coast to coast, 
                I'm here to help fellow Canadians establish their online presence 
                and grow their businesses in the digital age.
              </p>
            </div>
          </motion.div>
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
              Ready to Work Together?
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Let's get your Canadian business the professional website it deserves.
            </p>
            <a
              href="/contact"
              className="bg-white text-red-500 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-block"
            >
              Get Started Today
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;