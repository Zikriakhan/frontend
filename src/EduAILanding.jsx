import React, { useState, useEffect, useRef } from 'react';
import { User, MessageCircle, LogIn, UserPlus, BookOpen, TrendingUp, HeadphonesIcon, Brain, MessageSquare, BarChart3, Mic, Facebook, Twitter, Instagram, Linkedin, Menu, X, Star, ChevronRight, Play, Download, Clock, Target, Award, Zap, Shield, Users, Rocket, Send, Bot, XCircle, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EduAILanding() {
  const [email, setEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeYear, setActiveYear] = useState('2024');
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Sample AI responses for different subjects
  const aiResponses = {
    math: [
      "To solve quadratic equations, use the formula: x = [-b ± √(b² - 4ac)] / 2a",
      "Remember that the discriminant (b² - 4ac) tells you about the nature of roots",
      "For linear equations, isolate the variable by performing inverse operations"
    ],
    physics: [
      "Newton's First Law: An object at rest stays at rest unless acted upon by an external force",
      "The formula for force is F = ma (mass times acceleration)",
      "Energy cannot be created or destroyed, only transformed (Law of Conservation of Energy)"
    ],
    chemistry: [
      "The periodic table is organized by atomic number and electron configuration",
      "Chemical bonds form when atoms share or transfer electrons",
      "Acids have pH less than 7, bases have pH greater than 7"
    ],
    biology: [
      "Cells are the basic unit of life - plant cells have cell walls, animal cells don't",
      "DNA contains genetic information and is organized into chromosomes",
      "Photosynthesis converts light energy into chemical energy in plants"
    ],
    general: [
      "I'd be happy to help you with that! Could you provide more details about your question?",
      "That's an interesting question! Let me explain this concept step by step...",
      "Great question! Here's what you need to know about this topic...",
      "I understand you're looking for help. Let me break this down for you..."
    ]
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('math') || message.includes('algebra') || message.includes('calculus')) {
      return aiResponses.math[Math.floor(Math.random() * aiResponses.math.length)];
    } else if (message.includes('physics') || message.includes('force') || message.includes('energy')) {
      return aiResponses.physics[Math.floor(Math.random() * aiResponses.physics.length)];
    } else if (message.includes('chemistry') || message.includes('chemical') || message.includes('element')) {
      return aiResponses.chemistry[Math.floor(Math.random() * aiResponses.chemistry.length)];
    } else if (message.includes('biology') || message.includes('cell') || message.includes('dna')) {
      return aiResponses.biology[Math.floor(Math.random() * aiResponses.biology.length)];
    } else {
      return aiResponses.general[Math.floor(Math.random() * aiResponses.general.length)];
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: getAIResponse(inputMessage),
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const subjects = [
    { 
      name: 'Biology', 
      icon: '🧬', 
      color: 'bg-blue-50', 
      progress: 78, 
      level: 'Intermediate',
      topics: ['Cell Biology', 'Genetics', 'Ecology'],
      gradient: 'from-blue-400 to-blue-600'
    },
    { 
      name: 'Mathematics', 
      icon: '📐', 
      color: 'bg-red-50', 
      progress: 92, 
      level: 'Advanced',
      topics: ['Algebra', 'Geometry', 'Calculus'],
      gradient: 'from-red-400 to-red-600'
    },
    { 
      name: 'Physics', 
      icon: '⚛️', 
      color: 'bg-yellow-50', 
      progress: 85, 
      level: 'Intermediate',
      topics: ['Mechanics', 'Optics', 'Thermodynamics'],
      gradient: 'from-yellow-400 to-yellow-600'
    }
  ];

  const recentActivity = [
    { subject: 'Mathematics', topic: 'Quadratic Equations', progress: 85, color: 'bg-gradient-to-r from-blue-500 to-blue-600', time: '2 hours ago' },
    { subject: 'Physics', topic: 'Newton\'s Laws', progress: 72, color: 'bg-gradient-to-r from-green-500 to-green-600', time: '5 hours ago' },
    { subject: 'Chemistry', topic: 'Chemical Bonds', progress: 60, color: 'bg-gradient-to-r from-purple-500 to-purple-600', time: '1 day ago' },
    { subject: 'Biology', topic: 'Cell Structure', progress: 48, color: 'bg-gradient-to-r from-red-500 to-red-600', time: '2 days ago' }
  ];

  const weeklyPerformance = [
    { subject: 'Mathematics', progress: 95, color: 'bg-gradient-to-r from-blue-500 to-blue-600', trend: 'up' },
    { subject: 'Physics', progress: 78, color: 'bg-gradient-to-r from-green-500 to-green-600', trend: 'up' },
    { subject: 'Biology', progress: 83, color: 'bg-gradient-to-r from-red-500 to-red-600', trend: 'down' }
  ];

  const features = [
    {
      icon: <Brain className="w-10 h-10 text-blue-600" />,
      title: 'Homework Helper',
      description: 'Scan a photo or text (math or science question) and get step-by-step solutions, not just answers.',
      color: 'bg-blue-50 hover:bg-blue-100',
      gradient: 'from-blue-500 to-blue-600',
      delay: '0'
    },
    {
      icon: <MessageSquare className="w-10 h-10 text-red-600" />,
      title: 'Language Learning Support',
      description: 'AI corrects English grammar, spelling, and pronunciation to improve communication skills.',
      color: 'bg-red-50 hover:bg-red-100',
      gradient: 'from-red-500 to-red-600',
      delay: '100'
    },
    {
      icon: <BarChart3 className="w-10 h-10 text-green-600" />,
      title: 'Progress Tracking',
      description: 'Detailed reports for students, parents, and teachers showing learning speed and performance.',
      color: 'bg-green-50 hover:bg-green-100',
      gradient: 'from-green-500 to-green-600',
      delay: '200'
    },
    {
      icon: <Mic className="w-10 h-10 text-teal-600" />,
      title: 'Voice-Based Learning',
      description: 'Ask questions and listen through text or voice, making learning more natural and intuitive.',
      color: 'bg-teal-50 hover:bg-teal-100',
      gradient: 'from-teal-500 to-teal-600',
      delay: '300'
    }
  ];

  const stats = [
    { icon: <Users className="w-6 h-6" />, value: '50K+', label: 'Active Students', color: 'text-blue-600' },
    { icon: <Award className="w-6 h-6" />, value: '95%', label: 'Success Rate', color: 'text-green-600' },
    { icon: <Clock className="w-6 h-6" />, value: '24/7', label: 'AI Support', color: 'text-purple-600' },
    { icon: <Target className="w-6 h-6" />, value: '10+', label: 'Subjects', color: 'text-orange-600' }
  ];

  const years = ['2024', '2023', '2022', '2021', '2020'];

  const handleSubscribe = (e) => {
    e.preventDefault();
    const button = e.target.querySelector('button[type="submit"]');
    button.innerHTML = '✓ Subscribed!';
    button.classList.add('bg-green-600');
    setTimeout(() => {
      button.innerHTML = 'Subscribe';
      button.classList.remove('bg-green-600');
    }, 2000);
    setEmail('');
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* AI Chat Bot Floating Button */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transform transition-all duration-300 z-50 group"
      >
        <MessageCircle className="w-8 h-8 group-hover:animate-bounce" />
        <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
          AI
        </span>
      </button>

      {/* AI Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">EduAI Assistant</h3>
                  <p className="text-blue-100 text-sm">Online - Ready to help</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={clearChat}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  title="Clear chat"
                >
                  <XCircle className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="font-semibold">Hello! I'm your EduAI Assistant</p>
                  <p className="text-sm mt-2">Ask me anything about Math, Physics, Chemistry, or Biology!</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-4 ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none'
                          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === 'ai' && (
                          <Bot className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                        )}
                        <div>
                          <p className="text-sm">{message.text}</p>
                          <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-4 max-w-[80%]">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-5 h-5 text-purple-600" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything about your subjects..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none disabled:hover:shadow-none"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-gray-500 text-center mt-2">
                Ask about Math, Physics, Chemistry, Biology, or any study-related topic
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Enhanced Navigation */}
      <nav className={`bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EduAI Pro
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['features', 'dashboard', 'subjects', 'papers'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium capitalize"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Link 
                to="/Login" 
                className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
              >
                <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Login</span>
              </Link>

              <Link 
                to="/Signup" 
                className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </Link>
              <Link 
                to="/adminlogin" 
                className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <Lock  className="w-4 h-4" />
                <span>Admin</span>
              </Link>
              
            </div>

            <button 
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t animate-slideDown">
            <div className="px-4 py-3 space-y-1">
              {['features', 'dashboard', 'subjects', 'papers'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    scrollToSection(item);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium capitalize"
                >
                  {item}
                </button>
              ))}
              <div className="border-t pt-3 mt-3">
                <Link 
                  to="/Login" 
                  className="block py-3 px-4 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link 
                  to="/Signup" 
                  className="block py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium text-center mt-2"
                >
                  Sign Up Free
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Rest of your existing components remain exactly the same */}
      {/* Enhanced Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl transform hover:scale-110 transition-transform duration-500">
            <Brain className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-gradient">
              AI-Powered Learning
            </span>
            <br />
            <span className="text-3xl md:text-4xl bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              for  General Courses
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
           Experience personalized study plans, a 24/7 AI tutor, intelligent exam preparation, and complete progress tracking. Enhance your learning across a wide range of general courses with the support of cutting-edge artificial intelligence.
          </p>

          {/* Stats Bar */}
          <div className="flex justify-center items-center space-x-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className={`${stat.color} mb-2 flex justify-center`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/Signup" 
              className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <Rocket className="w-5 h-5 group-hover:animate-bounce" />
              <span>Start Learning Now</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group bg-white text-gray-700 px-10 py-4 rounded-xl font-semibold border-2 border-gray-300 hover:border-blue-600 hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced AI Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">AI-Powered Features</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Smart Learning Tools
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cutting-edge artificial intelligence tools designed specifically for 9th and 10th grade students
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`${feature.color} p-8 rounded-2xl border-2 border-transparent hover:border-blue-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl group`}
              style={{ animationDelay: `${feature.delay}ms` }}
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-6 flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform duration-300">
                Learn more
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced Learning Dashboard */}
      <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl mx-4">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <BarChart3 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Learning Dashboard</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track your progress, view performance analytics, and stay on top of your studies
          </p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: '📚', value: '4', label: 'Subjects', color: 'bg-gradient-to-br from-blue-500 to-blue-600' },
            { icon: '⏱', value: '24.5', label: 'Study Hours', color: 'bg-gradient-to-br from-green-500 to-green-600' },
            { icon: '🎯', value: '12/15', label: 'Goals Completed', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
            { icon: '📝', value: '8', label: 'Practice Tests', color: 'bg-gradient-to-br from-orange-500 to-orange-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 group">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <span className="text-xl">{stat.icon}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Enhanced Activity and Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="font-bold text-2xl text-gray-900 mb-6 flex items-center">
              <span className="text-blue-600 mr-3">📊</span>
              Recent Learning Activity
            </h3>
            <div className="space-y-6">
              {recentActivity.map((activity, index) => (
                <div key={index} className="group transform hover:scale-105 transition-transform duration-300">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <div className="font-semibold text-gray-900">{activity.subject}</div>
                      <div className="text-sm text-gray-500 flex items-center">
                        {activity.topic}
                        <span className="mx-2">•</span>
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.time}
                      </div>
                    </div>
                    <span className="text-lg font-bold text-gray-700">{activity.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`${activity.color} h-3 rounded-full transition-all duration-1000 ease-out`} 
                      style={{ width: `${activity.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Performance */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="font-bold text-2xl text-gray-900 mb-6 flex items-center">
              <span className="text-purple-600 mr-3">📈</span>
              Weekly Performance
            </h3>
            <div className="space-y-6">
              {weeklyPerformance.map((subject, index) => (
                <div key={index} className="group transform hover:scale-105 transition-transform duration-300">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="font-semibold text-gray-900">{subject.subject}</div>
                      {subject.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-red-500 transform rotate-180" />
                      )}
                    </div>
                    <span className="text-lg font-bold text-gray-700">{subject.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`${subject.color} h-3 rounded-full transition-all duration-1000 ease-out`} 
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Subjects Section */}
      <section id="subjects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Subjects</h2>
          <p className="text-xl text-gray-600">Comprehensive curriculum designed for academic excellence</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subjects.map((subject, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-500 group"
            >
              <div className={`h-2 bg-gradient-to-r ${subject.gradient}`}></div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
                      {subject.icon}
                    </span>
                    <div>
                      <h3 className="font-bold text-2xl text-gray-900">{subject.name}</h3>
                      <span className="text-sm text-gray-600">{subject.level}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">{subject.progress}%</div>
                    <div className="text-sm text-gray-600">Mastered</div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{subject.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full bg-gradient-to-r ${subject.gradient} transition-all duration-1000 ease-out`}
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Topics Covered</h4>
                  <div className="flex flex-wrap gap-2">
                    {subject.topics.map((topic, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Start Learning</span>
                  </button>
                  <button className="flex-1 bg-white text-gray-700 py-3 px-4 rounded-xl font-semibold border-2 border-gray-300 hover:border-blue-600 hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Materials</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced Past Papers Section */}
      <section id="papers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">5 Years Past Papers </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete collection of board exam papers from 2020-2024 for thorough exam preparation
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-center text-2xl font-bold text-gray-900 mb-8">Available Years</h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {years.map((year) => (
              <button 
                key={year}
                onClick={() => setActiveYear(year)}
                className={`w-20 h-20 rounded-2xl font-bold transition-all duration-300 transform hover:scale-110 ${
                  activeYear === year 
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-2xl' 
                    : 'bg-white text-gray-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Year Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-500">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Past Papers - {activeYear}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Mathematics', 'Physics', 'Chemistry', 'Biology'].map((subject, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{subject}</h4>
                <p className="text-sm text-gray-600 mb-4">Board Exam Papers</p>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">EduAI Pro</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                AI-powered educational platform designed specifically for 9th and 10th grade students with personalized learning plans.
              </p>
            </div>

            {[
              {
                title: 'Features',
                links: ['Personalized Study Plans', 'AI Question Solver', 'Performance Tracker', 'Homework Helper', 'Voice Coaching']
              },
              {
                title: 'Subjects',
                links: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Past Papers']
              },
              {
                title: 'Contact Us',
                links: ['📧 support@eduai.com', '📞 +1 (555) 123-4567', '📍 123 Education St, Learning City']
              }
            ].map((column, index) => (
              <div key={index}>
                <h3 className="font-bold text-lg mb-6">{column.title}</h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription */}
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-8 mb-12">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Stay Updated with EduAI</h3>
              <p className="text-gray-300 mb-6">
                Get the latest features, study tips, and educational resources delivered to your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0 text-center md:text-left">
              © 2025 EduAI Pro. All rights reserved. Empowering students with AI-driven education.
            </p>
            <div className="flex space-x-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors duration-200 transform hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="flex justify-center gap-6 text-sm text-gray-400">
              {['Privacy Policy', 'Terms of Service', 'Help Center'].map((item, index) => (
                <a key={index} href="#" className="hover:text-white transition-colors duration-200">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}