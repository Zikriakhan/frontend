// src/components/ProfessionalWebsite.jsx
import React, { useState, useEffect, useRef } from 'react';

const ProfessionalWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const videoRef = useRef(null);
  const sliderRef = useRef(null);

  // Clients and Partners data
  const clientsPartners = [
    { id: 1, name: 'UNICEF', logo: '/images/unicef-logo.png' },
    { id: 2, name: 'World Bank', logo: '/images/worldbank-logo.png' },
    { id: 3, name: 'UNDP', logo: '/images/undp-logo.png' },
    { id: 4, name: 'WHO', logo: '/images/who-logo.png' },
    { id: 5, name: 'USAID', logo: '/images/usaid-logo.png' },
    { id: 6, name: 'DFID', logo: '/images/dfid-logo.png' },
    { id: 7, name: 'EU', logo: '/images/eu-logo.png' },
    { id: 8, name: 'World Vision', logo: '/images/worldvision-logo.png' },
  ];

  // Services data
  const services = [
    {
      id: 1,
      title: "Monitoring and Evaluation",
      description: "Comprehensive M&E solutions across health, livelihood and education sectors with real-time data analytics.",
      icon: "📊",
      image: "/images/service-monitoring.jpg",
      link: "/services/monitoring-evaluation"
    },
    {
      id: 2,
      title: "Human Resource Management",
      description: "End-to-end HR solutions for corporate and international development sector with talent management.",
      icon: "👥",
      image: "/images/service-hr.jpg",
      link: "/services/human-resource"
    },
    {
      id: 3,
      title: "Project Management",
      description: "Strategic project management with operational planning and programme execution guidance.",
      icon: "📋",
      image: "/images/service-project.jpg",
      link: "/services/project-management"
    },
    {
      id: 4,
      title: "Capacity Building",
      description: "Transformative learning solutions strengthening institutions through comprehensive training programs.",
      icon: "🎯",
      image: "/images/service-capacity.jpg",
      link: "/services/capacity-building"
    }
  ];

  // Projects data
  const projects = [
    {
      id: 1,
      title: "Education Development",
      image: "/images/project-education.jpg",
      category: "education",
      description: "Improving access to quality education in rural communities"
    },
    {
      id: 2,
      title: "Healthcare Initiative",
      image: "/images/project-health.jpg",
      category: "health",
      description: "Enhancing healthcare services in underserved areas"
    },
    {
      id: 3,
      title: "Economic Empowerment",
      image: "/images/project-economic.jpg",
      category: "economic",
      description: "Creating sustainable livelihood opportunities"
    },
    {
      id: 4,
      title: "HR Transformation",
      image: "/images/project-hr.jpg",
      category: "hr",
      description: "Modernizing human resource systems for NGOs"
    }
  ];

  // Gallery data
  const galleryItems = [
    {
      id: 1,
      image: "/images/gallery-1.jpg",
      title: "Community Training",
      description: "Capacity building workshop for local communities"
    },
    {
      id: 2,
      image: "/images/gallery-2.jpg",
      title: "Field Research",
      description: "On-ground research and data collection"
    },
    {
      id: 3,
      image: "/images/gallery-3.jpg",
      title: "Stakeholder Meeting",
      description: "Collaborative planning with partners"
    },
    {
      id: 4,
      image: "/images/gallery-4.jpg",
      title: "Project Launch",
      description: "Inauguration of new development initiatives"
    },
    {
      id: 5,
      image: "/images/gallery-5.jpg",
      title: "Training Session",
      description: "Professional development workshops"
    },
    {
      id: 6,
      image: "/images/gallery-6.jpg",
      title: "Impact Assessment",
      description: "Evaluating project outcomes and impact"
    }
  ];

  // Events data
  const events = [
    {
      id: 1,
      title: "Sustainable Development Conference 2024",
      date: "March 15, 2024",
      location: "Islamabad, Pakistan",
      image: "/images/event-1.jpg",
      description: "Annual conference on sustainable development practices and innovations"
    },
    {
      id: 2,
      title: "Capacity Building Workshop",
      date: "April 22, 2024",
      location: "Virtual Event",
      image: "/images/event-2.jpg",
      description: "Interactive workshop on modern project management techniques"
    },
    {
      id: 3,
      title: "Partnership Summit",
      date: "May 30, 2024",
      location: "Lahore, Pakistan",
      image: "/images/event-3.jpg",
      description: "Networking event with international development partners"
    }
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          // Add staggered animation for child elements
          const children = entry.target.querySelectorAll('.stagger-animate');
          children.forEach((child, index) => {
            child.style.animationDelay = `${index * 0.1}s`;
          });
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Slider pause on hover
  const handleSliderHover = () => {
    setIsSliderPaused(true);
  };

  const handleSliderLeave = () => {
    setIsSliderPaused(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8 mb-2 md:mb-0">
              <div className="flex items-center gap-2 hover:text-yellow-400 transition-colors duration-300">
                <span className="text-yellow-400">📍</span>
                <span>CTC House, G-8/2, Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-2 hover:text-yellow-400 transition-colors duration-300">
                <span className="text-yellow-400">✉️</span>
                <a href="mailto:info@chipconsulting.org">info@chipconsulting.org</a>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-yellow-400 transition-all duration-300 transform hover:scale-110">
                🐦
              </a>
              <a href="#" className="hover:text-yellow-400 transition-all duration-300 transform hover:scale-110">
                💼
              </a>
              <a href="#" className="hover:text-yellow-400 transition-all duration-300 transform hover:scale-110">
                📘
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-lg md:text-xl">
                CTC
              </div>
              <span className="ml-3 text-xl font-bold text-gray-800">CHIP Training & Consulting</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {['home', 'about', 'services', 'projects', 'gallery', 'events', 'clients', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`font-semibold transition-all duration-300 hover:text-blue-600 relative group ${
                    activeSection === item ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full ${
                    activeSection === item ? 'w-full' : ''
                  }`}></span>
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-gray-700 text-2xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl py-4 animate-slide-down">
              <div className="flex flex-col space-y-3 px-4">
                {['home', 'about', 'services', 'projects', 'gallery', 'events', 'clients', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`font-semibold text-left py-3 px-4 transition-all duration-300 rounded-lg ${
                      activeSection === item ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section with Background Video */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-800"></div>
          {/* Fallback background gradient if video doesn't load */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="/images/hero-poster.jpg"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-on-scroll stagger-animate">
            Expert Solutions,
            <br />
            <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              Lasting Impact
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto animate-on-scroll stagger-animate opacity-0 leading-relaxed">
            Transforming potential into sustainable development and social impact through specialized consulting services that drive meaningful change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-on-scroll stagger-animate opacity-0">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg">
              Explore Our Services
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Get In Touch
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Upcoming Events</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us in our upcoming events and conferences to learn about the latest in development sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div 
                key={event.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll stagger-animate"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    New Event
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-500 mb-3">
                    <span>📅</span>
                    <span className="text-sm">{event.date}</span>
                    <span className="mx-2">•</span>
                    <span>📍</span>
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-300">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What We Do</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive consulting services designed to drive sustainable development and create lasting impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className="bg-gradient-to-b from-white to-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll stagger-animate group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white p-3 rounded-lg text-2xl transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <a href={service.link} className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300 group/link">
                    Read More
                    <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <div className="relative">
                <img 
                  src="/images/about-us.jpg" 
                  alt="About CHIP Training & Consulting"
                  className="rounded-2xl shadow-2xl w-full transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-white p-6 rounded-2xl shadow-2xl">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="animate-on-scroll stagger-animate">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">About Us</h2>
              <div className="w-24 h-1 bg-yellow-500 mb-6"></div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At <strong className="text-blue-600">CHIP Training and Consulting (CTC)</strong>, we transform potential into impact. We are a specialized 
                development sector consulting firm dedicated to sustainable development and social impact.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We partner with international agencies, NGOs, and forward-thinking organizations to deliver 
                sustainable solutions that matter. Our expertise and dedication to excellence enable us to 
                deliver lasting results for our clients, ultimately contributing to a better future for all.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <div className="font-semibold text-gray-800">15+ Years</div>
                    <div className="text-sm text-gray-600">Experience</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span className="text-2xl">📊</span>
                  <div>
                    <div className="font-semibold text-gray-800">50+ Projects</div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <div className="font-semibold text-gray-800">20+ Countries</div>
                    <div className="text-sm text-gray-600">Worldwide</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-on-scroll stagger-animate">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-500">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">OUR MISSION</h2>
                <div className="w-24 h-1 bg-yellow-500 mb-6"></div>
                <p className="text-lg opacity-90 leading-relaxed">
                  To provide value-led, efficient, thorough and reliable management, technical, consultative, 
                  enterprising and financial management services to our non-governmental, public and private 
                  sector clients at an affordable cost and in a courteous manner.
                </p>
              </div>
            </div>
            <div className="animate-on-scroll stagger-animate">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-500">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">OUR VISION</h2>
                <div className="w-24 h-1 bg-yellow-500 mb-6"></div>
                <p className="text-lg opacity-90 leading-relaxed">
                  Our vision is to ensure optimum performance of client organizations through efficient and 
                  effective services for their beneficiaries, creating sustainable impact across communities 
                  and sectors worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Projects</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Recently completed projects showcasing our expertise and commitment to sustainable development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-on-scroll stagger-animate"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                  <div className="p-6 text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm opacity-90 mb-4">{project.description}</p>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold transform group-hover:scale-110 transition-transform duration-300">
                  {project.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Gallery</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A visual journey through our projects, events, and impact stories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div 
                key={item.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-on-scroll stagger-animate"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                  <div className="p-6 text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients & Partners Section */}
      <section id="clients" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Clients and Partners</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by leading international organizations and development partners worldwide.
            </p>
          </div>

          <div 
            className="relative"
            onMouseEnter={handleSliderHover}
            onMouseLeave={handleSliderLeave}
          >
            <div 
              ref={sliderRef}
              className={`flex space-x-8 py-8 ${isSliderPaused ? 'animate-pause' : 'animate-scroll'}`}
            >
              {[...clientsPartners, ...clientsPartners].map((client, index) => (
                <div 
                  key={`${client.id}-${index}`}
                  className="flex-shrink-0 w-48 h-24 bg-white rounded-xl shadow-md flex items-center justify-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-400 mb-1">{client.name.charAt(0)}</div>
                    <div className="text-xs text-gray-500 font-semibold">{client.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="animate-on-scroll stagger-animate">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center text-gray-900 font-bold text-xl">
                  CTC
                </div>
                <span className="ml-3 text-xl font-bold">CHIP Training & Consulting</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Transforming potential into sustainable development and social impact through specialized consulting services worldwide.
              </p>
              <div className="flex gap-4">
                {['🐦', '💼', '📘'].map((icon, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="animate-on-scroll stagger-animate">
              <h3 className="text-xl font-bold mb-6">Important Links</h3>
              <ul className="space-y-3">
                {['Home', 'About Us', 'Services', 'Projects', 'Gallery', 'Events', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2">
                      <span>→</span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="animate-on-scroll stagger-animate">
              <h3 className="text-xl font-bold mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300">
                  <span className="text-yellow-400">✉️</span>
                  <a href="mailto:info@chipconsulting.org">info@chipconsulting.org</a>
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300">
                  <span className="text-yellow-400">📍</span>
                  <span>CTC House, G-8/2, Islamabad, Pakistan</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300">
                  <span className="text-yellow-400">📞</span>
                  <a href="tel:+92-51-111-111-920">+92-51-111-111-920</a>
                </div>
              </div>
            </div>

            {/* Back to Top */}
            <div className="animate-on-scroll stagger-animate flex items-end justify-end">
              <button 
                onClick={scrollToTop}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 p-4 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-180 shadow-lg"
              >
                ↑
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              Copyright © 2025 CHIP Training & Consulting, All Rights Reserved | 
              Powered by <a href="#" className="text-yellow-500 hover:text-yellow-400 transition-colors duration-300">ITSTHS PVT LTD</a>
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-down {
          animation: slideDown 0.3s ease-out forwards;
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
        }

        .animate-pause {
          animation-play-state: paused;
        }

        .animate-on-scroll {
          opacity: 0;
        }

        .stagger-animate {
          opacity: 0;
        }

        .bg-pattern {
          background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0);
          background-size: 20px 20px;
        }
      `}</style>
    </div>
  );
};

export default ProfessionalWebsite;