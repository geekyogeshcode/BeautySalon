import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Beauty Lane', 'Wellness District', 'City, State 12345'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['(555) 123-4567', 'Available during business hours'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['hello@serenitybeauty.com', 'We respond within 24 hours'],
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: [
        'Monday - Friday: 9:00 AM - 8:00 PM',
        'Saturday: 9:00 AM - 6:00 PM',
        'Sunday: 10:00 AM - 5:00 PM',
      ],
    },
  ];

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 dark:text-white mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team. We'd love to hear from you and help you with any questions 
            about our services or booking your next appointment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <GlassmorphicCard className="p-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Booking Inquiry</option>
                    <option value="services">Services Question</option>
                    <option value="complaint">Complaint</option>
                    <option value="compliment">Compliment</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500 resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Send className="h-5 w-5 mr-2" />
                Send Message
              </button>
            </form>
          </GlassmorphicCard>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <GlassmorphicCard key={index} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-r from-primary-500 to-gold-500 rounded-full">
                    <info.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600 dark:text-gray-400">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassmorphicCard>
            ))}

            {/* Social Media */}
            <GlassmorphicCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="p-3 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-primary-500 hover:to-gold-500 hover:text-white transition-all duration-300 group"
                >
                  <Instagram className="h-6 w-6 text-gray-600 dark:text-gray-400 group-hover:text-white" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-primary-500 hover:to-gold-500 hover:text-white transition-all duration-300 group"
                >
                  <Facebook className="h-6 w-6 text-gray-600 dark:text-gray-400 group-hover:text-white" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-primary-500 hover:to-gold-500 hover:text-white transition-all duration-300 group"
                >
                  <Twitter className="h-6 w-6 text-gray-600 dark:text-gray-400 group-hover:text-white" />
                </a>
              </div>
            </GlassmorphicCard>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <GlassmorphicCard className="overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-primary-100 to-gold-100 dark:from-primary-900/20 dark:to-gold-900/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  Interactive Map
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Find us at 123 Beauty Lane, Wellness District
                </p>
              </div>
            </div>
          </GlassmorphicCard>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Quick answers to common questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: 'How far in advance should I book?',
                answer: 'We recommend booking 1-2 weeks in advance, especially for weekend appointments and special occasions.',
              },
              {
                question: 'What is your cancellation policy?',
                answer: 'Please provide at least 24 hours notice for cancellations to avoid any charges.',
              },
              {
                question: 'Do you offer consultations?',
                answer: 'Yes, we offer complimentary consultations for new clients and major transformations.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept cash, credit cards, and digital payments. Payment is due at the time of service.',
              },
            ].map((faq, index) => (
              <GlassmorphicCard key={index} className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </GlassmorphicCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;