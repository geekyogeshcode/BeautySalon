import React from 'react';
import { Heart, Users, Award, Sparkles } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const AboutPage: React.FC = () => {
  const timeline = [
    {
      year: '2009',
      title: 'The Beginning',
      description: 'Serenity Beauty Salon opened its doors with a vision to create a tranquil space for beauty and wellness.',
    },
    {
      year: '2012',
      title: 'Expansion',
      description: 'Added premium facial treatments and wellness services to our offerings.',
    },
    {
      year: '2016',
      title: 'Recognition',
      description: 'Awarded "Best Beauty Salon" by the local business association.',
    },
    {
      year: '2020',
      title: 'Innovation',
      description: 'Introduced eco-friendly products and sustainable beauty practices.',
    },
    {
      year: '2024',
      title: 'Today',
      description: 'Continuing to set standards in luxury beauty treatments and customer satisfaction.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Beauty',
      description: 'We believe beauty comes from within and strive to enhance your natural radiance.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of experience and continuous learning.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in service quality and customer satisfaction.',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Always staying ahead with the latest techniques and premium products.',
    },
  ];

  return (
    <div className="pt-20 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/3992873/pexels-photo-3992873.jpeg"
            alt="Salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            A journey of passion, dedication, and the pursuit of beauty excellence that began over a decade ago.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                At Serenity Beauty Salon, we believe that beauty is more than skin deep. Our mission is to create 
                a sanctuary where you can escape the everyday stress and emerge feeling refreshed, confident, 
                and radiant.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                We combine traditional beauty wisdom with modern techniques, using only the finest products 
                to ensure every treatment is a luxurious experience that nourishes both body and soul.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">15+</div>
                  <div className="text-gray-600 dark:text-gray-400">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">2,500+</div>
                  <div className="text-gray-600 dark:text-gray-400">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">25+</div>
                  <div className="text-gray-600 dark:text-gray-400">Services</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3992856/pexels-photo-3992856.jpeg"
                alt="Salon atmosphere"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50/30 to-gold-50/30 dark:from-primary-900/10 dark:to-gold-900/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <GlassmorphicCard key={index} className="p-6 text-center group">
                <div className="mb-4">
                  <value.icon className="h-12 w-12 text-primary-500 mx-auto group-hover:text-gold-500 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </GlassmorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Milestones that shaped our story
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-0.5 h-full w-0.5 bg-gradient-to-b from-primary-500 to-gold-500"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <GlassmorphicCard className="p-6">
                      <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </GlassmorphicCard>
                  </div>
                  <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-gold-500 rounded-full border-4 border-white dark:border-gray-900 relative z-10"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Passionate professionals dedicated to your beauty journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Founder & Master Stylist',
                image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
              },
              {
                name: 'Emma Williams',
                role: 'Senior Aesthetician',
                image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
              },
              {
                name: 'Olivia Davis',
                role: 'Lead Makeup Artist',
                image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
              },
            ].map((member, index) => (
              <GlassmorphicCard key={index} className="overflow-hidden group">
                <div className="relative h-80">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-white/80">{member.role}</p>
                  </div>
                </div>
              </GlassmorphicCard>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/stylists"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Meet All Our Stylists
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;