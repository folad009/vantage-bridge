import {
  ArrowRight,
  Briefcase,
  TrendingUp,
  Cpu,
  GraduationCap,
  Scale,
  Landmark,
  Search,
  PenTool,
  Rocket,
  Target,
  CheckCircle2,
  Mail,
  Phone,
  Linkedin,
  Menu,
  X,
  ChevronUp
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const services = [
    {
      title: 'Growth Advisory and Business Structuring',
      description: 'We help you define how your business should operate in order to scale. This includes business model clarity, operational structure, process design, governance, compliance, and execution planning.',
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />
    },
    {
      title: 'Demand Generation and Revenue Systems',
      description: 'We build systems that consistently attract, nurture, and convert customers into revenue. This includes content strategy, email marketing systems, SEO and search visibility, customer journey design, and sales pipeline systems integrated with CRM tools.',
      icon: <TrendingUp className="w-6 h-6 text-indigo-600" />
    },
    {
      title: 'Technology and Process Automation',
      description: 'We implement the tools and systems that improve efficiency and give you full visibility into your business. This includes CRM setup, such as Zoho, workflow automation, system integration, and data tracking.',
      icon: <Cpu className="w-6 h-6 text-indigo-600" />
    },
    {
      title: 'Capacity Building and Business Training',
      description: 'We equip founders and teams with the knowledge and discipline required to run structured and scalable businesses. This includes business training programs, operational excellence training, van sales and specialized programs for MSMEs and manufacturing businesses.',
      icon: <GraduationCap className="w-6 h-6 text-indigo-600" />
    },
    {
      title: 'Business Support and Contract Advisory',
      description: 'We help you make better business decisions regarding agreements and commitments. We review and interpret contracts so you understand what you are signing, identify risks, and make informed decisions before committing.',
      icon: <Scale className="w-6 h-6 text-indigo-600" />
    },
    {
      title: 'Grant Writing and Funding Support',
      description: 'We help businesses position themselves for funding opportunities. Many businesses miss out on grants because they are not structured properly or cannot clearly communicate their value. We support you in preparing strong grant applications, structuring your business for eligibility, and presenting your business in a way that increases your chances of securing funding.',
      icon: <Landmark className="w-6 h-6 text-indigo-600" />
    }
  ];

  const steps = [
    {
      title: 'Diagnose',
      description: 'We assess your current operations and identify gaps.',
      icon: <Search className="w-8 h-8 text-indigo-600" />
    },
    {
      title: 'Design',
      description: 'We create a clear structure and system tailored to your business.',
      icon: <PenTool className="w-8 h-8 text-indigo-600" />
    },
    {
      title: 'Deploy',
      description: 'We implement the tools, processes, and systems required.',
      icon: <Rocket className="w-8 h-8 text-indigo-600" />
    },
    {
      title: 'Drive',
      description: 'We support execution to ensure results are achieved.',
      icon: <Target className="w-8 h-8 text-indigo-600" />
    }
  ];

  const whyUs = [
    'We focus on building systems, not dependencies.',
    'We combine strategy with hands-on implementation.',
    'We solve real operational problems, not surface-level issues.',
    'We help businesses become structured, efficient, and ready for growth and funding.'
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm"></div>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Vantage Bridge</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">About</a>
              <a href="#services" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Services</a>
              <a href="#process" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How We Work</a>
              <a href="#contact" className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md">
                Work With Us
              </a>
            </div>

            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4">
            <a href="#about" className="block text-base font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#services" className="block text-base font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#process" className="block text-base font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>How We Work</a>
            <a href="#contact" className="block w-full text-center px-5 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
              Work With Us
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/architecture/1920/1080?blur=10')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold tracking-wide mb-6 border border-indigo-100">
                Growth Advisory
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Build a Business That Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Scale Without You</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                We design and implement the systems that bring structure, clarity, and consistent growth to your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Work With Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top part: Who We Are & Image */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">Who We Are</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Moving from effort and chaos to structure and real growth.
              </h3>
              <div className="prose prose-lg text-slate-600">
                <p>
                  Vantage Bridge Growth Advisory helps businesses move from effort and chaos to structure and real growth.
                </p>
                <p>
                  Most businesses are working hard, but they are not built to scale. Everything depends on the founder, decisions are reactive, and growth is inconsistent.
                </p>
                <p className="font-medium text-slate-900">
                  We fix that by putting the right systems, structure, and processes in place so your business can grow without breaking.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-100 rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://picsum.photos/seed/teamwork/800/600" 
                alt="Our Team" 
                className="rounded-3xl shadow-lg w-full object-cover aspect-video lg:aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Middle part: Mission, Values, Expertise */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-10 h-10 text-indigo-600 mb-5" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h4>
              <p className="text-slate-600 leading-relaxed">
                To empower businesses with the structural foundation needed to scale sustainably. We believe that with the right systems, any business can achieve predictable and consistent growth.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CheckCircle2 className="w-10 h-10 text-indigo-600 mb-5" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Our Values</h4>
              <p className="text-slate-600 leading-relaxed">
                We are execution-focused, systems-driven, and committed to integrity. We don't just provide high-level advice; we roll up our sleeves and ensure the work gets done right.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <GraduationCap className="w-10 h-10 text-indigo-600 mb-5" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">Team Expertise</h4>
              <p className="text-slate-600 leading-relaxed">
                Our team consists of seasoned operators, strategists, and technologists with decades of combined experience in scaling FMCG, manufacturing, and service-based businesses.
              </p>
            </div>
          </div>

          {/* Bottom part: What We Do */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 text-center max-w-4xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">What We Do</h2>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 leading-tight">
              We build the systems that keep businesses running smoothly.
            </h3>
            <div className="prose prose-lg text-slate-600 mx-auto">
              <p>
                Growth is not just about marketing or sales. It is about structure, execution, and visibility. Without that, businesses stay stuck.
              </p>
              <p>
                At Vantage Bridge, we focus on designing and implementing the foundations that support real, sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Foundations for sustainable growth
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section id="process" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">How We Work</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Practical and execution-focused
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-slate-100 -z-10"></div>
            
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-sm flex items-center justify-center mb-6 relative z-10">
                  <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
                <p className="text-slate-600 text-sm max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With & Why Us */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">Who We Work With</h2>
              <h3 className="text-3xl font-bold mb-6 leading-tight">
                Partners in your growth journey
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                We work with founders building in FMCG and manufacturing, businesses trying to move from hustle to structure, growth-stage companies that need better systems, and organisations looking to improve performance and access to opportunities.
              </p>
              <img 
                src="https://picsum.photos/seed/meeting/800/600" 
                alt="Team working together" 
                className="rounded-2xl opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div>
              <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-3">Why Vantage Bridge</h2>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                Structure, efficiency, and readiness
              </h3>
              <div className="space-y-6">
                {whyUs.map((reason, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-indigo-400" />
                    </div>
                    <p className="text-lg text-slate-300">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Contact Section */}
      <section id="contact" className="py-24 bg-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract/1920/1080?blur=10')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Build a Business That Works Properly?
              </h2>
              <p className="text-xl text-indigo-100 mb-10">
                If you are serious about moving from effort to structure and from inconsistency to growth, we are ready to work with you.
              </p>
              
              <div className="space-y-6 text-indigo-100 mb-12">
                <a href="mailto:vantageadvisory602@gmail.com" className="flex items-center gap-4 hover:text-white transition-colors text-lg">
                  <div className="w-12 h-12 bg-indigo-500/30 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  vantageadvisory602@gmail.com
                </a>
                <a href="tel:+2348059357056" className="flex items-center gap-4 hover:text-white transition-colors text-lg">
                  <div className="w-12 h-12 bg-indigo-500/30 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  +2348059357056
                </a>
                <a href="#" className="flex items-center gap-4 hover:text-white transition-colors text-lg">
                  <div className="w-12 h-12 bg-indigo-500/30 rounded-full flex items-center justify-center">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h3>
              {formStatus === 'success' ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-2xl flex flex-col items-center text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                  <p>Thank you for reaching out. We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${formErrors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-600'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                      placeholder="John Doe"
                    />
                    {formErrors.name && <p className="mt-1 text-sm text-red-500">{formErrors.name}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${formErrors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-600'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                      placeholder="john@example.com"
                    />
                    {formErrors.email && <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${formErrors.subject ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-600'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                      placeholder="How can we help you?"
                    />
                    {formErrors.subject && <p className="mt-1 text-sm text-red-500">{formErrors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${formErrors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-600'} focus:outline-none focus:ring-2 focus:border-transparent transition-all resize-none`}
                      placeholder="Tell us about your business..."
                    ></textarea>
                    {formErrors.message && <p className="mt-1 text-sm text-red-500">{formErrors.message}</p>}
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full py-4 px-6 text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold transition-colors shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {formStatus === 'submitting' ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 bg-indigo-600 text-white rounded-full shadow-xl hover:bg-indigo-700 transition-all duration-300 z-50 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-sm"></div>
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Vantage Bridge</span>
          </div>
          <p className="text-slate-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Vantage Bridge Growth Advisory. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
