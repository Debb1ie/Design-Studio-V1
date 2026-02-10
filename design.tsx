import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Layers, Zap, TrendingUp, Eye, Download, Grid, BarChart3, Users, Clock, Mail, Phone, MapPin, Target, Lightbulb, Heart, Menu, X, Home, Info, MessageSquare } from 'lucide-react';

const DesignerDashboard = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: Eye, label: 'Total Views', value: '124.5K', change: '+12.3%', id: 'views' },
    { icon: Download, label: 'Downloads', value: '8,432', change: '+8.1%', id: 'downloads' },
    { icon: Users, label: 'Followers', value: '12.8K', change: '+5.4%', id: 'followers' },
    { icon: TrendingUp, label: 'Engagement', value: '94.2%', change: '+2.8%', id: 'engagement' },
  ];

  const weeklyData = [
    { day: 'Mon', projects: 12, views: 3400, downloads: 890, engagement: 85 },
    { day: 'Tue', projects: 15, views: 4200, downloads: 1120, engagement: 88 },
    { day: 'Wed', projects: 18, views: 5100, downloads: 1350, engagement: 92 },
    { day: 'Thu', projects: 14, views: 3800, downloads: 980, engagement: 86 },
    { day: 'Fri', projects: 20, views: 6200, downloads: 1580, engagement: 95 },
    { day: 'Sat', projects: 8, views: 2100, downloads: 520, engagement: 78 },
    { day: 'Sun', projects: 6, views: 1800, downloads: 420, engagement: 75 },
  ];

  const projects = [
    { name: 'Brand Identity Kit', status: 'In Progress', progress: 75, deadline: '2 days' },
    { name: 'Mobile App Design', status: 'Review', progress: 100, deadline: 'Today' },
    { name: 'Website Redesign', status: 'Planning', progress: 30, deadline: '1 week' },
    { name: 'Icon Set v2.0', status: 'In Progress', progress: 60, deadline: '4 days' },
  ];

  const recentActivity = [
    { action: 'New comment on "Logo Concepts"', time: '5m ago', type: 'comment' },
    { action: 'Project "Dashboard UI" approved', time: '23m ago', type: 'approval' },
    { action: 'File uploaded: brand-guidelines.pdf', time: '1h ago', type: 'upload' },
    { action: 'Team meeting scheduled', time: '2h ago', type: 'meeting' },
  ];

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.02,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 25,
      },
    },
  };

  const maxViews = Math.max(...weeklyData.map(d => d.views));
  const maxProjects = Math.max(...weeklyData.map(d => d.projects));

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 bg-black border-b border-white z-50"
      >
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Layers className="text-black" size={20} />
              </div>
              <span className="text-xl font-bold">Design Studio</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className="relative flex items-center space-x-2 group"
                  >
                    <Icon size={18} />
                    <span className="text-sm uppercase tracking-wider">
                      {item.label}
                    </span>
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="navUnderline"
                        className="absolute -bottom-6 left-0 right-0 h-0.5 bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-white overflow-hidden"
            >
              <div className="px-8 py-4 space-y-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMenuOpen(false);
                      }}
                      className="flex items-center space-x-2 w-full"
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <div className="pt-24 px-8 max-w-7xl mx-auto pb-16">
        <AnimatePresence mode="wait">
          {/* HOME SECTION */}
          {activeSection === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <h1 className="text-5xl font-bold mb-2">Dashboard Overview</h1>
                <p className="text-gray-400">
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                  {' • '}
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </motion.header>

              {/* Stats Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
              >
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.id}
                      variants={itemVariants}
                      whileHover="hover"
                      initial="rest"
                      animate="rest"
                      onHoverStart={() => setHoveredCard(stat.id)}
                      onHoverEnd={() => setHoveredCard(null)}
                      className="relative"
                    >
                      <motion.div
                        variants={cardHoverVariants}
                        className="bg-white text-black p-6 rounded-lg border-2 border-black cursor-pointer overflow-hidden"
                      >
                        <motion.div
                          className="absolute inset-0 bg-black"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: hoveredCard === stat.id ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ originX: 0 }}
                        />
                        <div className="relative z-10">
                          <motion.div
                            animate={{
                              color: hoveredCard === stat.id ? '#ffffff' : '#000000',
                            }}
                            className="flex items-center justify-between mb-4"
                          >
                            <Icon size={24} />
                            <span className="text-sm font-mono">{stat.change}</span>
                          </motion.div>
                          <motion.div
                            animate={{
                              color: hoveredCard === stat.id ? '#ffffff' : '#000000',
                            }}
                          >
                            <p className="text-sm opacity-70 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                          </motion.div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Projects Section */}
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="lg:col-span-2 bg-white text-black p-6 rounded-lg border-2 border-black"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Active Projects</h2>
                    <Grid size={20} />
                  </div>
                  <div className="space-y-4">
                    {projects.map((project, index) => (
                      <motion.div
                        key={project.name}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={{ x: 8 }}
                        className="border border-black p-4 rounded cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-bold">{project.name}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-xs px-2 py-1 bg-black text-white rounded">
                                {project.status}
                              </span>
                              <span className="text-xs text-gray-600 flex items-center">
                                <Clock size={12} className="mr-1" />
                                {project.deadline}
                              </span>
                            </div>
                          </div>
                          <span className="text-2xl font-bold">{project.progress}%</span>
                        </div>
                        <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute top-0 left-0 h-full bg-black"
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Activity Feed */}
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-black text-white p-6 rounded-lg border-2 border-white"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Recent Activity</h2>
                    <Zap size={20} />
                  </div>
                  <div className="space-y-4">
                    <AnimatePresence>
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={activity.action}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          whileHover={{ x: 4 }}
                          className="border-l-2 border-white pl-4 py-2 cursor-pointer"
                        >
                          <p className="text-sm mb-1">{activity.action}</p>
                          <p className="text-xs text-gray-400">{activity.time}</p>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* Weekly Overview Charts */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-white text-black p-8 rounded-lg border-2 border-black mb-8"
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold">Weekly Overview</h2>
                  <BarChart3 size={24} />
                </div>

                {/* Views Chart */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold mb-4">Daily Views</h3>
                  <div className="flex items-end justify-between h-48 space-x-2">
                    {weeklyData.map((data, index) => {
                      const height = (data.views / maxViews) * 100;
                      return (
                        <div key={data.day} className="flex-1 flex flex-col items-center group">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                            className="w-full bg-gray-300 rounded-t cursor-pointer relative hover:bg-black transition-colors"
                          >
                            <motion.span
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1 }}
                              className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-bold whitespace-nowrap bg-black text-white px-2 py-1 rounded"
                            >
                              {data.views.toLocaleString()}
                            </motion.span>
                          </motion.div>
                          <span className="text-xs mt-2 font-mono font-bold">{data.day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Projects Chart */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold mb-4">Projects Completed</h3>
                  <div className="flex items-end justify-between h-48 space-x-2">
                    {weeklyData.map((data, index) => {
                      const height = (data.projects / maxProjects) * 100;
                      return (
                        <div key={`proj-${data.day}`} className="flex-1 flex flex-col items-center">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                            className="w-full border-2 border-black rounded-t cursor-pointer relative hover:bg-black hover:text-white transition-colors flex items-end justify-center pb-2"
                          >
                            <span className="text-xs font-bold">{data.projects}</span>
                          </motion.div>
                          <span className="text-xs mt-2 font-mono font-bold">{data.day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Engagement Line Chart */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Engagement Rate</h3>
                  <div className="relative h-48 border-l-2 border-b-2 border-black">
                    <svg className="w-full h-full" viewBox="0 0 700 192">
                      {/* Grid lines */}
                      {[0, 25, 50, 75, 100].map((val) => (
                        <line
                          key={val}
                          x1="0"
                          y1={192 - (val / 100) * 192}
                          x2="700"
                          y2={192 - (val / 100) * 192}
                          stroke="#e5e5e5"
                          strokeWidth="1"
                        />
                      ))}
                      
                      {/* Line path */}
                      <motion.path
                        d={`M ${weeklyData.map((d, i) => 
                          `${i * 100 + 50},${192 - (d.engagement / 100) * 192}`
                        ).join(' L ')}`}
                        fill="none"
                        stroke="black"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 1.5 }}
                      />
                      
                      {/* Data points */}
                      {weeklyData.map((data, index) => (
                        <motion.g key={`point-${data.day}`}>
                          <motion.circle
                            cx={index * 100 + 50}
                            cy={192 - (data.engagement / 100) * 192}
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="2"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 1.5 + index * 0.1 }}
                            whileHover={{ scale: 1.5 }}
                          />
                          <text
                            x={index * 100 + 50}
                            y={192 - (data.engagement / 100) * 192 - 15}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="bold"
                            className="pointer-events-none"
                          >
                            {data.engagement}%
                          </text>
                        </motion.g>
                      ))}
                    </svg>
                    <div className="flex justify-between mt-2 px-8">
                      {weeklyData.map((data) => (
                        <span key={`label-${data.day}`} className="text-xs font-mono font-bold">
                          {data.day}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ABOUT SECTION */}
          {activeSection === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1
                initial={{ x: -50 }}
                animate={{ x: 0 }}
                className="text-5xl font-bold mb-12"
              >
                About Us
              </motion.h1>

              {/* Mission, Vision, Purpose */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white text-black p-8 rounded-lg border-2 border-black"
                >
                  <Target size={48} className="mb-4" />
                  <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                  <p className="leading-relaxed">
                    To empower designers worldwide with intuitive, data-driven tools that transform creative workflows and amplify artistic impact through intelligent analytics and seamless collaboration.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-black text-white p-8 rounded-lg border-2 border-white"
                >
                  <Lightbulb size={48} className="mb-4" />
                  <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                  <p className="leading-relaxed">
                    A world where every designer has access to professional-grade analytics and project management tools, enabling them to focus on what matters most—creating extraordinary work.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white text-black p-8 rounded-lg border-2 border-black"
                >
                  <Heart size={48} className="mb-4" />
                  <h2 className="text-2xl font-bold mb-4">Our Purpose</h2>
                  <p className="leading-relaxed">
                    We exist to bridge the gap between creativity and productivity, providing designers with actionable insights that inform better decisions and drive meaningful results.
                  </p>
                </motion.div>
              </div>

              {/* About Content */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white text-black p-10 rounded-lg border-2 border-black"
              >
                <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
                <div className="space-y-4 text-lg leading-relaxed">
                  <p>
                    Design Studio Dashboard is more than just a tool—it's a comprehensive ecosystem built by designers, for designers. Founded in 2024, we recognized the need for a unified platform that brings together project management, analytics, and creative workflow optimization.
                  </p>
                  <p>
                    Our team comprises award-winning designers, data scientists, and engineers who share a passion for elegant solutions and meaningful metrics. We believe that great design deserves great tools, and we're committed to delivering exactly that.
                  </p>
                  <p>
                    With over 12,000 active users across 50 countries, we're building a global community of creative professionals who refuse to compromise between artistry and efficiency. Every feature we develop is informed by real user feedback and tested in actual design workflows.
                  </p>
                  <p>
                    Join us in redefining what's possible when creativity meets intelligence.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* CONTACT SECTION */}
          {activeSection === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1
                initial={{ x: -50 }}
                animate={{ x: 0 }}
                className="text-5xl font-bold mb-12"
              >
                Get In Touch
              </motion.h1>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Info */}
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6"
                >
                  <div className="bg-white text-black p-8 rounded-lg border-2 border-black">
                    <Mail size={32} className="mb-4" />
                    <h3 className="text-xl font-bold mb-2">Email Us</h3>
                    <a href="mailto:hello@designstudio.com" className="text-lg hover:underline">
                      hello@designstudio.com
                    </a>
                    <p className="text-sm text-gray-600 mt-2">
                      We'll respond within 24 hours
                    </p>
                  </div>

                  <div className="bg-black text-white p-8 rounded-lg border-2 border-white">
                    <Phone size={32} className="mb-4" />
                    <h3 className="text-xl font-bold mb-2">Call Us</h3>
                    <a href="tel:+1234567890" className="text-lg hover:underline">
                      +1 (234) 567-890
                    </a>
                    <p className="text-sm text-gray-400 mt-2">
                      Mon-Fri, 9AM-6PM EST
                    </p>
                  </div>

                  <div className="bg-white text-black p-8 rounded-lg border-2 border-black">
                    <MapPin size={32} className="mb-4" />
                    <h3 className="text-xl font-bold mb-2">Visit Us</h3>
                    <p className="text-lg">
                      123 Creative Avenue<br />
                      Design District<br />
                      New York, NY 10001
                    </p>
                  </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white text-black p-8 rounded-lg border-2 border-black"
                >
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Name</label>
                      <input
                        type="text"
                        className="w-full border-2 border-black px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full border-2 border-black px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Subject</label>
                      <input
                        type="text"
                        className="w-full border-2 border-black px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="How can we help?"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Message</label>
                      <textarea
                        rows={6}
                        className="w-full border-2 border-black px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black resize-none"
                        placeholder="Tell us more..."
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-black text-white py-4 rounded font-bold text-lg hover:bg-gray-900 transition-colors"
                    >
                      Send Message
                    </motion.button>
                  </form>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="border-t border-white mt-16 py-8 px-8"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            © 2026 Design Studio. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Support</a>
          </div>
        </div>
      </motion.footer>

      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-2xl border-2 border-black cursor-pointer z-40"
      >
        <span className="text-3xl">+</span>
      </motion.button>
    </div>
  );
};

export default DesignerDashboard;
