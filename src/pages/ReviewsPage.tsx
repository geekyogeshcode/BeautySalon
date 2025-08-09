import React, { useState } from 'react';
import { Star, User, Calendar } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const ReviewsPage: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      date: '2024-01-15',
      service: 'Bridal Makeup Package',
      text: 'Absolutely perfect! The team made my wedding day magical. Every detail was flawless and I felt like a princess. The makeup lasted all day and looked stunning in photos.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    },
    {
      id: 2,
      name: 'Emily Chen',
      rating: 5,
      date: '2024-01-12',
      service: 'Luxury Deep Facial',
      text: 'Best facial experience ever! My skin has never looked better. The atmosphere is so relaxing and the staff is incredibly professional and knowledgeable.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      rating: 5,
      date: '2024-01-10',
      service: 'Balayage Hair Color',
      text: 'Amazing transformation! The colorist understood exactly what I wanted. The salon has such a peaceful vibe and the results exceeded my expectations.',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    },
    {
      id: 4,
      name: 'Jessica Taylor',
      rating: 4,
      date: '2024-01-08',
      service: 'Gel Manicure & Nail Art',
      text: 'Beautiful nail art and great attention to detail. The polish has lasted two weeks without chipping. Very impressed with the quality and creativity.',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
    },
    {
      id: 5,
      name: 'Amanda Wilson',
      rating: 5,
      date: '2024-01-05',
      service: 'Full Body Massage',
      text: 'So relaxing and therapeutic! The massage therapist was skilled and the ambiance was perfect. I left feeling completely rejuvenated.',
      avatar: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg',
    },
    {
      id: 6,
      name: 'Lisa Brown',
      rating: 5,
      date: '2024-01-03',
      service: 'Signature Haircut & Styling',
      text: 'Love my new haircut! The stylist listened to what I wanted and gave me the perfect cut for my face shape. Will definitely be coming back!',
      avatar: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg',
    },
  ];

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  const ratingCounts = [5, 4, 3, 2, 1].map(stars => 
    reviews.filter(review => review.rating === stars).length
  );

  const handleStarClick = (star: number) => {
    setRating(star);
  };

  const handleStarHover = (star: number) => {
    setHoverRating(star);
  };

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 dark:text-white mb-6">
            Client Reviews
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Real experiences from our valued clients who trust us with their beauty journey.
          </p>
        </div>

        {/* Review Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <GlassmorphicCard className="p-8 text-center">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex justify-center items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.floor(averageRating)
                      ? 'text-gold-500 fill-current'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Based on {totalReviews} reviews
            </div>
          </GlassmorphicCard>

          <GlassmorphicCard className="p-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Rating Breakdown
            </h3>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((stars, index) => (
                <div key={stars} className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-6">
                    {stars}★
                  </span>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-gold-500 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${totalReviews > 0 ? (ratingCounts[index] / totalReviews) * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                    {ratingCounts[index]}
                  </span>
                </div>
              ))}
            </div>
          </GlassmorphicCard>

          <GlassmorphicCard className="p-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Leave a Review
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Share your experience with us
            </p>
            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Write Review
            </button>
          </GlassmorphicCard>
        </div>

        {/* Review Form */}
        {showForm && (
          <GlassmorphicCard className="p-8 mb-16">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Write Your Review
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Service Received
                </label>
                <select className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white">
                  <option value="">Select a service</option>
                  <option value="haircut">Haircut & Styling</option>
                  <option value="facial">Facial Treatment</option>
                  <option value="makeup">Makeup</option>
                  <option value="nails">Nail Services</option>
                  <option value="massage">Massage</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rating
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleStarClick(star)}
                    onMouseEnter={() => handleStarHover(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-all duration-200 hover:scale-110"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        star <= (hoverRating || rating)
                          ? 'text-gold-500 fill-current'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Review
              </label>
              <textarea
                rows={4}
                className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                placeholder="Share your experience with us..."
              ></textarea>
            </div>

            <div className="mt-6 flex justify-end space-x-4">
              <button
                onClick={() => setShowForm(false)}
                className="px-6 py-3 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-medium text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300"
              >
                Cancel
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300">
                Submit Review
              </button>
            </div>
          </GlassmorphicCard>
        )}

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <GlassmorphicCard key={review.id} className="p-6">
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 dark:text-white">
                      {review.name}
                    </h4>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? 'text-gold-500 fill-current'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-3">
                    {review.service}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                "{review.text}"
              </p>
            </GlassmorphicCard>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105 transition-all duration-300">
            Load More Reviews
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;