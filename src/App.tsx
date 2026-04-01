/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Smartphone, 
  FileText, 
  Palette, 
  Megaphone, 
  Search, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  ExternalLink
} from 'lucide-react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

// --- Data ---
const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Custom, high-performance web applications built with modern frameworks.',
    icon: <Code2 className="w-8 h-8" />,
    details: ['React & Next.js', 'E-commerce Solutions', 'Progressive Web Apps', 'API Integration']
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile experiences for iOS and Android.',
    icon: <Smartphone className="w-8 h-8" />,
    details: ['iOS & Android Apps', 'React Native', 'Flutter Development', 'App Store Optimization']
  },
  {
    id: 'content-mgmt',
    title: 'Content Management',
    description: 'Streamlined systems to manage your digital content effectively.',
    icon: <FileText className="w-8 h-8" />,
    details: ['Headless CMS', 'Custom Dashboards', 'Workflow Automation', 'Content Strategy']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Visual identities that resonate with your audience and build brand equity.',
    icon: <Palette className="w-8 h-8" />,
    details: ['Brand Identity', 'UI/UX Design', 'Logo Creation', 'Visual Guidelines']
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Strategic campaigns to grow your reach and convert leads into customers.',
    icon: <Megaphone className="w-8 h-8" />,
    details: ['Social Media Ads', 'Email Marketing', 'PPC Campaigns', 'Brand Awareness']
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Data-driven search engine optimization to boost your organic visibility.',
    icon: <Search className="w-8 h-8" />,
    details: ['Keyword Research', 'On-page SEO', 'Technical Audits', 'Link Building']
  }
];

const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechFlow",
    content: "HK Solutions transformed our digital presence. Their attention to detail in web development is unmatched.",
    avatar: "https://picsum.photos/seed/sarah/100/100"
  },
  {
    name: "Michael Chen",
    role: "Founder, Bloom App",
    content: "The mobile app they built for us is beautiful and incredibly fast. Our users love the experience.",
    avatar: "https://picsum.photos/seed/michael/100/100"
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director, Global Brands",
    content: "Their SEO strategies delivered results within months. Our organic traffic has doubled.",
    avatar: "https://picsum.photos/seed/elena/100/100"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold tracking-tighter text-black">
              HK<span className="text-blue-600">.</span>SOLUTIONS
            </a>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl md:hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-medium text-gray-900"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-medium"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
              Digital Excellence Redefined
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-[1.1]">
              We Build the <span className="text-blue-600">Future</span> of Your Digital Presence.
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              HK Solutions provides end-to-end digital services from high-performance web development to strategic SEO and creative design.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact" 
                className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="w-full sm:w-auto bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all"
              >
                View Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full blur-[120px]" />
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Our Expertise</h2>
          <p className="text-4xl font-bold text-gray-900 tracking-tight">Comprehensive Digital Solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-center text-sm text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 mr-2" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/agency/800/600" 
              alt="Our Team" 
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-3xl -z-10 hidden md:block" />
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">About HK Solutions</motion.h2>
            <motion.h3 variants={itemVariants} className="text-4xl font-bold text-gray-900 mb-6 leading-tight">We are a team of passionate creators and developers.</motion.h3>
            <motion.p variants={itemVariants} className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded on the principles of innovation and efficiency, HK Solutions has grown into a full-service digital agency. We don't just build websites; we build business growth engines.
            </motion.p>
            <motion.div variants={containerVariants} className="grid grid-cols-2 gap-8">
              <motion.div variants={itemVariants}>
                <p className="text-3xl font-bold text-blue-600 mb-1">150+</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Projects Completed</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <p className="text-3xl font-bold text-blue-600 mb-1">98%</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Client Satisfaction</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <p className="text-3xl font-bold text-blue-600 mb-1">12+</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Industry Awards</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <p className="text-3xl font-bold text-blue-600 mb-1">24/7</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Dedicated Support</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "E-Commerce Platform", category: "Web Development", img: "https://picsum.photos/seed/p1/600/400" },
    { title: "Fitness Tracker App", category: "Mobile App", img: "https://picsum.photos/seed/p2/600/400" },
    { title: "Brand Identity", category: "Graphic Design", img: "https://picsum.photos/seed/p3/600/400" },
    { title: "SaaS Dashboard", category: "Web App", img: "https://picsum.photos/seed/p4/600/400" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Our Work</h2>
            <p className="text-4xl font-bold text-gray-900 tracking-tight">Recent Projects</p>
          </div>
          <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All Projects <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-white text-2xl font-bold mb-4">{project.title}</h3>
                <button className="w-fit bg-white text-black px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                  View Case Study <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: 'Web Development',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validate = (name: string, value: string) => {
    let error = '';
    if (name === 'fullName') {
      if (!value.trim()) error = 'Full name is required';
      else if (value.trim().length < 2) error = 'Name must be at least 2 characters';
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) error = 'Email is required';
      else if (!emailRegex.test(value)) error = 'Please enter a valid email address';
    } else if (name === 'message') {
      if (!value.trim()) error = 'Message is required';
      else if (value.trim().length < 10) error = 'Message must be at least 10 characters';
    }
    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    const error = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validate(name, formData[name as keyof typeof formData]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = 
    formData.fullName.trim().length >= 2 && 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) && 
    formData.message.trim().length >= 10 &&
    Object.values(errors).every(err => !err);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      alert('Message sent successfully!');
      // Reset form
      setFormData({ fullName: '', email: '', service: 'Web Development', message: '' });
      setTouched({});
      setErrors({});
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-blue-500 uppercase mb-3">Contact Us</h2>
            <h3 className="text-4xl font-bold mb-8">Let's discuss your next big project.</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-2xl flex items-center justify-center text-blue-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">Email Us</p>
                  <p className="text-lg font-semibold">hello@hksolutions.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-2xl flex items-center justify-center text-blue-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">Call Us</p>
                  <p className="text-lg font-semibold">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-2xl flex items-center justify-center text-blue-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">Visit Us</p>
                  <p className="text-lg font-semibold">123 Digital Way, Tech City, TC 10101</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 rounded-xl border ${touched.fullName && errors.fullName ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all`}
                    placeholder="John Doe"
                  />
                  {touched.fullName && errors.fullName && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 rounded-xl border ${touched.email && errors.email ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all`}
                    placeholder="john@example.com"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Service Interested In</label>
                <select 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option>Web Development</option>
                  <option>Mobile Development</option>
                  <option>Graphic Design</option>
                  <option>Digital Marketing</option>
                  <option>SEO Optimization</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea 
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border ${touched.message && errors.message ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all`}
                  placeholder="Tell us about your project..."
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.message}</p>
                )}
              </div>
              <button 
                type="submit"
                disabled={!isFormValid}
                className={`w-full ${isFormValid ? 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20' : 'bg-gray-400 cursor-not-allowed'} text-white py-4 rounded-xl font-bold transition-all`}
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="text-2xl font-bold tracking-tighter text-black mb-6 block">
              HK<span className="text-blue-600">.</span>SOLUTIONS
            </a>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Transforming businesses through innovative digital solutions. We combine creativity with technical excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Web Development</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Mobile Development</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Graphic Design</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Our Portfolio</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Newsletter</h4>
            <p className="text-gray-500 mb-4">Subscribe to get the latest digital trends.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600 flex-1"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2026 HK Solutions. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-gray-500 hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-blue-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        
        {/* Testimonials Section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Testimonials</h2>
              <p className="text-4xl font-bold text-gray-900 tracking-tight">What Our Clients Say</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-gray-900">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic leading-relaxed">"{t.content}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
