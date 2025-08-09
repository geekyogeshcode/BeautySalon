import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, ArrowRight } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'hair', name: 'Hair' },
    { id: 'facial', name: 'Facial' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'nails', name: 'Nails' },
    { id: 'body', name: 'Body' },
  ];

  const services = [
    {
      id: 1,
      name: 'Signature Haircut & Styling',
      category: 'hair',
      description: 'Personalized cut and style consultation with premium styling',
      price: 85,
      duration: '90 min',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg',
    },
    {
      id: 2,
      name: 'Luxury Deep Facial',
      category: 'facial',
      description: 'Multi-step facial with premium products and relaxing massage',
      price: 120,
      duration: '75 min',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg',
    },
    {
      id: 3,
      name: 'Bridal Makeup Package',
      category: 'makeup',
      description: 'Complete bridal look with trial session and touch-up kit',
      price: 250,
      duration: '3 hours',
      rating: 5.0,
      image: 'https://images.pexels.com/photos/1115680/pexels-photo-1115680.jpeg',
    },
    {
      id: 4,
      name: 'Gel Manicure & Nail Art',
      category: 'nails',
      description: 'Long-lasting gel polish with custom nail art design',
      price: 65,
      duration: '60 min',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg',
    },
    {
      id: 5,
      name: 'Balayage Hair Color',
      category: 'hair',
      description: 'Hand-painted highlights for natural, sun-kissed look',
      price: 150,
      duration: '3 hours',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg',
    },
    {
      id: 6,
      name: 'Anti-Aging Facial',
      category: 'facial',
      description: 'Advanced treatment targeting fine lines and skin rejuvenation',
      price: 140,
      duration: '90 min',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3985363/pexels-photo-3985363.jpeg',
    },
    {
      id: 7,
      name: 'Evening Makeup',
      category: 'makeup',
      description: 'Glamorous makeup for special occasions and events',
      price: 95,
      duration: '60 min',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg',
    },
    {
      id: 8,
      name: 'Luxury Pedicure',
      category: 'nails',
      description: 'Relaxing foot treatment with massage and polish',
      price: 55,
      duration: '45 min',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg',
    },
    {
      id: 9,
      name: 'Full Body Massage',
      category: 'body',
      description: 'Therapeutic massage for complete relaxation and wellness',
      price: 110,
      duration: '60 min',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg',
    },
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 dark:text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Indulge in our comprehensive range of luxury beauty treatments, 
            each designed to enhance your natural radiance and provide a tranquil escape.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-gold-500 text-white shadow-lg scale-105'
                  : 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <GlassmorphicCard key={service.id} className="overflow-hidden group">
              <div className="relative h-64">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <Star className="h-4 w-4 text-gold-400 fill-current" />
                    <span className="text-white text-sm font-medium">{service.rating}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="text-white">
                    <div className="text-2xl font-bold">${service.price}</div>
                    <div className="flex items-center text-sm opacity-80">
                      <Clock className="h-4 w-4 mr-1" />
                      {service.duration}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {service.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <Link
                    to={`/book?service=${service.id}`}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    Book Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                  <button className="text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </GlassmorphicCard>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20">
          <GlassmorphicCard className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Our expert team can create custom treatments tailored to your specific needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105 transition-all duration-300"
            >
              Contact Us
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </GlassmorphicCard>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;