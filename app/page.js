'use client';

import { useState, useEffect, useRef } from 'react';
import MentalFitnessQuiz from '@/components/mental-fitness-quiz';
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
  Mail,
  Phone,
  MapPin,
  Star,
  Activity,
  Globe,
  ChevronRight,
  Plus,
  Minus,
  Quote,
} from 'lucide-react';

/* ── Scroll animation hook ──────────────────────────── */
function useInView(ref, threshold = 0.15) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsInView(true); },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return isInView;
}

function Reveal({ children, className = '', delay = 0 }) {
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

/* ── NAV ────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    { name: 'Mental Fitness', href: '#mental-fitness' },
    { name: 'Mind Athlete Training', href: '#programs' },
    { name: 'Tame the Monkey Mind', href: '#monkey-mind' },
    { name: 'About MindFarm', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-purple-900/5' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
              <img src="/images/logo.png" alt="MindFarm Inc. logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Comfortaa, cursive', color: '#703da0' }}>MindFarm</span>
              <span className="text-xs block -mt-1 text-gray-500" style={{ fontFamily: 'Comfortaa, cursive' }}>Inc.</span>
            </div>
          </a>
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {links.map((l) => (
              <a key={l.name} href={l.href} className="text-sm font-medium text-gray-600 hover:text-[#703da0] transition-colors whitespace-nowrap">{l.name}</a>
            ))}
            <Button onClick={() => window.dispatchEvent(new Event('open-quiz'))} className="bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full px-6 flex-shrink-0">Take the Quiz</Button>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-purple-50" aria-label="Toggle menu">
            {open ? <X className="w-6 h-6 text-[#703da0]" /> : <Menu className="w-6 h-6 text-[#703da0]" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden bg-white rounded-2xl shadow-xl p-4 mt-2 mb-4 border border-purple-100">
            {links.map((l) => (
              <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="block py-3 px-4 text-gray-700 hover:text-[#703da0] hover:bg-purple-50 rounded-lg transition-colors">{l.name}</a>
            ))}
            <Button onClick={() => { setOpen(false); window.dispatchEvent(new Event('open-quiz')); }} className="w-full mt-2 bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full">Take the Quiz</Button>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ── HERO ───────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50/50" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-300/10 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#703da0 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 bg-purple-100/60 border border-purple-200/60 rounded-full px-4 py-2 text-sm text-[#703da0] font-medium">
              <Sparkles className="w-4 h-4" />
              Mental Fitness for Emerging Leaders
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Train Your Mind<br />Like an{' '}<em className="gradient-text not-italic">Athlete</em>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Mental Fitness for Emerging Leaders navigating ambition, pressure and the occasional Monkey Mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => window.dispatchEvent(new Event('open-quiz'))} size="lg" className="bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full px-8 py-6 text-base shadow-lg shadow-orange-300/30 hover:shadow-orange-400/40 transition-all">
                How Fit Is Your Mind? <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a href="#programs">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base border-purple-200 text-[#703da0] hover:bg-purple-50">
                  Explore Mind Athlete Training
                </Button>
              </a>
            </div>
            <div className="flex items-center gap-6 sm:gap-8 pt-4">
              {[
                { val: '🧠', label: 'Mind Athlete\nTraining' },
                { val: '3', label: 'Program\nLevels' },
                { val: '🎯', label: 'Awareness\n& Clarity' },
                { val: '🌍', label: 'Virtual &\nin-person' },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-6 sm:gap-8">
                  {i > 0 && <Separator orientation="vertical" className="h-10 bg-purple-200" />}
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#703da0]" style={{ fontFamily: 'Comfortaa, cursive' }}>{s.val}</p>
                    <p className="text-xs text-gray-500 mt-1 whitespace-pre-line leading-tight">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-purple-300/20 animate-pulse-glow">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=80" alt="Focused founder leading with clarity and mental fitness" className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#703da0]/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-4 xl:-left-8 bottom-24 glass-card rounded-2xl p-4 shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center"><Activity className="w-5 h-5 text-[#703da0]" /></div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Decision Clarity</p>
                  <p className="text-xs text-gray-500">Under sustained pressure</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 top-16 bg-white rounded-2xl p-4 shadow-xl border border-purple-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Science-backed</p>
              <p className="text-lg font-bold text-[#703da0]" style={{ fontFamily: 'Comfortaa, cursive' }}>Precision</p>
              <p className="text-xs text-gray-500">Mental Fitness Training</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── MONKEY MIND SECTION ───────────────────────────── */
function MonkeyMindSection() {
  const traits = [
    { icon: <Clock className="w-5 h-5" />, text: 'Replays conversations from yesterday' },
    { icon: <Shield className="w-5 h-5" />, text: 'Imagines worst-case scenarios' },
    { icon: <Brain className="w-5 h-5" />, text: 'Overthinks simple decisions' },
    { icon: <Zap className="w-5 h-5" />, text: 'Refuses to switch off at night' },
  ];

  return (
    <section id="monkey-mind" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg">
                <div className="absolute inset-0 bg-purple-200/30 rounded-full blur-3xl" />
                <img src="/images/monkey_mind.png" alt="Monkey Mind illustration" className="relative w-full h-auto object-contain drop-shadow-xl rounded-2xl" loading="lazy" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0]">Sound Familiar?</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Meet Your Inner{' '}<em className="gradient-text not-italic">Monkey</em>
              </h2>
              <div className="space-y-4">
                {traits.map((t, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-[#e8860c] flex-shrink-0">{t.icon}</div>
                    <p className="text-gray-700 font-medium">{t.text}</p>
                  </div>
                ))}
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 mt-6">
                <p className="text-[#703da0] font-semibold text-lg leading-relaxed" style={{ fontFamily: 'Comfortaa, cursive' }}>
                  Mindfulness is not about stopping the monkey. It is about learning how to work with it.
                </p>
              </div>
              <Button onClick={() => window.dispatchEvent(new Event('open-quiz'))} className="mt-4 bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full px-6 py-5 text-sm shadow-lg shadow-orange-300/30 transition-all">
                Find Out Your Score <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── MENTAL FITNESS SECTION ─────────────────────────── */
function MentalFitnessSection() {
  const pillars = [
    {
      icon: <Eye className="w-7 h-7" />,
      title: 'Awareness',
      desc: 'Seeing thoughts clearly instead of getting lost in them.',
    },
    {
      icon: <Heart className="w-7 h-7" />,
      title: 'Emotional Regulation',
      desc: 'Staying steady under pressure.',
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: 'Focus',
      desc: 'Directing attention where it matters most.',
    },
  ];

  return (
    <section id="mental-fitness" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-200 mb-4">The Missing Skill</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Mental Fitness Is the{' '}<em className="not-italic text-purple-200">Missing Skill</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pillars.map((p, i) => (
            <Reveal key={i} delay={i * 150}>
              <Card className="group relative overflow-hidden border-0 bg-white/10 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 h-full hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center text-white mb-6">{p.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Comfortaa, cursive' }}>{p.title}</h3>
                  <p className="text-purple-100 leading-relaxed">{p.desc}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <p className="text-center text-lg text-purple-100 font-medium" style={{ fontFamily: 'Comfortaa, cursive' }}>
            These skills are trainable, just like physical fitness.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── MIND ATHLETE IDENTITY ─────────────────────────── */
function MindAthleteSection() {
  const traits = [
    { icon: <Eye className="w-7 h-7" />, title: 'Awareness', desc: 'Seeing thoughts clearly' },
    { icon: <Heart className="w-7 h-7" />, title: 'Regulation', desc: 'Staying calm during stress' },
    { icon: <Target className="w-7 h-7" />, title: 'Clarity', desc: 'Making decisions without mental noise' },
  ];

  return (
    <section id="mind-athlete" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Become a Mind Athlete</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
              Athletes train their bodies.<br />Emerging leaders must train their{' '}<em className="gradient-text not-italic">minds</em>.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {traits.map((t, i) => (
            <Reveal key={i} delay={i * 150}>
              <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1 text-center">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#703da0] to-purple-400" />
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto bg-purple-100 rounded-2xl flex items-center justify-center text-[#703da0] mb-6">{t.icon}</div>
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Comfortaa, cursive' }}>{t.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{t.desc}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── WHO IS MINDFARM FOR ──────────────────────────── */
function WhoIsForSection() {
  const audiences = [
    { icon: <Sparkles className="w-6 h-6" />, title: 'Founders', desc: 'Building something meaningful' },
    { icon: <TrendingUp className="w-6 h-6" />, title: 'Young Professionals', desc: 'Navigating demanding careers' },
    { icon: <Award className="w-6 h-6" />, title: 'High Potential Talent', desc: 'Stepping into leadership' },
    { icon: <Users className="w-6 h-6" />, title: 'Emerging Leaders', desc: 'Learning to lead themselves first' },
  ];

  return (
    <section id="who-for" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50/50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Who This Is For</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>
              MindFarm is for{' '}<em className="gradient-text not-italic">you</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((a, i) => (
            <Reveal key={i} delay={i * 100}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1 text-center">
                <CardContent className="p-8">
                  <div className="w-14 h-14 mx-auto bg-orange-100 rounded-2xl flex items-center justify-center text-[#e8860c] mb-5">{a.icon}</div>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Comfortaa, cursive' }}>{a.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{a.desc}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ── PROGRAMS ───────────────────────────────────────── */
function ProgramsSection() {
  const programs = [
    {
      badge: 'Introduction',
      name: 'Tame the Monkey Mind',
      desc: 'Introduction to understanding thoughts and stress loops. Learn to recognise your inner monkey and begin working with it instead of against it.',
      features: ['Understand your thought patterns', 'Recognise stress loops', 'Practical mindfulness techniques', 'Personal awareness framework'],
      cta: 'Start Here',
      icon: <Brain className="w-6 h-6" />,
      featured: false,
    },
    {
      badge: 'Most Popular',
      name: 'Mind Athlete Foundations',
      desc: 'Structured training in awareness, emotional regulation and clarity. Build the core mental fitness skills that every emerging leader needs.',
      features: ['Awareness training', 'Emotional regulation techniques', 'Clarity and focus practices', 'Pre/post performance benchmarks', 'Behavioural shift measurement'],
      cta: 'Join Foundations',
      icon: <Target className="w-6 h-6" />,
      featured: true,
    },
    {
      badge: 'Advanced',
      name: 'Mind Athlete Leadership',
      desc: 'Advanced mental fitness training for leaders. Deepen your practice and learn to lead with sustained inner stability under pressure.',
      features: ['Advanced resilience modules', 'Leadership presence training', 'Decision clarity under pressure', 'Ongoing practice integration'],
      cta: 'Get in Touch',
      icon: <Star className="w-6 h-6" />,
      featured: false,
    },
  ];

  return (
    <section id="programs" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Mind Athlete Training</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'Comfortaa, cursive' }}>Choose your<br />training path</h2>
            <p className="text-lg text-gray-600">From taming the monkey mind to advanced leadership training — start where you are.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <Reveal key={i} delay={i * 150}>
              <Card className={`relative overflow-hidden border-0 h-full transition-all duration-300 hover:-translate-y-2 ${p.featured ? 'shadow-2xl shadow-purple-300/30 ring-2 ring-[#703da0] bg-[#703da0] text-white' : 'shadow-lg hover:shadow-xl'}`}>
                {p.featured && <div className="absolute top-0 left-0 right-0 bg-purple-900/30 text-white text-xs font-semibold text-center py-1.5 uppercase tracking-wider flex items-center justify-center gap-1"><Star className="w-3 h-3" /> Most Popular</div>}
                {!p.featured && <div className="absolute top-4 left-6"><span className="text-xs font-semibold uppercase tracking-wider text-[#703da0] bg-purple-100 px-3 py-1 rounded-full">{p.badge}</span></div>}
                <CardContent className={`p-8 ${p.featured ? 'pt-12' : 'pt-14'}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${p.featured ? 'bg-white/20 text-white' : 'bg-purple-100 text-[#703da0]'}`}>
                    {p.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Comfortaa, cursive' }}>{p.name}</h3>
                  <p className={`mb-6 leading-relaxed text-sm ${p.featured ? 'text-purple-100' : 'text-gray-600'}`}>{p.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${p.featured ? 'text-purple-200' : 'text-[#703da0]'}`} />
                        <span className={`text-sm ${p.featured ? 'text-purple-100' : 'text-gray-700'}`}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <Button className={`w-full rounded-full ${p.featured ? 'bg-white text-[#703da0] hover:bg-purple-50' : 'bg-purple-100 text-[#703da0] hover:bg-purple-200'}`}>
                      {p.cta} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── IMPACT ─────────────────────────────────────────── */
function ImpactSection() {
  const metrics = [
    { name: 'Emotional Regulation Capacity', val: '+47%', width: 47 },
    { name: 'Perceived Stress Reduction', val: '−38%', width: 38 },
    { name: 'Leadership Confidence', val: '+61%', width: 61 },
    { name: 'Decision Quality Under Pressure', val: '+54%', width: 54 },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, 0.2);

  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#2d1650] to-[#1a0e30]" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(112,61,160,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Metrics bars */}
          <Reveal>
            <div className="space-y-8">
              {metrics.map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-purple-200 font-medium">{m.name}</span>
                    <span className="text-lg font-bold text-white" style={{ fontFamily: 'Comfortaa, cursive' }}>{m.val}</span>
                  </div>
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#703da0] to-purple-400 transition-all duration-1000 ease-out"
                      style={{ width: isInView ? `${m.width}%` : '0%', transitionDelay: `${i * 200}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-300 mb-4">Measurable Impact</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Impact you can<br />actually <em className="not-italic text-purple-300">measure</em>
              </h2>
              <p className="text-purple-200/80 leading-relaxed mb-6">
                Every programme includes structured pre and post assessment using validated psychological measures — not vanity metrics, but real behavioural shift data you can bring to your board.
              </p>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                <p className="text-sm text-purple-200"><strong className="text-white">How we measure:</strong> All metrics are tracked using validated instruments including the Perceived Stress Scale, Emotional Regulation Index, and self-assessed leadership confidence ratings, collected at programme start and completion.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── TESTIMONIALS ───────────────────────────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      text: '“I came in thinking this was mindfulness. I left with a framework for how I handle co-founder conflict, investor calls, and my own inner noise. Completely different from anything I’d tried.”',
      name: 'Sarah K.',
      role: 'Founder & CEO, Series A SaaS',
      initial: 'S',
    },
    {
      text: '“The 8-week cohort changed how our leadership team operates under pressure. We make clearer decisions and our board meetings feel fundamentally different — calmer, more strategic.”',
      name: 'James T.',
      role: 'Co-Founder, Fintech (Series B)',
      initial: 'J',
    },
    {
      text: '“I was burning out quietly and didn’t know it. MindFarm gave me the tools to recognise it earlier and respond differently. Best investment I’ve made in myself as a founder.”',
      name: 'Amara O.',
      role: 'Founder, HealthTech (Seed)',
      initial: 'A',
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Founder Stories</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>From founders<br />who&apos;ve done the work</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 150}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all h-full">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {[...Array(5)].map((_, si) => <Star key={si} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 italic">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#703da0] flex items-center justify-center text-white font-bold text-sm">{t.initial}</div>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ABOUT / FOUNDER ────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/30">
                <img src="/images/rafi.jpeg" alt="Rafi — Founder of MindFarm Inc., leadership mental fitness trainer" className="w-full h-[520px] object-cover object-top" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-purple-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-200 flex-shrink-0">
                  <img src="/images/breathworks-badge.jpeg" alt="Breathworks Accredited Teacher badge" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Internationally Accredited</p>
                  <p className="text-xs text-gray-500">Mindfulness & Leadership Training</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0]">The Founder</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Why MindFarm{' '}<em className="gradient-text not-italic">Exists</em>
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Rafi M — Founder. After years in corporate leadership, Rafi noticed a common challenge among ambitious professionals: the mind becomes overloaded. Mindfulness training transformed how he worked with stress, thoughts and pressure.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Through MindFarm Inc., he now teaches mental fitness as a life skill. MindFarm trains Mind Athletes among Emerging Leaders.
              </p>
              <p className="text-[#703da0] font-semibold">rafi@mindfarminc.com</p>

              <div className="grid grid-cols-3 gap-6 pt-4">
                {[
                  { icon: <CheckCircle2 className="w-5 h-5" />, label: 'Rigour', desc: 'Evidence-based methodology' },
                  { icon: <Users className="w-5 h-5" />, label: 'Lived Insight', desc: 'Real leadership experience' },
                  { icon: <Zap className="w-5 h-5" />, label: 'Practical', desc: 'Immediately actionable' },
                ].map((p, i) => (
                  <div key={i} className="text-center">
                    <div className="w-10 h-10 mx-auto bg-purple-100 rounded-xl flex items-center justify-center text-[#703da0] mb-2">{p.icon}</div>
                    <h4 className="font-bold text-sm text-gray-800" style={{ fontFamily: 'Comfortaa, cursive' }}>{p.label}</h4>
                    <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: 'Is this therapy?', a: 'No. MindFarm is performance training for your inner operating system — not clinical, not therapeutic, and not a substitute for mental health support. Think of it as precision conditioning: the way elite athletes train the body, we train the mind for leadership performance.' },
    { q: 'My team is 12 people — is the cohort model right for us?', a: 'Yes. Cohorts work best at 6–10 people, so we can run a dedicated session for your leadership team. Smaller cohorts create tighter peer accountability and deeper psychological safety — which is where the real shifts happen.' },
    { q: 'How is this different from an executive coach?', a: 'Coaching addresses what you do — strategy, behaviours, decisions. MindFarm addresses the inner state you’re operating from when you do it. Both are valuable, but they work at different levels. Many founders use MindFarm alongside coaching and find the two reinforce each other significantly.' },
    { q: 'Do I need to commit to the full 8 weeks upfront?', a: 'No. Start with a Doorway Session and decide from there. Most founders who do the 90-minute session choose to continue — not because they’re pushed to, but because they feel the difference. We’d rather earn your commitment than ask for it upfront.' },
    { q: 'Is this virtual or in-person?', a: 'Both. The standard cohort is delivered virtually — accessible to distributed founding teams globally. We also offer in-person intensives for teams who prefer a full-day immersive format. Available worldwide.' },
    { q: 'What stage of startup is this best suited for?', a: 'We work best with founders at Series A to Series B — past the initial survival phase but scaling fast enough that inner strain is becoming visible. That said, we’ve worked with pre-seed founders too. The Doorway Session is the right starting point regardless of stage.' },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/20 to-white" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          <Reveal className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0] mb-4">Common Questions</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Everything founders ask <em className="gradient-text not-italic">first</em>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                No jargon, no wellness-speak. Straight answers to the questions founders want answered before committing time and budget.
              </p>
              <a href="#contact"><Button className="bg-[#703da0] hover:bg-[#562d80] text-white rounded-full px-6">Still have questions? <ArrowRight className="ml-2 w-4 h-4" /></Button></a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={200}>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${openIndex === i ? 'bg-[#703da0] text-white' : 'bg-purple-100 text-[#703da0]'}`}>
                      {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── CTA BAND ───────────────────────────────────────── */
function CTABand() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-400/20 rounded-full blur-3xl" />
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-200 mb-4">Take the Next Step</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
            Your Mind Is Your Most<br />Important{' '}<em className="not-italic text-purple-200">Tool</em>
          </h2>
          <p className="text-purple-100 text-lg leading-relaxed mb-8">
            You upgrade your phone. You upgrade your skills. But your mind still runs on default settings. At MindFarm, we train it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.dispatchEvent(new Event('open-quiz'))} size="lg" className="bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg shadow-orange-400/30">Discover Your Mental Fitness Score <ArrowRight className="ml-2 w-5 h-5" /></Button>
            <a href="#programs"><Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base border-white/50 !text-white !bg-transparent hover:!bg-white/10 hover:!text-white">Explore Mind Athlete Training</Button></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── CONTACT ────────────────────────────────────────── */
function ContactSection() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', company: '', interest: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [showModal, setShowModal] = useState(false);
  const [showFailModal, setShowFailModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          company: formData.company,
          message: `[Interest: ${formData.interest || 'Not specified'}] ${formData.message}`.trim(),
        }),
      });
      const data = await res.json();
      if (data.bothFailed) {
        setStatus('idle');
        setShowFailModal(true);
      } else if (data.success) {
        setStatus('sent');
        setFormData({ firstName: '', lastName: '', email: '', company: '', interest: '', message: '' });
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
      <div className="absolute inset-0 bg-gradient-to-b from-white to-purple-50/50" />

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
          <Button onClick={() => { setShowModal(false); setStatus('idle'); }} className="mt-4 bg-[#703da0] hover:bg-[#562d80] text-white rounded-full">Got it</Button>
        </DialogContent>
      </Dialog>

      {/* Both-Failed Modal — WhatsApp fallback */}
      <Dialog open={showFailModal} onOpenChange={setShowFailModal}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader className="items-center">
            <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Activity className="w-8 h-8 text-orange-600" />
            </div>
            <DialogTitle className="text-xl" style={{ fontFamily: 'Comfortaa, cursive' }}>We Hit a Snag</DialogTitle>
            <DialogDescription className="text-base text-gray-600 pt-2">
              We couldn&apos;t process your inquiry right now. Please reach out to us directly on WhatsApp — we&apos;d love to hear from you!
            </DialogDescription>
          </DialogHeader>
          <a
            href={`https://wa.me/919717397595?text=${encodeURIComponent('Hi Rafi, I tried submitting an inquiry on the website but it didn\'t go through. I\'m interested in learning more about MindFarm.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-4 px-6 py-3 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold rounded-full transition-colors"
            onClick={() => setShowFailModal(false)}
          >
            <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white"><path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.376L1.056 31.2l6.012-1.97A15.91 15.91 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.34 22.614c-.39 1.1-2.278 2.106-3.178 2.174-.9.068-1.736.404-5.852-1.218-4.962-1.952-8.102-7.028-8.348-7.354-.244-.326-2.002-2.664-2.002-5.082s1.266-3.604 1.716-4.098c.45-.494.982-.618 1.31-.618.326 0 .654.002.94.018.302.014.708-.114 1.108.846.404.974 1.374 3.358 1.496 3.604.122.244.204.53.04.856-.162.326-.244.53-.488.816-.244.286-.514.64-.734.858-.244.244-.498.51-.214.998.286.49 1.27 2.094 2.726 3.392 1.872 1.668 3.45 2.184 3.938 2.428.49.244.776.204 1.062-.122.286-.326 1.226-1.43 1.552-1.924.326-.494.654-.408 1.1-.244.45.164 2.83 1.336 3.316 1.58.488.244.814.366.936.568.122.204.122 1.166-.268 2.266z"/></svg>
            Chat on WhatsApp
          </a>
        </DialogContent>
      </Dialog>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <Reveal>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703da0]">Get In Touch</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Let&apos;s design your<br /><em className="gradient-text not-italic">mental fitness pathway</em>
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Ready to invest in the inner architecture of your founders and leadership team? Reach out to explore which pathway fits your stage and needs.
              </p>
              <div className="space-y-5 pt-2">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: 'Email', val: 'rafi@mindfarminc.com' },
                  { icon: <Clock className="w-5 h-5" />, label: 'Discovery Call', val: 'Schedule via email' },
                  { icon: <MapPin className="w-5 h-5" />, label: 'Location', val: 'Worldwide — virtual & in-person' },
                ].map((d, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-[#703da0] flex-shrink-0">{d.icon}</div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{d.label}</p>
                      <p className="text-sm text-gray-700 font-medium">{d.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Send an Enquiry</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                      <Input required placeholder="Alex" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                      <Input required placeholder="Chen" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <Input type="email" required placeholder="alex@yourcompany.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company & Stage</label>
                    <Input placeholder="e.g. AcmeCo — Series A" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703da0] focus:ring-[#703da0]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">I&apos;m interested in</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#703da0] focus:ring-1 focus:ring-[#703da0] bg-white text-gray-700"
                    >
                      <option value="">Select a programme...</option>
                      <option>Tame the Monkey Mind</option>
                      <option>Mind Athlete Foundations</option>
                      <option>Mind Athlete Leadership</option>
                      <option>Not sure yet — let&apos;s talk</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message (optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us a bit about your situation or what you're hoping to work on..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm focus:outline-none focus:border-[#703da0] focus:ring-1 focus:ring-[#703da0] resize-none"
                    />
                  </div>
                  <Button type="submit" disabled={status === 'sending'} className="w-full bg-[#703da0] hover:bg-[#562d80] text-white rounded-full py-6 text-sm font-semibold shadow-lg shadow-purple-300/30">
                    {status === 'sending' ? 'Sending...' : status === 'error' ? 'Something went wrong. Try again.' : <>Send Enquiry <ArrowRight className="ml-2 w-4 h-4" /></>}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER ─────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"><img src="/images/logo.png" alt="MindFarm Inc. logo" className="w-full h-full object-cover" /></div>
              <span className="text-xl font-bold" style={{ fontFamily: 'Comfortaa, cursive' }}>MindFarm Inc.</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-4">MindFarm trains Mind Athletes among Emerging Leaders. Mindfulness Within. Limitless Beyond.</p>
            <p className="text-gray-500 text-sm">rafi@mindfarminc.com</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Comfortaa, cursive' }}>Programs</h4>
            <ul className="space-y-3">
              <li><a href="#monkey-mind" className="text-gray-400 hover:text-white text-sm transition-colors">Tame the Monkey Mind</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">Mind Athlete Foundations</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">Mind Athlete Leadership</a></li>
              <li><a href="#impact" className="text-gray-400 hover:text-white text-sm transition-colors">Impact Framework</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Comfortaa, cursive' }}>Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">About Rafi</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-gray-800" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} MindFarm Inc. All rights reserved.</p>
          <p className="text-gray-600 text-xs">MindFarm trains Mind Athletes among Emerging Leaders</p>
        </div>
      </div>
    </footer>
  );
}

/* ── WHATSAPP FLOATING BUTTON ──────────────────────── */
function WhatsAppButton() {
  const phone = '919717397595';
  const message = encodeURIComponent('Hi Rafi, I am interested in learning more about the program.');
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.376L1.056 31.2l6.012-1.97A15.91 15.91 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.34 22.614c-.39 1.1-2.278 2.106-3.178 2.174-.9.068-1.736.404-5.852-1.218-4.962-1.952-8.102-7.028-8.348-7.354-.244-.326-2.002-2.664-2.002-5.082s1.266-3.604 1.716-4.098c.45-.494 0.982-.618 1.31-.618.326 0 .654.002.94.018.302.014.708-.114 1.108.846.404.974 1.374 3.358 1.496 3.604.122.244.204.53.04.856-.162.326-.244.53-.488.816-.244.286-.514.64-.734.858-.244.244-.498.51-.214.998.286.49 1.27 2.094 2.726 3.392 1.872 1.668 3.45 2.184 3.938 2.428.49.244.776.204 1.062-.122.286-.326 1.226-1.43 1.552-1.924.326-.494.654-.408 1.1-.244.45.164 2.83 1.336 3.316 1.58.488.244.814.366.936.568.122.204.122 1.166-.268 2.266z"/>
      </svg>
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
    </a>
  );
}

/* ── APP ────────────────────────────────────────────── */
export default function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MonkeyMindSection />
      <MentalFitnessSection />
      <MentalFitnessQuiz />
      <MindAthleteSection />
      <WhoIsForSection />
      <ProgramsSection />
      <ImpactSection />
      <TestimonialsSection />
      <AboutSection />
      <FAQSection />
      <CTABand />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
