import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import GlassmorphicCard from './GlassmorphicCard';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! Welcome to Serenity Beauty Salon. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputMessage,
        sender: 'user',
        timestamp: new Date(),
      };
      
      setMessages([...messages, newMessage]);
      setInputMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          text: "Thank you for your message! One of our team members will get back to you shortly. In the meantime, feel free to browse our services or book an appointment.",
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-96 animate-scale-in">
          <GlassmorphicCard className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-white/20 dark:border-gray-700/20">
              <h3 className="font-semibold text-gray-800 dark:text-white">
                Chat Support
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We're here to help!
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-primary-500 to-gold-500 text-white'
                        : 'bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm text-gray-800 dark:text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/20 dark:border-gray-700/20">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-500 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-gradient-to-r from-primary-500 to-gold-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlassmorphicCard>
        </div>
      )}
    </>
  );
};

export default ChatWidget;