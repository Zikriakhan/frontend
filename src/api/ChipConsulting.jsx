import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MapPin, Mail, Phone, ChevronUp, Twitter, Linkedin } from 'lucide-react';

const ChipConsulting = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sectors = [
    {
      title: 'Education',
      icon: '📚',
      link: '#education'
    },
    {
      title: 'Health',
      icon: '🏥',
      link: '#health'
    },
    {
      title: 'Economic Development',
      icon: '💼',
      link: '#economic'
    },
    {
      title: 'Environment & Climate Resilience',
      icon: '🌍',
      link: '#environment'
    }
  ];

  const services = [
    {
      title: 'Monitoring and Evaluation',
      desc: 'Monitoring and Evaluation projects across health, livelihood and education.',
      icon: '📊',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Human Resource Management',
      desc: 'End to end solutions for corporate and international development sector',
      icon: '👥',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Project Management',
      desc: 'We support clients with operational plans, programme management and strategic guidance for seamless execution of initiatives',
      icon: '📋',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Capacity Building Solutions',
      desc: 'We deliver transformative learning solutions that strengthen institutions and their people through comprehensive capacity building across diverse sectors',
      icon: '🎯',
      image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const projects = [
    { title: 'Education', color: '#667eea' },
    { title: 'Health', color: '#f5576c' },
    { title: 'Economic Development', color: '#4facfe' },
    { title: 'HR & Project Management', color: '#43e97b' },
    { title: 'Monitoring & Evaluation', color: '#f093fb' }
  ];

  const partners = [
    'USAID', 'WHO', 'UNICEF', 'World Bank', 'UNESCO', 'UNDP',
    'Asian Development Bank', 'EU', 'DFID', 'GIZ', 'JICA', 'Save the Children'
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Top Bar */}
      <div className="hidden lg:block bg-gradient-to-r from-blue-900 to-blue-800 text-white py-3">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>CTC House, G-8/2, Islamabad, Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@chipconsulting.org</span>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="https://twitter.com" className="hover:text-blue-300 transition-colors">
              <Twitter size={18} />
            </a>
            <a href="https://linkedin.com" className="hover:text-blue-300 transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                CTC
              </div>
              <div className="hidden md:block">
                <div className="text-xl font-bold text-blue-900">CHIP Training</div>
                <div className="text-sm text-gray-600">& Consulting</div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Who We Are</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">What We Do</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Projects</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 animate-fadeIn">
              <div className="flex flex-col gap-3">
                <a href="#home" className="py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">Home</a>
                <a href="#about" className="py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">Who We Are</a>
                <a href="#services" className="py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">What We Do</a>
                <a href="#projects" className="py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">Projects</a>
                <a href="#contact" className="py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0QzMyLjY4NiAxNCAzMCAxNi42ODYgMzAgMjBjMCAzLjMxNCAyLjY4NiA2IDYgNnM2LTIuNjg2IDYtNmMwLTMuMzE0LTIuNjg2LTYtNi02ek0wIDYwaDYwVjBIMHY2MHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Expert Solutions,<br />
            <span className="text-blue-300">Lasting Impact</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Transforming potential into impact through sustainable development and social innovation
          </p>
          <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl">
            Explore Our Work
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* What We Do Section */}
      <section id="sectors" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <div className="inline-block mb-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-blue-600"></div>
                <span className="text-blue-600 font-semibold">OUR FOCUS</span>
                <div className="h-px w-12 bg-blue-600"></div>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Do</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {sector.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {sector.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeIn">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="Team collaboration" 
                  className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
            </div>

            <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-blue-600"></div>
                <span className="text-blue-600 font-semibold">ABOUT US</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                At Chip Training and Consulting (CTC), we transform potential into impact.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                CTC is a specialized development sector consulting firm dedicated to sustainable development and social impact. We partner with international agencies, NGOs, and forward-thinking organizations to deliver sustainable solutions that matter. Our expertise and dedication to excellence enable us to deliver lasting results for our clients, ultimately contributing to a better future for all.
              </p>
              <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-10 shadow-xl animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-blue-600"></div>
                <span className="text-blue-600 font-semibold">OUR MISSION</span>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To provide value led, efficient, thorough and reliable management, technical, consultative, enterprising and financial management services to our non-governmental, public and private sector clients at an affordable cost and in a courteous manner.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 shadow-xl animate-fadeIn" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-blue-600"></div>
                <span className="text-blue-600 font-semibold">OUR VISION</span>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our vision is to ensure optimum performance of client organizations through efficient and effective services for their beneficiaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Recently Completed</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Our Projects</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer animate-fadeIn"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  background: `linear-gradient(135deg, ${project.color}20 0%, ${project.color}40 100%)`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">What we're doing</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Services We Offer</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div 
                  className="h-48 flex items-center justify-center text-white text-6xl"
                  style={{ background: service.image }}
                >
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <button className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-4 transition-all">
                    Read more <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Clients and Partners</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:-translate-y-2 animate-fadeIn"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-gray-700 font-semibold text-center text-sm">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div className="animate-fadeIn">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                CTC
              </div>
              <div className="flex gap-4">
                <a href="https://twitter.com" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="https://linkedin.com" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
              <h3 className="text-xl font-bold mb-6">Important Links</h3>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">Core Areas</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">Projects</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
              <h3 className="text-xl font-bold mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail size={20} className="text-blue-400 mt-1" />
                  <a href="mailto:info@chipconsulting.org" className="text-gray-400 hover:text-white transition-colors">
                    info@chipconsulting.org
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-blue-400 mt-1" />
                  <span className="text-gray-400">CTC House, G-8/2, Islamabad, Pakistan</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} className="text-blue-400 mt-1" />
                  <a href="tel:+92-51-111-111-920" className="text-gray-400 hover:text-white transition-colors">
                    +92-51-111-111-920
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>Copyright © 2025 CHIP Training & Consulting, All Rights Reserved</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-110 flex items-center justify-center z-50"
      >
        <ChevronUp size={24} />
      </button>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default ChipConsulting;