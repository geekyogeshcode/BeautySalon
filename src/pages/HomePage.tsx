import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Users, Award, ArrowRight, Sparkles } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const HomePage: React.FC = () => {
  const services = [
    {
      name: 'Premium Haircut & Styling',
      description: 'Expert cuts and styling for all hair types',
      price: 'From $80',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg',
    },
    {
      name: 'Luxury Facial Treatment',
      description: 'Rejuvenating facials with premium products',
      price: 'From $120',
      image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg',
    },
    {
      name: 'Bridal Makeup',
      description: 'Complete bridal beauty transformation',
      price: 'From $200',
      image: 'https://images.pexels.com/photos/1115680/pexels-photo-1115680.jpeg',
    },
    {
      name: 'Nail Art & Manicure',
      description: 'Creative nail designs and care',
      price: 'From $60',
      image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Absolutely amazing experience! The stylists are so talented and the atmosphere is so relaxing.',
      service: 'Hair & Makeup',
    },
    {
      name: 'Emily Chen',
      rating: 5,
      text: 'Best facial I\'ve ever had. My skin has never looked better. The staff is incredibly professional.',
      service: 'Facial Treatment',
    },
    {
      name: 'Maria Rodriguez',
      rating: 5,
      text: 'Perfect for my wedding day! They made me feel like a princess. Highly recommend!',
      service: 'Bridal Package',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/3992876/pexels-photo-3992876.jpeg"
            alt="Luxury salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-purple-900/30 to-gold-900/40"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Where Beauty
              <span className="block bg-gradient-to-r from-gold-400 to-primary-400 bg-clip-text text-transparent">
                Meets Serenity
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Experience luxury beauty treatments in our tranquil sanctuary. 
              Expert stylists, premium products, and personalized care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/book"
                className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <Calendar className="h-5 w-5" />
                <span>Book Appointment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/20 backdrop-blur-lg text-white border border-white/30 rounded-full font-semibold text-lg hover:bg-white/30 hover:scale-105 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 animate-float">
          <Sparkles className="h-8 w-8 text-gold-400/60" />
        </div>
        <div className="absolute bottom-1/4 right-10 animate-float" style={{ animationDelay: '2s' }}>
          <Sparkles className="h-6 w-6 text-primary-400/60" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: 'Happy Clients', value: '2,500+' },
              { icon: Award, label: 'Years Experience', value: '15+' },
              { icon: Star, label: 'Average Rating', value: '4.9' },
              { icon: Sparkles, label: 'Services', value: '25+' },
            ].map((stat, index) => (
              <GlassmorphicCard key={index} className="p-6 text-center">
                <stat.icon className="h-8 w-8 text-primary-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </GlassmorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Services */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Trending Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover our most popular treatments designed to enhance your natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <GlassmorphicCard key={index} className="overflow-hidden group">
                <div className="relative h-48">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold mb-1">{service.price}</div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>
                  <Link
                    to="/book"
                    className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                  >
                    Book Now
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </GlassmorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50/50 to-gold-50/50 dark:from-primary-900/20 dark:to-gold-900/20">
        <div className="max-w-6xl mx-auto">
          <GlassmorphicCard className="p-8 md:p-12 text-center">
            <div className="mb-6">
              <Sparkles className="h-12 w-12 text-gold-500 mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-white mb-4">
                Special Holiday Offer
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                Book any premium service and get 20% off your next appointment
              </p>
              <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-6">
                Valid until December 31st
              </div>
              <Link
                to="/book"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Claim Offer
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </GlassmorphicCard>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real stories from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <GlassmorphicCard key={index} className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    {testimonial.service}
                  </div>
                </div>
              </GlassmorphicCard>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/reviews"
              className="inline-flex items-center px-6 py-3 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300"
            >
              View All Reviews
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;