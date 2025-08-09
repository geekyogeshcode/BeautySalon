import React, { useState } from 'react';
import { Star, Calendar, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlassmorphicCard from '../components/GlassmorphicCard';

const StylistsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const specialties = [
    { id: 'all', name: 'All Specialists' },
    { id: 'hair', name: 'Hair Styling' },
    { id: 'color', name: 'Hair Color' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'skincare', name: 'Skincare' },
    { id: 'nails', name: 'Nail Care' },
  ];

  const stylists = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Master Stylist & Founder',
      specialties: ['hair', 'color'],
      experience: '15+ years',
      rating: 4.9,
      reviews: 248,
      bio: 'Sarah founded Serenity with a vision to create a tranquil space for beauty. Specializing in innovative color techniques and precision cuts.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      certifications: ['Goldwell Master Colorist', 'Vidal Sassoon Advanced'],
      availability: 'Mon-Fri',
    },
    {
      id: 2,
      name: 'Emma Williams',
      title: 'Senior Aesthetician',
      specialties: ['skincare'],
      experience: '12+ years',
      rating: 4.8,
      reviews: 186,
      bio: 'Emma is our skincare expert, known for her gentle touch and extensive knowledge of advanced facial treatments and skin analysis.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      certifications: ['CIDESCO Diploma', 'Dermalogica Expert'],
      availability: 'Tue-Sat',
    },
    {
      id: 3,
      name: 'Olivia Davis',
      title: 'Lead Makeup Artist',
      specialties: ['makeup'],
      experience: '10+ years',
      rating: 5.0,
      reviews: 152,
      bio: 'Olivia specializes in bridal and special occasion makeup, creating flawless looks that photograph beautifully and last all day.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      certifications: ['MAC Pro Certified', 'Bobbi Brown Academy'],
      availability: 'Wed-Sun',
    },
    {
      id: 4,
      name: 'Sophia Miller',
      title: 'Nail Technician',
      specialties: ['nails'],
      experience: '8+ years',
      rating: 4.7,
      reviews: 124,
      bio: 'Sophia is our nail art specialist, creating stunning designs from classic manicures to intricate artistic patterns.',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
      certifications: ['CND Master', 'OPI Certified'],
      availability: 'Mon-Sat',
    },
    {
      id: 5,
      name: 'Isabella Garcia',
      title: 'Color Specialist',
      specialties: ['color', 'hair'],
      experience: '11+ years',
      rating: 4.9,
      reviews: 198,
      bio: 'Isabella is renowned for her balayage and ombre techniques, creating natural-looking color transformations.',
      image: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
      certifications: ['Redken Color Certified', 'Balayage Specialist'],
      availability: 'Tue-Sat',
    },
    {
      id: 6,
      name: 'Mia Anderson',
      title: 'Junior Stylist',
      specialties: ['hair'],
      experience: '5+ years',
      rating: 4.6,
      reviews: 89,
      bio: 'Mia brings fresh perspectives to classic styles, specializing in modern cuts and everyday styling for busy lifestyles.',
      image: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg',
      certifications: ['Aveda Institute Graduate', 'Precision Cutting'],
      availability: 'Mon-Fri',
    },
  ];

  const filteredStylists = stylists.filter(stylist => {
    const matchesSearch = stylist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stylist.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            stylist.specialties.includes(selectedSpecialty);
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 dark:text-white mb-6">
            Meet Our Team
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Our talented professionals are passionate about beauty and dedicated to providing you 
            with exceptional service and stunning results.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search stylists..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="pl-12 pr-8 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white appearance-none cursor-pointer"
            >
              {specialties.map((specialty) => (
                <option key={specialty.id} value={specialty.id}>
                  {specialty.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stylists Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredStylists.map((stylist) => (
            <GlassmorphicCard key={stylist.id} className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={stylist.image}
                    alt={stylist.name}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-1">
                        {stylist.name}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {stylist.title}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>{stylist.experience}</span>
                        <span>•</span>
                        <span>{stylist.availability}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center justify-end mb-1">
                        <Star className="h-4 w-4 text-gold-500 fill-current mr-1" />
                        <span className="font-semibold text-gray-800 dark:text-white">
                          {stylist.rating}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {stylist.reviews} reviews
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {stylist.bio}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-2">
                      Certifications
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {stylist.certifications.map((cert, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 text-xs rounded-full"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {stylist.specialties.map((specialty) => {
                        const specialtyName = specialties.find(s => s.id === specialty)?.name || specialty;
                        return (
                          <span
                            key={specialty}
                            className="px-3 py-1 bg-gold-100 dark:bg-gold-900/20 text-gold-700 dark:text-gold-400 text-xs rounded-full"
                          >
                            {specialtyName}
                          </span>
                        );
                      })}
                    </div>
                    <Link
                      to={`/book?stylist=${stylist.id}`}
                      className="px-6 py-2 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </GlassmorphicCard>
          ))}
        </div>

        {/* No Results */}
        {filteredStylists.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              No stylists found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20">
          <GlassmorphicCard className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Not Sure Which Stylist to Choose?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Our team will match you with the perfect stylist based on your needs and preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Get Consultation
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center px-8 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105 transition-all duration-300"
              >
                Book Appointment
              </Link>
            </div>
          </GlassmorphicCard>
        </div>
      </div>
    </div>
  );
};

export default StylistsPage;