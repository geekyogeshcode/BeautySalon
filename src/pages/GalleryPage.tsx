import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'hair', name: 'Hair' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'nails', name: 'Nails' },
    { id: 'before-after', name: 'Before & After' },
  ];

  const galleryImages = [
    {
      id: 1,
      category: 'hair',
      title: 'Balayage Transformation',
      description: 'Natural highlights with dimensional color',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg',
      type: 'after',
    },
    {
      id: 2,
      category: 'makeup',
      title: 'Bridal Glam',
      description: 'Romantic bridal makeup with soft glam finish',
      image: 'https://images.pexels.com/photos/1115680/pexels-photo-1115680.jpeg',
      type: 'after',
    },
    {
      id: 3,
      category: 'nails',
      title: 'Artistic Nail Design',
      description: 'Hand-painted floral nail art with gel polish',
      image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg',
      type: 'after',
    },
    {
      id: 4,
      category: 'hair',
      title: 'Modern Bob Cut',
      description: 'Sleek and sophisticated bob with perfect layers',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg',
      type: 'after',
    },
    {
      id: 5,
      category: 'makeup',
      title: 'Evening Glamour',
      description: 'Bold and dramatic evening makeup look',
      image: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg',
      type: 'after',
    },
    {
      id: 6,
      category: 'before-after',
      title: 'Complete Makeover',
      description: 'Hair color and cut transformation',
      image: 'https://images.pexels.com/photos/3992876/pexels-photo-3992876.jpeg',
      type: 'before-after',
    },
    {
      id: 7,
      category: 'hair',
      title: 'Curly Hair Styling',
      description: 'Enhanced natural curls with volumizing treatment',
      image: 'https://images.pexels.com/photos/3992856/pexels-photo-3992856.jpeg',
      type: 'after',
    },
    {
      id: 8,
      category: 'makeup',
      title: 'Natural Glow',
      description: 'Fresh and radiant everyday makeup',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg',
      type: 'after',
    },
    {
      id: 9,
      category: 'nails',
      title: 'French Manicure',
      description: 'Classic French tips with modern twist',
      image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg',
      type: 'after',
    },
    {
      id: 10,
      category: 'before-after',
      title: 'Color Correction',
      description: 'Professional color correction and styling',
      image: 'https://images.pexels.com/photos/3992873/pexels-photo-3992873.jpeg',
      type: 'before-after',
    },
    {
      id: 11,
      category: 'hair',
      title: 'Wedding Updo',
      description: 'Elegant bridal hairstyle with intricate braiding',
      image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg',
      type: 'after',
    },
    {
      id: 12,
      category: 'makeup',
      title: 'Smokey Eyes',
      description: 'Classic smokey eye with perfect blending',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      type: 'after',
    },
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === selectedCategory);

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredImages[newIndex].id);
  };

  const selectedImageData = selectedImage 
    ? galleryImages.find(img => img.id === selectedImage)
    : null;

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 dark:text-white mb-6">
            Our Gallery
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Discover our portfolio of stunning transformations and artistic creations. 
            Each image tells a story of beauty, skill, and client satisfaction.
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <GlassmorphicCard
              key={image.id}
              className="overflow-hidden group cursor-pointer"
              onClick={() => openLightbox(image.id)}
            >
              <div className="relative aspect-square">
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                  <p className="text-sm text-white/80">{image.description}</p>
                </div>
                {image.type === 'before-after' && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-gold-500 text-white text-xs font-medium rounded-full">
                      Before & After
                    </span>
                  </div>
                )}
              </div>
            </GlassmorphicCard>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && selectedImageData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="relative max-w-4xl max-h-[90vh] mx-4">
              <img
                src={selectedImageData.image}
                alt={selectedImageData.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateLightbox('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              <button
                onClick={() => navigateLightbox('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <GlassmorphicCard className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {selectedImageData.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedImageData.description}
                  </p>
                </GlassmorphicCard>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20">
          <GlassmorphicCard className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 dark:text-white mb-4">
              Ready for Your Transformation?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Let our expert team create your next stunning look. Book your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/book"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Book Appointment
              </a>
              <a
                href="/services"
                className="inline-flex items-center px-8 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105 transition-all duration-300"
              >
                View Services
              </a>
            </div>
          </GlassmorphicCard>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;