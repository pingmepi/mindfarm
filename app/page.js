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
    { name: 'About', href: '#about' },
    { name: 'Programmes', href: '#programs' },
    { name: 'For Organisations', href: '#contact' },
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
              <span className="text-xl font-bold tracking-tight text-[#703DA0]">MindFarm</span>
              <span className="text-xs block -mt-1 text-gray-500">Inc.</span>
            </div>
          </a>
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {links.map((l) => (
              <a key={l.name} href={l.href} className="text-sm font-medium text-gray-600 hover:text-[#703DA0] transition-colors whitespace-nowrap">{l.name}</a>
            ))}
            <button onClick={() => window.dispatchEvent(new Event('open-quiz'))} className="text-sm font-semibold text-[#703DA0] hover:text-[#562d80] transition-colors whitespace-nowrap underline underline-offset-4 decoration-[#C9A227]">
              How mentally fit are you?
            </button>
            <a href="#contact">
              <Button className="bg-[#C9A227] hover:bg-[#b08920] text-[#1C1C2E] font-semibold rounded-full px-6 flex-shrink-0">Start Here →</Button>
            </a>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-purple-50" aria-label="Toggle menu">
            {open ? <X className="w-6 h-6 text-[#703DA0]" /> : <Menu className="w-6 h-6 text-[#703DA0]" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden bg-white rounded-2xl shadow-xl p-4 mt-2 mb-4 border border-purple-100">
            {links.map((l) => (
              <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="block py-3 px-4 text-gray-700 hover:text-[#703DA0] hover:bg-purple-50 rounded-lg transition-colors">{l.name}</a>
            ))}
            <button onClick={() => { setOpen(false); window.dispatchEvent(new Event('open-quiz')); }} className="w-full mt-1 py-3 px-4 text-left text-sm font-semibold text-[#703DA0] hover:bg-purple-50 rounded-lg transition-colors">
              How mentally fit are you? →
            </button>
            <a href="#contact" onClick={() => setOpen(false)}>
              <Button className="w-full mt-2 bg-[#C9A227] hover:bg-[#b08920] text-[#1C1C2E] font-semibold rounded-full">Start Here →</Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ── HERO (S1) ──────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: '#3D1060' }}>
      {/* Gold left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: '#C9A227' }} />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-800/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <Reveal>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                India&apos;s next leaders will achieve more than any generation before them.
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-2xl sm:text-3xl font-semibold mb-6" style={{ color: '#C9A227' }}>
                The question is — at what cost to themselves?
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="text-lg text-purple-200 leading-relaxed max-w-2xl mb-10">
                A case for Mental Fitness as a learnable life skill — and what that means for the leaders building New India.
              </p>
            </Reveal>
            <Reveal delay={450}>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <a href="#contact">
                  <Button size="lg" className="rounded-full px-10 py-6 text-base font-semibold shadow-lg" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                    Start with 90 minutes →
                  </Button>
                </a>
                <Button
                  size="lg"
                  onClick={() => window.dispatchEvent(new Event('open-quiz'))}
                  variant="outline"
                  className="rounded-full px-10 py-6 text-base font-semibold border-2 border-white/40 text-white bg-white/10 hover:bg-white/20 hover:border-white/60 backdrop-blur-sm"
                >
                  How mentally fit are you? →
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Image */}
          <Reveal delay={200} className="hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Purple tint overlay to blend with dark hero bg */}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#3D1060]/20 to-[#3D1060]/60 z-10" />
              <img
                src="/images/hero_office.jpg"
                alt="Professional working late — the cost of ambition without mental fitness"
                className="w-full h-[520px] object-cover object-center"
                loading="eager"
              />
              {/* Caption pill */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <p className="text-xs text-white/60 italic">
                  This is what high performance looks like from the outside.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── DATA STATS (S2) ────────────────────────────────── */
function DataStatsSection() {
  const stats = [
    {
      val: '7 in 10',
      desc: 'emerging leaders report chronic stress at work.',
      borderColor: '#C0392B',
      textColor: '#C0392B',
    },
    {
      val: '68%',
      desc: 'say they struggle to think clearly under pressure.',
      borderColor: '#703DA0',
      textColor: '#703DA0',
    },
    {
      val: '3×',
      desc: 'more likely to burn out before reaching senior leadership.',
      borderColor: '#1A6B6B',
      textColor: '#1A6B6B',
    },
    {
      val: 'Only 1 in 5',
      desc: 'feel they have the inner resources to lead through change.',
      borderColor: '#E07B54',
      textColor: '#E07B54',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12" style={{ color: '#1C1C2E' }}>
            What we&apos;re seeing across India&apos;s emerging leaders.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="rounded-xl p-8 text-center border-t-4 shadow-sm" style={{ backgroundColor: '#F8F6FC', borderColor: s.borderColor }}>
                <p className="text-4xl font-bold mb-3" style={{ color: s.textColor }}>{s.val}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#1C1C2E' }}>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <p className="text-center text-xs text-gray-400 mt-6 italic">MindFarm Inc. Participant Research, 2026.</p>
        </Reveal>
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
    <section id="monkey-mind" className="py-24 relative" style={{ backgroundColor: '#EDE5F5' }}>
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
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703DA0]">Sound Familiar?</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" style={{ color: '#1C1C2E' }}>
                Meet Your Inner Monkey
              </h2>
              <div className="space-y-4">
                {traits.map((t, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-[#703DA0] flex-shrink-0">{t.icon}</div>
                    <p className="font-medium" style={{ color: '#1C1C2E' }}>{t.text}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white border border-purple-200 rounded-2xl p-6 mt-6">
                <p className="text-[#703DA0] font-semibold text-lg leading-relaxed">
                  Mindfulness is not about stopping the monkey. It is about learning how to work with it.
                </p>
              </div>
              <Button onClick={() => window.dispatchEvent(new Event('open-quiz'))} className="mt-4 rounded-full px-6 py-5 text-sm font-semibold" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                Discover Your Mental Fitness Score <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── THE GAP (S3) ───────────────────────────────────── */
function GapSection() {
  const notList = [
    'One day wellness workshops — forgotten by Friday',
    'EAP hotlines — only reached in crisis',
    'Yoga & gym perks — address the body, not the mind',
    'Resilience talks — inspiration without practice',
  ];
  const isList = [
    'A practice, not an event',
    'Prevention, not cure',
    'Inside out development',
    'Something that lasts',
  ];

  return (
    <section id="mental-fitness" className="py-0 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2">
          {/* Left dark column */}
          <div className="relative px-8 sm:px-12 py-20" style={{ backgroundColor: '#1C1C2E' }}>
            <Reveal>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 leading-snug">
                Organisations invest heavily in skill training. Almost nothing goes into mental fitness.
              </h2>
              <ul className="space-y-4 mb-8">
                {notList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-purple-200">
                    <span className="text-[#C0392B] font-bold mt-0.5 flex-shrink-0">×</span>
                    <span className="text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-bold text-white text-base leading-relaxed border-l-4 pl-4" style={{ borderColor: '#C9A227' }}>
                &ldquo;None of these build a skill. They provide relief, not capacity.&rdquo;
              </p>
            </Reveal>
          </div>

          {/* Right white column */}
          <div className="px-8 sm:px-12 py-20 bg-white">
            <Reveal delay={200}>
              <h3 className="text-2xl sm:text-3xl font-bold mb-8 leading-snug" style={{ color: '#703DA0' }}>
                What leaders actually need is different.
              </h3>
              <ul className="space-y-6">
                {isList.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#1A6B6B' }}>
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                    <span className="font-semibold text-base" style={{ color: '#1C1C2E' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── WHAT MINDFARM IS (S4) ──────────────────────────── */
function WhatMindFarmIsSection() {
  const isNotList = [
    { title: 'A generic wellness solution', desc: 'Not another box ticking health benefit programme with no measurable business impact.' },
    { title: 'Another meditation app', desc: 'Not a passive content library you download and forget. No self guided modules, no chatbots.' },
    { title: 'Wellness fluff with no impact', desc: 'Not a feel good session that leaves participants inspired for a week and unchanged for life.' },
    { title: 'A spirituality programme', desc: 'Not driven by religion, ritual or belief. Rafi teaches the science and the practice — nothing else.' },
  ];
  const isList = [
    { title: 'A Mental Fitness curriculum', desc: 'A structured, evidence-based programme that builds a specific, measurable cognitive skill set.' },
    { title: 'A live, facilitated practice', desc: 'Expert led sessions with real time guidance, cohort accountability and genuine human presence.' },
    { title: 'Outcomes you can report', desc: 'Pre/post validated wellbeing assessments. Observable behaviour change. Board-reportable metrics.' },
    { title: 'Grounded in neuroscience', desc: 'The MIND® Athlete framework is built from 25 years of lived leadership experience, deep personal practice and rigorous training.' },
  ];

  return (
    <section className="py-0">
      {/* Purple headline band */}
      <div className="py-20 text-center px-4" style={{ backgroundColor: '#703DA0' }}>
        <Reveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-4xl mx-auto leading-snug">
            Mental Fitness is not a personality trait. It is a learnable, trainable, teachable skill.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">
            The brain changes with consistent Mental Fitness practice. This is measurable neuroscience, not philosophy.
          </p>
        </Reveal>
      </div>

      {/* Is / Isn't table */}
      <div className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F6FC' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* IS NOT */}
            <div>
              <div className="rounded-t-xl px-6 py-4 mb-0" style={{ backgroundColor: '#C0392B' }}>
                <h3 className="text-white font-bold text-lg">✕ What MindFarm Inc. is NOT</h3>
              </div>
              <div className="border border-t-0 rounded-b-xl overflow-hidden" style={{ borderColor: '#C0392B' }}>
                {isNotList.map((item, i) => (
                  <div key={i} className={`px-6 py-5 ${i < isNotList.length - 1 ? 'border-b' : ''}`} style={{ borderColor: '#f5d0cc', backgroundColor: '#FEF2F2' }}>
                    <p className="font-semibold mb-1" style={{ color: '#C0392B' }}>{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* IS */}
            <div>
              <div className="rounded-t-xl px-6 py-4 mb-0" style={{ backgroundColor: '#703DA0' }}>
                <h3 className="text-white font-bold text-lg">✓ What MindFarm Inc. IS</h3>
              </div>
              <div className="border border-t-0 rounded-b-xl overflow-hidden" style={{ borderColor: '#703DA0' }}>
                {isList.map((item, i) => (
                  <div key={i} className={`px-6 py-5 ${i < isList.length - 1 ? 'border-b' : ''}`} style={{ borderColor: '#e8d5f5', backgroundColor: '#F8F6FC' }}>
                    <p className="font-semibold mb-1" style={{ color: '#703DA0' }}>{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Reveal delay={300}>
            <div className="text-center mt-10">
              <a href="#programs">
                <Button className="rounded-full px-8 py-5 font-semibold" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                  See how it works →
                </Button>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── WHO IS THIS FOR ────────────────────────────────── */
function WhoIsForSection() {
  return (
    <section className="py-20 relative" style={{ backgroundColor: '#1C1C2E' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Who MindFarm is built for.</h2>
          <p className="text-purple-300 italic mb-12">Young Emerging Leaders (28–40) in high stress, high pressure environments.</p>
        </Reveal>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* The Organisation */}
          <Reveal delay={0}>
            <div className="rounded-xl p-6 border" style={{ backgroundColor: '#2d1650', borderColor: '#703DA0' }}>
              <div className="text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded inline-block" style={{ backgroundColor: '#703DA0', color: 'white' }}>THE ORGANISATION</div>
              <div className="space-y-4 text-sm text-purple-200">
                <div>
                  <p className="font-semibold text-[#703DA0] mb-1">Sectors</p>
                  <p>BFSI · Technology & SaaS · Consulting · FMCG · High-growth Startups</p>
                </div>
                <div>
                  <p className="font-semibold text-[#703DA0] mb-1">Size</p>
                  <p>Not the filter. Leadership density is.</p>
                </div>
                <div>
                  <p className="font-semibold text-[#703DA0] mb-1">Geography</p>
                  <p>India — all metros</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* The Leader */}
          <Reveal delay={100}>
            <div className="rounded-xl p-6 border" style={{ backgroundColor: '#0d3d3d', borderColor: '#1A6B6B' }}>
              <div className="text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded inline-block" style={{ backgroundColor: '#1A6B6B', color: 'white' }}>THE LEADER</div>
              <div className="space-y-4 text-sm" style={{ color: '#a8d5d5' }}>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#1A6B6B' }}>Role</p>
                  <p>Young professionals aged 28–40</p>
                </div>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#1A6B6B' }}>Also includes</p>
                  <p>Startup founders scaling under pressure</p>
                </div>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#1A6B6B' }}>Career stage</p>
                  <p>High performers in high-stakes roles. Delivering results. But running on empty.</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* The Trigger */}
          <Reveal delay={200}>
            <div className="rounded-xl p-6 border" style={{ backgroundColor: '#3d1a0d', borderColor: '#C0392B' }}>
              <div className="text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded inline-block" style={{ backgroundColor: '#C0392B', color: 'white' }}>THE TRIGGER</div>
              <div className="space-y-4 text-sm" style={{ color: '#f5a090' }}>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#E07B54' }}>What HR is seeing</p>
                  <p>Burnout, disengagement and attrition concentrated in the 28–40 band — precisely when talent is at its most valuable.</p>
                </div>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#E07B54' }}>What the leader feels</p>
                  <p>High pressure is the norm. Stress is the background. No one taught them how to manage the mind doing the work.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={300}>
          <p className="text-center mt-10 text-purple-300 italic text-sm">
            If your organisation runs on people like this — this programme is for them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── QUIZ CTA STRIP ─────────────────────────────────── */
function QuizCTAStrip({ heading, sub, cta }) {
  return (
    <section className="py-12 relative overflow-hidden" style={{ backgroundColor: '#1C1C2E' }}>
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: '#C9A227' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-xl sm:text-2xl">{heading}</p>
            {sub && <p className="text-purple-300 text-sm mt-1">{sub}</p>}
          </div>
          <Button
            onClick={() => window.dispatchEvent(new Event('open-quiz'))}
            className="flex-shrink-0 rounded-full px-8 py-5 font-semibold text-sm shadow-lg hover:scale-105 transition-transform"
            style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}
          >
            {cta} →
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── FOUNDER (S5) ───────────────────────────────────── */
function FounderSection() {
  return (
    <section id="about" className="py-24 relative" style={{ backgroundColor: '#F2EBF8' }}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <div className="relative lg:sticky lg:top-28">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/30">
                <img src="/images/rafi.jpeg" alt="Rafi M — Founder of MindFarm Inc." className="w-full h-[520px] object-cover object-top" loading="lazy" />
              </div>
              <div className="mt-6 rounded-xl p-4 text-center font-semibold text-white" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                BAMBA &amp; Breathworks UK Accredited
              </div>
              <p className="text-center text-sm mt-3 text-gray-500">
                Student of Yongey Mingyur Rinpoche · Only BAMBA-accredited Breathworks UK Teacher Trainer in India
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#703DA0' }}>The Founder</p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-snug" style={{ color: '#703DA0' }}>
                I was the person no one could see was struggling.
              </h2>
              <p className="text-gray-700 leading-relaxed">
                For twenty years I built a career that looked like everything it was supposed to be. Titles. Recognition. New markets. Bigger roles across Asia and Africa. Externally — success. Internally — quietly terrified. Not of failure. Of the gap between who I appeared to be and what I was actually feeling becoming visible to someone who mattered.
              </p>
              <p className="leading-relaxed italic font-medium" style={{ color: '#703DA0' }}>
                In 2005, my body made the argument my mind had been refusing to hear. A panic attack. Not metaphorical.
              </p>
              <p className="text-gray-700 leading-relaxed">
                What followed wasn&apos;t a clean recovery. It was seventeen years of learning — through Yongey Mingyur Rinpoche, through Breathworks UK — that the mind is not a fixed thing. That what I needed could have been taught.
              </p>
              <p className="font-semibold leading-relaxed" style={{ color: '#1C1C2E' }}>
                MindFarm exists because the version of me that needed this is in your organisation right now.
              </p>
              <p className="text-xl italic font-bold leading-relaxed" style={{ color: '#703DA0' }}>
                &ldquo;And they are very good at making sure no one can tell.&rdquo;
              </p>
              <div className="pt-2 space-y-2 text-sm text-gray-500">
                <p>25 years across TATA, Samsung, SABMiller, LG, Hitachi</p>
                <p>Founder, MindFarm Inc. · rafi@mindfarminc.com</p>
              </div>
              <a href="#contact">
                <Button className="rounded-full px-8 py-5 font-semibold mt-4" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                  Read Rafi&apos;s full story →
                </Button>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── PROGRAMMES (S6) ────────────────────────────────── */
function ProgramsSection() {
  const programs = [
    {
      num: '01',
      badge: 'ENTRY · 90 min',
      name: 'Taming the Monkey Mind',
      audience: 'Anyone. Any level.',
      desc: 'Your first step to owning the room. One awareness shift. Usable the same day.',
      detail: 'The ideal low-risk first step. Participants leave with one breathing tool and one awareness anchor they can use the same day.',
      cta: 'Book a session →',
      accentColor: '#1A6B6B',
      bgColor: '#E8F5F5',
    },
    {
      num: '02',
      badge: 'CORE PROGRAMME · 8 Weeks',
      name: 'MIND® Athlete Programme',
      audience: 'Emerging Leaders',
      desc: 'The promotion I have earned. The salary I truly deserve. The leader my team follows.',
      detail: '8 weeks · Online · Cohort of 10–12 · 20+ hours live teaching. Curriculum: Wk 1–2 Awareness · Wk 3–4 Regulation & Presence · Wk 5–6 Self Compassion · Wk 7–8 Resilience',
      cta: 'Join the next cohort →',
      accentColor: '#703DA0',
      bgColor: '#F2EBF8',
      featured: true,
    },
    {
      num: '03',
      badge: 'EXECUTIVE · 1:1',
      name: '1:1 MIND® Athlete Coaching',
      audience: 'CXO & Senior Leaders',
      desc: 'Leadership that shapes my organisation. Decisions I trust under pressure.',
      detail: 'A personalised Mental Fitness practice built around the individual leader\'s specific pressures, patterns and aspirations. Not a template — a bespoke operating system.',
      cta: 'Enquire →',
      accentColor: '#C9A227',
      bgColor: '#FDF8E8',
    },
  ];

  return (
    <section id="programs" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#703DA0' }}>A curriculum, not a catalogue.</h2>
            <p className="text-lg text-gray-600">Each offering is a step on the same journey — building Mental Fitness from first encounter to lasting leadership.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col ${p.featured ? 'ring-2' : ''}`} style={{ backgroundColor: p.bgColor, ...(p.featured ? { ringColor: p.accentColor } : {}) }}>
                {/* Header bar */}
                <div className="px-6 py-4" style={{ backgroundColor: p.accentColor }}>
                  <span className="text-white/80 text-xs font-bold uppercase tracking-widest block mb-1">{p.badge}</span>
                  <span className="text-white text-2xl font-bold">{p.num}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2" style={{ color: p.accentColor }}>{p.name}</h3>
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 text-white" style={{ backgroundColor: p.accentColor }}>
                    {p.audience}
                  </div>
                  <p className="font-semibold text-sm mb-3" style={{ color: '#1C1C2E' }}>{p.desc}</p>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{p.detail}</p>
                  <a href="#contact" className="block mt-6">
                    <Button className="w-full rounded-full font-semibold" style={{ backgroundColor: p.accentColor, color: 'white' }}>
                      {p.cta}
                    </Button>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <div className="text-center mt-10">
            <a href="#contact">
              <Button variant="outline" className="rounded-full px-8 py-5 border-[#703DA0] text-[#703DA0] hover:bg-purple-50">
                Explore all programmes →
              </Button>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── THE SCIENCE (S7) ───────────────────────────────── */
function ScienceSection() {
  const cards = [
    {
      title: 'The brain can change.',
      body: '8 weeks of Mental Fitness practice produces measurable changes in the prefrontal cortex — the seat of decision-making, focus and emotional regulation.',
      citation: 'Hölzel et al. (2011), Psychiatry Research: Neuroimaging — Massachusetts General Hospital / Harvard Medical School',
      color: '#703DA0',
    },
    {
      title: 'Stress is manageable.',
      body: 'Breath-based awareness practices directly modulate the autonomic nervous system — reducing cortisol, improving heart rate variability and restoring cognitive bandwidth.',
      citation: 'Cusens, Duggan, Thorne & Burch (2010), Clinical Psychology & Psychotherapy — Breathworks UK MBPM Programme',
      color: '#1A6B6B',
    },
    {
      title: 'Consistency compounds.',
      body: 'Mental fitness gains are built through daily micro practices — not single events. 10 minutes a day consistently outperforms a one-day retreat.',
      citation: 'Kabat-Zinn, J. (1990, rev. 2013), Full Catastrophe Living — University of Massachusetts Medical Center',
      color: '#E07B54',
    },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: '#F8F6FC' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12" style={{ color: '#1C1C2E' }}>
            Why it works — the science in plain language.
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm h-full flex flex-col">
                <div className="h-2" style={{ backgroundColor: c.color }} />
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-4" style={{ color: c.color }}>{c.title}</h3>
                  <p className="text-gray-700 leading-relaxed text-sm flex-1">{c.body}</p>
                  <p className="text-xs italic text-gray-400 mt-6 leading-relaxed">{c.citation}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── TESTIMONIALS (S8) ──────────────────────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      text: 'Joining the 8 week program was a valuable experience for managing stress. I would like to see Rafi sharing these learnings with more people. He has the capability of being a great Corporate trainer.',
      name: 'Zafar',
      role: 'Senior Banking Professional',
    },
    {
      text: 'Rafi was very good and he was able to deliver the course in a really excellent manner. He really knows his stuff and comes across as a master of Mindfulness.',
      name: 'Tanul',
      role: 'Creative Professional',
    },
    {
      text: 'I learnt the basics of mindfulness and the ability to use the breath to come back to whenever I\'m in a stressful situation. Rafi has been a wonderful teacher and mentor.',
      name: 'Arundhati',
      role: 'Journalist',
    },
    {
      text: 'Rafi was competent in communicating the material and well prepared for the sessions.',
      name: 'Jyotsna',
      role: 'Development Professional',
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative" style={{ backgroundColor: '#3D1060' }}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">In their own words.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="rounded-2xl p-6 h-full flex flex-col" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <Quote className="w-8 h-8 mb-4 opacity-60" style={{ color: '#C9A227' }} />
                <p className="text-purple-100 leading-relaxed text-sm italic flex-1">{t.text}</p>
                <div className="mt-6 pt-4 border-t border-white/20">
                  <p className="font-bold" style={{ color: '#C9A227' }}>{t.name}</p>
                  <p className="text-xs text-purple-300 mt-0.5">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <div className="text-center mt-10">
            <a href="#contact">
              <Button size="lg" className="rounded-full px-8 py-5 font-semibold" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
                Start your journey →
              </Button>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FINAL CTA (S9) ─────────────────────────────────── */
function FinalCTASection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#3D1060' }}>
      {/* Gold left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: '#C9A227' }} />
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Start with 90 minutes.
          </h2>
          <p className="text-purple-200 text-lg leading-relaxed mb-4">
            One session. Minimal commitment. Let your people experience it — and let the results make the case for what comes next.
          </p>
          <p className="text-sm text-purple-300 mb-2">
            Taster → MIND® Athlete Programme → Executive Coaching
          </p>
          <p className="italic text-purple-300 mb-10">A journey that builds. A skill that lasts.</p>
          <a href="#contact">
            <Button size="lg" className="rounded-full px-10 py-6 text-base font-semibold shadow-lg" style={{ backgroundColor: '#C9A227', color: '#1C1C2E' }}>
              Book the 90-minute session →
            </Button>
          </a>
          <div className="mt-8 text-sm text-purple-400 space-y-1">
            <p>rafi@mindfarminc.com · +91 9717397595</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: 'Is this therapy?', a: 'No. MindFarm is Mental Fitness training — not clinical, not therapeutic, and not a substitute for mental health support. Think of it as precision conditioning: the way elite athletes train the body, we train the mind for leadership performance.' },
    { q: 'How is this different from wellness workshops?', a: 'Wellness workshops provide relief. MindFarm builds capacity. A one-day session is forgotten by Friday. The MIND® Athlete Programme is an 8-week curriculum that builds a lasting skill — the same way physical training works.' },
    { q: 'How is this different from an executive coach?', a: 'Coaching addresses what you do — strategy, behaviours, decisions. MindFarm addresses the inner state you\'re operating from when you do it. Both are valuable, but they work at different levels.' },
    { q: 'Do I need to commit to the 8 weeks upfront?', a: 'No. Start with the 90-minute Taming the Monkey Mind taster and decide from there. Most participants who do the taster choose to continue — not because they\'re pushed to, but because they feel the difference.' },
    { q: 'Is this virtual or in-person?', a: 'Both. The standard cohort is delivered virtually — accessible to distributed teams. In-person sessions are available for organisations who prefer an immersive format.' },
    { q: 'What does MindFarm Inc. provide for HR reporting?', a: 'Everything. MindFarm provides all measurement tools — validated wellbeing assessments before and after the programme, weekly practice tracking, and an HR-ready summary report. Zero overhead for your team.' },
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          <Reveal className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703DA0] mb-4">Common Questions</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1C1C2E' }}>
                Questions we hear first.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Straight answers. No wellness-speak.
              </p>
              <a href="#contact"><Button className="rounded-full px-6 text-white" style={{ backgroundColor: '#703DA0' }}>Still have questions? <ArrowRight className="ml-2 w-4 h-4" /></Button></a>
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
                    <span className="font-semibold pr-4" style={{ color: '#1C1C2E' }}>{faq.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${openIndex === i ? 'bg-[#703DA0] text-white' : 'bg-purple-100 text-[#703DA0]'}`}>
                      {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed text-sm">{faq.a}</div>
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
    <section id="contact" className="py-24 relative" style={{ backgroundColor: '#F8F6FC' }}>

      {/* Success Modal */}
      <Dialog open={showModal} onOpenChange={(open) => { setShowModal(open); if (!open) setStatus('idle'); }}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader className="items-center">
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-xl">Thank You!</DialogTitle>
            <DialogDescription className="text-base text-gray-600 pt-2">
              We respond within 24 hours. No sales calls unless you ask for one.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => { setShowModal(false); setStatus('idle'); }} className="mt-4 text-white rounded-full" style={{ backgroundColor: '#703DA0' }}>Got it</Button>
        </DialogContent>
      </Dialog>

      {/* Both-Failed Modal — WhatsApp fallback */}
      <Dialog open={showFailModal} onOpenChange={setShowFailModal}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader className="items-center">
            <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Activity className="w-8 h-8 text-orange-600" />
            </div>
            <DialogTitle className="text-xl">We Hit a Snag</DialogTitle>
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
              <p className="text-sm font-semibold uppercase tracking-widest text-[#703DA0]">Start Here</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#1C1C2E' }}>
                Start with 90 minutes.
              </h2>
              <p className="text-gray-600 leading-relaxed">
                One session. Minimal commitment. Let your people experience it — and let the results make the case for what comes next.
              </p>
              <div className="space-y-5 pt-2">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: 'Email', val: 'rafi@mindfarminc.com' },
                  { icon: <Phone className="w-5 h-5" />, label: 'Phone', val: '+91 9717397595' },
                  { icon: <MapPin className="w-5 h-5" />, label: 'Availability', val: 'Online & in-person · India-wide' },
                ].map((d, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-[#703DA0] flex-shrink-0">{d.icon}</div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{d.label}</p>
                      <p className="text-sm font-medium" style={{ color: '#1C1C2E' }}>{d.val}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 italic">We respond within 24 hours. No sales calls unless you ask for one.</p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Send an Enquiry</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                      <Input required placeholder="Your name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703DA0] focus:ring-[#703DA0]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Organisation</label>
                      <Input placeholder="Your company" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703DA0] focus:ring-[#703DA0]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                    <Input placeholder="e.g. HR Director, Senior Manager" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703DA0] focus:ring-[#703DA0]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <Input type="email" required placeholder="you@yourcompany.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="rounded-xl border-purple-200 focus:border-[#703DA0] focus:ring-[#703DA0]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">I&apos;m interested in</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#703DA0] focus:ring-1 focus:ring-[#703DA0] bg-white text-gray-700"
                    >
                      <option value="">Select a programme...</option>
                      <option>Taming the Monkey Mind — 90 min Taster</option>
                      <option>MIND® Athlete Programme — 8 Weeks</option>
                      <option>1:1 MIND® Athlete Coaching</option>
                      <option>Not sure yet — let&apos;s talk</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message (optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your team or situation..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm focus:outline-none focus:border-[#703DA0] focus:ring-1 focus:ring-[#703DA0] resize-none"
                    />
                  </div>
                  <Button type="submit" disabled={status === 'sending'} className="w-full text-[#1C1C2E] font-semibold rounded-full py-6 text-sm shadow-lg" style={{ backgroundColor: '#C9A227' }}>
                    {status === 'sending' ? 'Sending...' : status === 'error' ? 'Something went wrong. Try again.' : <>Book the taster → </>}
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
    <footer style={{ backgroundColor: '#1C1C2E' }} className="text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"><img src="/images/logo.png" alt="MindFarm Inc. logo" className="w-full h-full object-cover" /></div>
              <span className="text-xl font-bold text-[#703DA0]">MindFarm Inc.</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-2">
              The Mental Fitness Gym.
            </p>
            <p className="text-sm mb-4" style={{ color: '#C9A227', fontFamily: 'Comfortaa, cursive' }}>Mindfulness Within. Limitless Beyond.</p>
            <p className="text-gray-500 text-sm">rafi@mindfarminc.com</p>
            <p className="text-gray-500 text-sm">+91 9717397595</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Programmes</h4>
            <ul className="space-y-3">
              <li><a href="#monkey-mind" className="text-gray-400 hover:text-white text-sm transition-colors">Taming the Monkey Mind</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">MIND® Athlete Programme</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white text-sm transition-colors">1:1 MIND® Athlete Coaching</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">About Rafi</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">Start Here</a></li>
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-gray-800" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} MindFarm Inc. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Mental Fitness is not a personality trait. It is a learnable, trainable, teachable skill.</p>
        </div>
      </div>
    </footer>
  );
}

/* ── WHATSAPP FLOATING BUTTON ──────────────────────── */
function WhatsAppButton() {
  const phone = '919717397595';
  const message = encodeURIComponent('Hi Rafi, I am interested in learning more about MindFarm.');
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
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.376L1.056 31.2l6.012-1.97A15.91 15.91 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.34 22.614c-.39 1.1-2.278 2.106-3.178 2.174-.9.068-1.736.404-5.852-1.218-4.962-1.952-8.102-7.028-8.348-7.354-.244-.326-2.002-2.664-2.002-5.082s1.266-3.604 1.716-4.098c.45-.494.982-.618 1.31-.618.326 0 .654.002.94.018.302.014.708-.114 1.108.846.404.974 1.374 3.358 1.496 3.604.122.244.204.53.04.856-.162.326-.244.53-.488.816-.244.286-.514.64-.734.858-.244.244-.498.51-.214.998.286.49 1.27 2.094 2.726 3.392 1.872 1.668 3.45 2.184 3.938 2.428.49.244.776.204 1.062-.122.286-.326 1.226-1.43 1.552-1.924.326-.494.654-.408 1.1-.244.45.164 2.83 1.336 3.316 1.58.488.244.814.366.936.568.122.204.122 1.166-.268 2.266z"/>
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
      <DataStatsSection />
      <MonkeyMindSection />
      <MentalFitnessQuiz />
      <GapSection />
      <WhatMindFarmIsSection />
      <WhoIsForSection />
      <QuizCTAStrip
        heading="Does this sound like you or your team?"
        sub="5 questions · 2 minutes · Your personalised Mental Fitness score"
        cta="Take the free quiz"
      />
      <FounderSection />
      <ProgramsSection />
      <ScienceSection />
      <TestimonialsSection />
      <QuizCTAStrip
        heading="What's your Mental Fitness score?"
        sub="Find out in 2 minutes — then we'll show you exactly where to start."
        cta="Get my score"
      />
      <FinalCTASection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
