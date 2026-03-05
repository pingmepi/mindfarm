'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Brain,
  Shield,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Heart,
  Eye,
  Zap,
  Clock,
  Award,
  Menu,
  X,
  ChevronDown,
  Send,
  Leaf,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

function useInView(ref) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isInView;
}

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Impact', href: '#impact' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-purple-900/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Comfortaa, cursive', color: '#703da0' }}>
                MindFarm
              </span>
              <span className="text-xs block -mt-1 text-gray-500" style={{ fontFamily: 'Comfortaa, cursive' }}>Inc.</span>
            </div>
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-[#703da0] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-[#703da0] hover:bg-[#562d80] text-white rounded-full px-6">
                Get Started
              </Button>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-purple-50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-[#703da0]" /> : <Menu className="w-6 h-6 text-[#703da0]" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white rounded-2xl shadow-xl p-4 mt-2 mb-4 border border-purple-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 text-gray-700 hover:text-[#703da0] hover:bg-purple-50 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full mt-2 bg-[#703da0] hover:bg-[#562d80] text-white rounded-full">
                Get Started
              </Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50/50" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-300/10 rounded-full blur-3xl" />
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#703da0 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-purple-100/60 border border-purple-200/60 rounded-full px-4 py-2 text-sm text-[#703da0] font-medium">
              <Sparkles className="w-4 h-4" />
              Science-Backed Leadership Development
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Building the{' '}
              <span className="gradient-text">Inner Architecture</span>{' '}
              of Tomorrow&apos;s Leaders
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
              MindFarm strengthens the inner operating system of emerging leaders and high-potential talent through structured, science-backed mental fitness training.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button size="lg" className="bg-[#703da0] hover:bg-[#562d80] text-white rounded-full px-8 py-6 text-base shadow-lg shadow-purple-300/30 hover:shadow-purple-400/40 transition-all">
                  Design Your Pathway
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <a href="#about">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base border-purple-200 text-[#703da0] hover:bg-purple-50">
                  Learn More
                  <ChevronDown className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#703da0]" style={{ fontFamily: 'Comfortaa, cursive' }}>90 min</p>
                <p className="text-xs text-gray-500 mt-1">Doorway Session</p>
              </div>
              <Separator orientation="vertical" className="h-10 bg-purple-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-[#703da0]" style={{ fontFamily: 'Comfortaa, cursive' }}>8 Weeks</p>
                <p className="text-xs text-gray-500 mt-1">Cohort Program</p>
              </div>
              <Separator orientation="vertical" className="h-10 bg-purple-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-[#703da0]" style={{ fontFamily: 'Comfortaa, cursive' }}>5x</p>
                <p className="text-xs text-gray-500 mt-1">Impact Metrics</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-purple-300/20 animate-pulse-glow">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1000&fit=crop&q=80"
                alt="Confident executive leader embodying mental fitness and emotional resilience"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#703da0]/30 via-transparent to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -left-8 bottom-20 glass-card rounded-2xl p-4 shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Emotional Regulation</p>
                  <p className="text-xs text-green-600 font-medium">+47% Improvement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">The Leadership Challenge</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Potential Without Inner Stability{' '}
              <span className="gradient-text">Erodes Into Burnout</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Emerging leaders and high-potential professionals operate under sustained pressure, high responsibility, and accelerated growth. Without inner stability, stress becomes reactivity, and potential erodes into burnout.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-7 h-7" />,
              title: 'Sustained Pressure',
              description: 'Leaders face relentless demands that strain mental capacity, leading to reactive decisions rather than strategic responses.',
              color: 'from-red-500 to-orange-500',
              bgColor: 'bg-red-50',
            },
            {
              icon: <Heart className="w-7 h-7" />,
              title: 'Emotional Overload',
              description: 'Without emotional regulation skills, high-stakes environments create chronic stress that diminishes both performance and wellbeing.',
              color: 'from-amber-500 to-yellow-500',
              bgColor: 'bg-amber-50',
            },
            {
              icon: <Target className="w-7 h-7" />,
              title: 'Unrealised Potential',
              description: 'High-potential talent risks stagnation when inner resources are depleted, turning promising leaders into exhausted performers.',
              color: 'from-purple-500 to-indigo-500',
              bgColor: 'bg-purple-50',
            },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
                <CardContent className="p-8">
                  <div className={`${item.bgColor} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <div className={`bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}>
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Comfortaa, cursive' }}>{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  const benefits = [
    { icon: <Shield className="w-5 h-5" />, text: 'Reduced stress-driven reactivity' },
    { icon: <Heart className="w-5 h-5" />, text: 'Improved emotional regulation capacity' },
    { icon: <Eye className="w-5 h-5" />, text: 'Enhanced executive presence' },
    { icon: <Brain className="w-5 h-5" />, text: 'Greater clarity in decision environments' },
    { icon: <TrendingUp className="w-5 h-5" />, text: 'Sustainable high-performance capability' },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop&q=80"
                  alt="Mindful professional practicing mental fitness in a serene environment"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Brain className="w-6 h-6 text-[#703da0]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">Mental Fitness</p>
                    <p className="text-xs text-[#703da0]">Science-Backed Approach</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-purple-200 mb-4">Our Solution</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
                  Leadership Mental Fitness
                </h2>
                <p className="text-lg text-purple-100 leading-relaxed">
                  MindFarm strengthens the inner operating system of leaders through structured, science-backed mental fitness training. We develop clarity, emotional regulation, and strategic response under pressure.
                </p>
              </div>

              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-purple-200 group-hover:bg-white/20 transition-colors">
                      {benefit.icon}
                    </div>
                    <span className="text-white font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function ProgramsSection() {
  const programs = [
    {
      tier: 'Introduction',
      name: '90-Minute Doorway Session',
      description: 'Leadership Mental Fitness Introduction — a powerful first experience designed to demonstrate the impact of mental fitness training on leadership performance.',
      features: [
        'Interactive leadership assessment',
        'Core mental fitness principles',
        'Practical techniques demo',
        'Personal action framework',
      ],
      icon: <Clock className="w-8 h-8" />,
      highlight: false,
    },
    {
      tier: 'Core Program',
      name: '8-Week Emerging Leaders Cohort',
      description: 'A structured leadership development journey designed for measurable impact. This cohort-based program builds deep mental fitness capabilities over eight transformative weeks.',
      features: [
        'Weekly structured sessions',
        'Cohort-based peer learning',
        'Science-backed curriculum',
        'Pre/Post impact assessment',
        'Behavioural shift metrics',
      ],
      icon: <Users className="w-8 h-8" />,
      highlight: true,
    },
    {
      tier: 'Advanced',
      name: 'High-Potential Talent Track',
      description: 'Curated cohorts for senior high-potential talent requiring deeper development. Advanced modules for leaders ready to operate at the highest levels of mental fitness.',
      features: [
        'Curated exclusive cohorts',
        'Advanced resilience modules',
        'Executive-level coaching',
        '1-on-1 mentorship sessions',
        'Organisational integration',
      ],
      icon: <Award className="w-8 h-8" />,
      highlight: false,
    },
  ];

  return (
    <section id="programs" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Program Pathway</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              A Structured Journey to{' '}
              <span className="gradient-text">Mental Fitness</span>
            </h2>
            <p className="text-lg text-gray-600">
              Choose the pathway that fits your organisation&apos;s needs — from introductory sessions to comprehensive leadership development cohorts.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <Card
                className={`relative overflow-hidden border-0 h-full transition-all duration-300 hover:-translate-y-2 ${
                  program.highlight
                    ? 'shadow-2xl shadow-purple-300/30 ring-2 ring-[#703da0]'
                    : 'shadow-lg hover:shadow-xl'
                }`}
              >
                {program.highlight && (
                  <div className="absolute top-0 left-0 right-0 bg-[#703da0] text-white text-xs font-semibold text-center py-1.5 uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <CardContent className={`p-8 ${program.highlight ? 'pt-12' : ''}`}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                    program.highlight ? 'bg-[#703da0] text-white' : 'bg-purple-100 text-[#703da0]'
                  }`}>
                    {program.icon}
                  </div>
                  <p className="text-sm font-semibold text-[#703da0] uppercase tracking-wider mb-2">{program.tier}</p>
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Comfortaa, cursive' }}>{program.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">{program.description}</p>
                  <ul className="space-y-3 mb-8">
                    {program.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#703da0] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <Button
                      className={`w-full rounded-full ${
                        program.highlight
                          ? 'bg-[#703da0] hover:bg-[#562d80] text-white'
                          : 'bg-purple-100 text-[#703da0] hover:bg-purple-200'
                      }`}
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactSection() {
  const metrics = [
    { name: 'Perceived Stress Scale', description: 'Pre/post measurement of stress levels', icon: <BarChart3 className="w-6 h-6" /> },
    { name: 'Emotional Regulation Index', description: 'Capacity for emotional management', icon: <Heart className="w-6 h-6" /> },
    { name: 'Leadership Confidence Rating', description: 'Self-assessed leadership confidence', icon: <TrendingUp className="w-6 h-6" /> },
    { name: 'Behavioural Shift Metrics', description: 'Observable behavioural changes', icon: <Target className="w-6 h-6" /> },
    { name: 'Organisational Feedback', description: 'Integrated 360-degree feedback', icon: <Users className="w-6 h-6" /> },
  ];

  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#2d1650] to-[#1a0e30]" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(112,61,160,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-300 mb-4">Measurable Impact</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Impact You Can{' '}
              <span className="text-purple-300">Measure</span>
            </h2>
            <p className="text-lg text-purple-200/80">
              Our impact is tracked through structured assessment and cohort-level reporting, ensuring transparent and quantifiable results.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {metrics.map((metric, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 h-full">
                <div className="w-14 h-14 mx-auto bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                  {metric.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-2" style={{ fontFamily: 'Comfortaa, cursive' }}>{metric.name}</h3>
                <p className="text-xs text-purple-200/60">{metric.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={300}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-6 py-3 text-purple-200">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">Every programme includes structured pre and post assessment</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function WhySection() {
  const edges = [
    {
      icon: <Award className="w-5 h-5" />,
      title: 'Exclusive Accreditation',
      desc: 'The only Teacher Trainer from Breathworks UK currently practicing in India.',
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: 'Masterful Lineage',
      desc: 'A dedicated student of His Eminence Mingyur Rinpoche, bringing profound depth and clarity to every session.',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Corporate Native',
      desc: 'Deep expertise with large MNCs for over 2 decades across the entire value chain — R&D, Brand, Sales, and GTM strategy.',
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: 'High-Performance Roots',
      desc: 'A former professional-level cricketer who understands the discipline required to win under pressure.',
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Strategic Simplicity',
      desc: 'A gifted communicator who makes the most complex mental and business subjects easy to understand and execute.',
    },
  ];

  return (
    <section id="founder" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Meet Your Trainer</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Where Performance Meets{' '}
              <span className="gradient-text">Presence</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Rafi Image + Badge */}
          <AnimatedSection>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/30 animate-pulse-glow">
                <img
                  src="/images/rafi.jpeg"
                  alt="Rafi — Founder of MindFarm Inc., leadership mental fitness trainer and Breathworks accredited teacher"
                  className="w-full h-[520px] object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#703da0]/40 via-transparent to-transparent" />
              </div>
              {/* Name overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card rounded-2xl p-5 shadow-xl backdrop-blur-md bg-white/80">
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Comfortaa, cursive' }}>Rafi</p>
                  <p className="text-sm text-[#703da0] font-medium">Founder, MindFarm Inc.</p>
                </div>
              </div>
              {/* Breathworks badge */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/images/breathworks-badge.jpeg"
                  alt="Breathworks Accredited Teacher certification badge"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Bio + Edge points */}
          <AnimatedSection delay={200}>
            <div className="space-y-8">
              <div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Rafi works at the intersection of high-growth business strategy and mental mastery. He helps startup founders and builders master the internal mechanics required to scale sustainable, high-performing organizations.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Comfortaa, cursive' }}>
                  The Rafi <span className="gradient-text">Edge</span>
                </h3>
                <div className="space-y-4">
                  {edges.map((edge, i) => (
                    <div key={i} className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-purple-50/60 transition-colors">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-[#703da0] flex-shrink-0 group-hover:bg-[#703da0] group-hover:text-white transition-colors">
                        {edge.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1 text-sm" style={{ fontFamily: 'Comfortaa, cursive' }}>{edge.title}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{edge.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function TaglineSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-purple-50" />
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <AnimatedSection>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#703da0]/10 mb-8">
            <Leaf className="w-8 h-8 text-[#703da0]" />
          </div>
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 leading-relaxed" style={{ fontFamily: 'Comfortaa, cursive' }}>
            &ldquo;Mindfulness Within.{' '}
            <span className="gradient-text">Limitless Beyond.</span>&rdquo;
          </blockquote>
          <p className="text-gray-500 mt-6 text-lg">— MindFarm Inc.</p>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', company: '', message: '' });
        setShowModal(true);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      {/* Success Modal */}
      <Dialog open={showModal} onOpenChange={(open) => { setShowModal(open); if (!open) setStatus('idle'); }}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader className="items-center">
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-xl" style={{ fontFamily: 'Comfortaa, cursive' }}>Thank You!</DialogTitle>
            <DialogDescription className="text-base text-gray-600 pt-2">
              Inquiry submitted successfully. We will be in touch shortly.
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={() => { setShowModal(false); setStatus('idle'); }}
            className="mt-4 bg-[#703da0] hover:bg-[#562d80] text-white rounded-full"
          >
            Got it
          </Button>
        </DialogContent>
      </Dialog>
      <div className="absolute inset-0 bg-gradient-to-b from-white to-purple-50/50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Get In Touch</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Let&apos;s Design a Mental Fitness{' '}
              <span className="gradient-text">Pathway</span> for Your Leaders
            </h2>
            <p className="text-lg text-gray-600">
              Ready to invest in the inner architecture of your emerging leaders? Reach out to discuss how MindFarm can support your organisation.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12">
          <AnimatedSection className="lg:col-span-3">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <Input
                        id="name"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                    <Input
                      id="company"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Tell us about your leadership development needs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm focus:outline-none focus:border-[#703da0] focus:ring-1 focus:ring-[#703da0] resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-[#703da0] hover:bg-[#562d80] text-white rounded-full py-6 text-base shadow-lg shadow-purple-300/30"
                  >
                    {status === 'sending' ? (
                      'Sending...'
                    ) : status === 'error' ? (
                      'Something went wrong. Try again.'
                    ) : (
                      <><Send className="mr-2 w-5 h-5" /> Send Inquiry</>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection className="lg:col-span-2" delay={200}>
            <div className="space-y-8">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#703da0]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1" style={{ fontFamily: 'Comfortaa, cursive' }}>Email Us</h4>
                    <p className="text-sm text-gray-500">rafi@mindfarminc.com</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#703da0]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1" style={{ fontFamily: 'Comfortaa, cursive' }}>Call Us</h4>
                    <p className="text-sm text-gray-500">Schedule a discovery call</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#703da0]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1" style={{ fontFamily: 'Comfortaa, cursive' }}>Location</h4>
                    <p className="text-sm text-gray-500">Available worldwide — virtual and in-person</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#703da0] to-[#562d80] rounded-2xl p-6 text-white">
                <h4 className="font-bold mb-2" style={{ fontFamily: 'Comfortaa, cursive' }}>Start with a Doorway Session</h4>
                <p className="text-sm text-purple-200 mb-4">
                  Experience the power of mental fitness training in a focused 90-minute introductory session.
                </p>
                <a href="#contact">
                  <Button variant="secondary" className="rounded-full bg-white text-[#703da0] hover:bg-purple-50">
                    Book a Session
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#703da0] flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>MindFarm Inc.</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-4">
              Building the inner architecture of emerging leaders and high-potential talent. Mindfulness Within. Limitless Beyond.
            </p>
            <p className="text-gray-500 text-xs">
              Leadership Mental Fitness & Emotional Resilience
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Comfortaa, cursive' }}>Programs</h4>
            <ul className="space-y-3">
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">Doorway Session</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">8-Week Cohort</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">Advanced Track</a></li>
              <li><a href="#impact" className="text-gray-400 hover:text-white text-sm transition-colors">Impact Framework</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Comfortaa, cursive' }}>Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} MindFarm Inc. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Precision Mental Fitness for People Who Lead
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ProgramsSection />
      <ImpactSection />
      <WhySection />
      <TaglineSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
