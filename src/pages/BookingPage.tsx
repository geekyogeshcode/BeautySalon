import React, { useState } from 'react';
import { Calendar, Clock, User, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import GlassmorphicCard from '../components/GlassmorphicCard';

const BookingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    stylist: '',
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const services = [
    { id: 'haircut', name: 'Signature Haircut & Styling', price: 85, duration: '90 min' },
    { id: 'facial', name: 'Luxury Deep Facial', price: 120, duration: '75 min' },
    { id: 'makeup', name: 'Bridal Makeup Package', price: 250, duration: '3 hours' },
    { id: 'nails', name: 'Gel Manicure & Nail Art', price: 65, duration: '60 min' },
    { id: 'color', name: 'Balayage Hair Color', price: 150, duration: '3 hours' },
    { id: 'massage', name: 'Full Body Massage', price: 110, duration: '60 min' },
  ];

  const stylists = [
    {
      id: 'sarah',
      name: 'Sarah Johnson',
      specialty: 'Hair & Color Specialist',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    },
    {
      id: 'emma',
      name: 'Emma Williams',
      specialty: 'Facial & Skincare Expert',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    },
    {
      id: 'olivia',
      name: 'Olivia Davis',
      specialty: 'Makeup Artist',
      rating: 5.0,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    },
    {
      id: 'sophia',
      name: 'Sophia Miller',
      specialty: 'Nail Technician',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
    },
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const steps = [
    { number: 1, title: 'Select Service', icon: Calendar },
    { number: 2, title: 'Choose Stylist', icon: User },
    { number: 3, title: 'Pick Date & Time', icon: Clock },
    { number: 4, title: 'Your Information', icon: Check },
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

// replaced old DOM-querying submit — CHANGED HERE
const handleSubmit = () => {
  // use the controlled state instead of querying the DOM
  const fullName = `${bookingData.firstName} ${bookingData.lastName}`.trim() || 'N/A';
  const serviceName =
    services.find((s) => s.id === bookingData.service)?.name ||
    bookingData.service ||
    'N/A';
  const stylistName =
    stylists.find((s) => s.id === bookingData.stylist)?.name ||
    bookingData.stylist ||
    'N/A';

  const message = `*New Appointment Request*
Name: ${fullName}
Email: ${bookingData.email || 'N/A'}
Phone: ${bookingData.phone || 'N/A'}
Service: ${serviceName}
Stylist: ${stylistName}
Date: ${bookingData.date || 'N/A'}
Time: ${bookingData.time || 'N/A'}`;

  const phoneNumber = '917218730498'; // put your WhatsApp number here (country code, no +)
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // open WhatsApp in a new tab (user needs to press Send in WhatsApp)
  window.open(url, '_blank');
};




  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Select Your Service
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <GlassmorphicCard
                  key={service.id}
                  className={`p-6 cursor-pointer transition-all duration-300 ${
                    bookingData.service === service.id
                      ? 'ring-2 ring-primary-500 bg-primary-50/20 dark:bg-primary-900/20'
                      : ''
                  }`}
                  onClick={() => setBookingData({ ...bookingData, service: service.id })}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800 dark:text-white">
                      {service.name}
                    </h4>
                    <span className="text-primary-600 dark:text-primary-400 font-bold">
                      ${service.price}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Duration: {service.duration}
                  </p>
                </GlassmorphicCard>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Choose Your Stylist
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stylists.map((stylist) => (
                <GlassmorphicCard
                  key={stylist.id}
                  className={`p-6 cursor-pointer transition-all duration-300 ${
                    bookingData.stylist === stylist.id
                      ? 'ring-2 ring-primary-500 bg-primary-50/20 dark:bg-primary-900/20'
                      : ''
                  }`}
                  onClick={() => setBookingData({ ...bookingData, stylist: stylist.id })}
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={stylist.image}
                      alt={stylist.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white">
                        {stylist.name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {stylist.specialty}
                      </p>
                      <div className="flex items-center mt-1">
                        <span className="text-gold-500 text-sm">★</span>
                        <span className="text-gray-600 dark:text-gray-400 text-sm ml-1">
                          {stylist.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                </GlassmorphicCard>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Select Date & Time
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Choose Date
                </label>
                <input
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Available Times
                </label>
                <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setBookingData({ ...bookingData, time })}
                      className={`p-3 text-sm rounded-lg transition-all duration-300 ${
                        bookingData.time === time
                          ? 'bg-primary-500 text-white'
                          : 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Your Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={bookingData.firstName}
                  onChange={(e) => setBookingData({ ...bookingData, firstName: e.target.value })}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  value={bookingData.lastName}
                  onChange={(e) => setBookingData({ ...bookingData, lastName: e.target.value })}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                  placeholder="Enter your last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                  className="w-full p-4 bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            {/* Booking Summary */}
            <GlassmorphicCard className="p-6 mt-8">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Booking Summary
              </h4>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p><span className="font-medium">Service:</span> {services.find(s => s.id === bookingData.service)?.name}</p>
                <p><span className="font-medium">Stylist:</span> {stylists.find(s => s.id === bookingData.stylist)?.name}</p>
                <p><span className="font-medium">Date:</span> {bookingData.date}</p>
                <p><span className="font-medium">Time:</span> {bookingData.time}</p>
                <p><span className="font-medium">Price:</span> ${services.find(s => s.id === bookingData.service)?.price}</p>
              </div>
            </GlassmorphicCard>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 dark:text-white mb-4">
            Book Your Appointment
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Schedule your perfect beauty experience in just a few steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                  currentStep >= step.number
                    ? 'bg-gradient-to-r from-primary-500 to-gold-500 text-white'
                    : 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 text-gray-400'
                } transition-all duration-300`}>
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="ml-3 hidden sm:block">
                  <div className={`text-sm font-medium ${
                    currentStep >= step.number
                      ? 'text-gray-800 dark:text-white'
                      : 'text-gray-400'
                  }`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    currentStep > step.number
                      ? 'bg-gradient-to-r from-primary-500 to-gold-500'
                      : 'bg-gray-200 dark:bg-gray-700'
                  } transition-all duration-300`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <GlassmorphicCard className="p-8 mb-8">
          {renderStepContent()}
        </GlassmorphicCard>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              currentStep === 1
                ? 'opacity-50 cursor-not-allowed bg-gray-200 dark:bg-gray-700 text-gray-400'
                : 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-gray-800/30 hover:scale-105'
            }`}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </button>

          {currentStep === 4 ? (
            <button
              onClick={handleSubmit}
              className="flex items-center px-8 py-3 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Check className="h-4 w-4 mr-2" />
              Confirm Booking
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;