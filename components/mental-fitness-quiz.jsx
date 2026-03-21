'use client';

import { useState, useEffect } from 'react';
import { Brain, ArrowRight, Lock, RefreshCw, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const QUESTIONS = [
  {
    question: 'When life gets overwhelming, you usually\u2026',
    options: [
      { label: 'Take a breath and figure out next steps', value: 3 },
      { label: 'Push through but feel the pressure', value: 2 },
      { label: 'Shut down or avoid dealing with it', value: 1 },
    ],
  },
  {
    question: 'How often do you feel mentally drained by end of day?',
    options: [
      { label: 'Rarely', value: 3 },
      { label: 'A few times a week', value: 2 },
      { label: 'Almost every day', value: 1 },
    ],
  },
  {
    question: 'When things go wrong, how long does it take you to bounce back?',
    options: [
      { label: 'Hours', value: 3 },
      { label: 'A few days', value: 2 },
      { label: 'Weeks \u2014 it lingers', value: 1 },
    ],
  },
  {
    question: 'Do you have habits that genuinely restore your mental energy?',
    options: [
      { label: 'Yes, and I use them regularly', value: 3 },
      { label: 'I know what helps, but I\u2019m inconsistent', value: 2 },
      { label: 'Not really', value: 1 },
    ],
  },
  {
    question: 'How clear are you about what you want from life right now?',
    options: [
      { label: 'Pretty clear and working toward it', value: 3 },
      { label: 'Vague sense, still figuring it out', value: 2 },
      { label: 'Honestly, quite lost', value: 1 },
    ],
  },
];

const PROFILES = [
  {
    range: [13, 15],
    emoji: '\ud83c\udf3f',
    title: 'Mentally Strong',
    color: '#22c55e',
    bgClass: 'bg-green-50',
    borderClass: 'border-green-200',
    textClass: 'text-green-700',
    barClass: 'bg-green-500',
    description: 'Solid foundation, time to sharpen your edge.',
    cta: { label: 'Explore Our Programmes', href: '#programs' },
  },
  {
    range: [8, 12],
    emoji: '\ud83c\udf31',
    title: 'Finding Your Footing',
    color: '#e8860c',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    textClass: 'text-orange-700',
    barClass: 'bg-orange-500',
    description: 'Good awareness, needs structure and consistency.',
    cta: { label: 'Book a Free Discovery Call', href: '#contact' },
  },
  {
    range: [5, 7],
    emoji: '\ud83d\udd25',
    title: 'Time to Invest in Yourself',
    color: '#ef4444',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-200',
    textClass: 'text-red-700',
    barClass: 'bg-red-500',
    description: 'Your mind is asking for attention.',
    cta: {
      label: 'Talk to Us',
      href: 'https://wa.me/919717397595?text=Hi%20MindFarm%2C%20I%20just%20took%20the%20Mental%20Fitness%20Quiz%20and%20I%E2%80%99d%20like%20to%20learn%20more.',
      external: true,
    },
  },
];

function getScore(answers) {
  return answers.reduce((sum, a) => sum + a, 0);
}

function getProfile(score) {
  return PROFILES.find((p) => score >= p.range[0] && score <= p.range[1]);
}

const OPTION_LETTERS = ['A', 'B', 'C'];

export default function MentalFitnessQuiz() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState('intro');
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [leadData, setLeadData] = useState({ name: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-quiz', handler);
    return () => window.removeEventListener('open-quiz', handler);
  }, []);

  function reset() {
    setStep('intro');
    setAnswers([]);
    setSelected(null);
    setLeadData({ name: '', email: '' });
    setSubmitting(false);
    setAnimKey(0);
  }

  function handleOpenChange(isOpen) {
    setOpen(isOpen);
    if (!isOpen) reset();
  }

  function handleAnswer(value) {
    setSelected(value);
    setTimeout(() => {
      const newAnswers = [...answers, value];
      setAnswers(newAnswers);
      setSelected(null);
      if (newAnswers.length < 5) {
        setAnimKey((k) => k + 1);
        setStep(newAnswers.length);
      } else {
        setStep('lead-capture');
      }
    }, 400);
  }

  function handleLeadSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    // Fire-and-forget: don't block the UI waiting for the API
    const score = getScore(answers);
    fetch('/api/quiz-leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: leadData.name,
        email: leadData.email,
        score,
        profile: getProfile(score).title,
        answers: answers.map((a, i) => ({
          question: QUESTIONS[i].question,
          selected: QUESTIONS[i].options.find((o) => o.value === a)?.label,
          value: a,
        })),
      }),
    }).catch(() => {});
    // Show result immediately
    setTimeout(() => {
      setSubmitting(false);
      setStep('result');
    }, 800);
  }

  function handleCtaClick(cta) {
    setOpen(false);
    if (cta.external) {
      window.open(cta.href, '_blank', 'noopener');
    } else {
      setTimeout(() => {
        document.querySelector(cta.href)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }

  const questionIndex = typeof step === 'number' ? step : null;
  const score = answers.length === 5 ? getScore(answers) : 0;
  const profile = answers.length === 5 ? getProfile(score) : null;

  return (
    <>
      {/* Banner Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#703da0] via-[#562d80] to-[#703da0]" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/15 mb-6">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Comfortaa, cursive' }}>
            How Mentally Fit Are You?
          </h2>
          <p className="text-purple-200 text-lg mb-8">
            5 questions &middot; 2 minutes &middot; Find out where you stand
          </p>
          <Button
            size="lg"
            onClick={() => setOpen(true)}
            className="bg-[#e8860c] hover:bg-[#d07a0a] text-white rounded-full px-10 py-6 text-base shadow-lg shadow-orange-400/30 hover:shadow-orange-400/50 transition-all"
          >
            Start the Quiz <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Quiz Dialog */}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-xl w-[95vw] max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-2xl border-0">
          <DialogTitle className="sr-only">Mental Fitness Score Quiz</DialogTitle>

          {/* Intro */}
          {step === 'intro' && (
            <div className="p-8 sm:p-10 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-6">
                <Brain className="w-8 h-8 text-[#703da0]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Discover Your Mental Fitness Score
              </h3>
              <p className="text-gray-500 mb-8">
                5 questions &middot; 2 minutes &middot; Find out where you stand
              </p>
              <Button
                size="lg"
                onClick={() => { setStep(0); setAnimKey(0); }}
                className="bg-[#703da0] hover:bg-[#562d80] text-white rounded-full px-10 py-6 text-base transition-all"
              >
                Start Quiz <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}

          {/* Questions */}
          {questionIndex !== null && (
            <div className="p-6 sm:p-8">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">Question {questionIndex + 1} of 5</span>
                  <span className="text-sm font-medium text-[#703da0]">{Math.round(((questionIndex + 1) / 5) * 100)}%</span>
                </div>
                <Progress value={((questionIndex + 1) / 5) * 100} className="h-2.5 bg-purple-100" />
              </div>

              <div key={animKey} className="animate-slide-in-right">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Comfortaa, cursive' }}>
                  {QUESTIONS[questionIndex].question}
                </h3>

                <div className="space-y-3">
                  {QUESTIONS[questionIndex].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => selected === null && handleAnswer(option.value)}
                      disabled={selected !== null}
                      className={cn(
                        'w-full text-left p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 group',
                        selected === option.value
                          ? 'border-[#703da0] bg-purple-50 shadow-md'
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50',
                        selected !== null && selected !== option.value && 'opacity-50'
                      )}
                    >
                      <span className={cn(
                        'flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300',
                        selected === option.value
                          ? 'bg-[#703da0] text-white'
                          : 'bg-gray-100 text-gray-500 group-hover:bg-purple-100 group-hover:text-[#703da0]'
                      )}>
                        {OPTION_LETTERS[i]}
                      </span>
                      <span className={cn(
                        'text-sm sm:text-base transition-colors',
                        selected === option.value ? 'text-[#703da0] font-medium' : 'text-gray-700'
                      )}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Lead Capture */}
          {step === 'lead-capture' && (
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-100 mb-4">
                  <Lock className="w-6 h-6 text-[#703da0]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Comfortaa, cursive' }}>
                  Almost there!
                </h3>
                <p className="text-gray-500">Enter your details to unlock your score</p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Your name"
                    required
                    value={leadData.name}
                    onChange={(e) => setLeadData((d) => ({ ...d, name: e.target.value }))}
                    className="h-12 rounded-xl border-gray-200 focus:border-[#703da0] focus:ring-[#703da0]"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your email"
                    required
                    value={leadData.email}
                    onChange={(e) => setLeadData((d) => ({ ...d, email: e.target.value }))}
                    className="h-12 rounded-xl border-gray-200 focus:border-[#703da0] focus:ring-[#703da0]"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full bg-[#703da0] hover:bg-[#562d80] text-white rounded-full py-6 text-base transition-all"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" /> Calculating...
                    </>
                  ) : (
                    <>Reveal My Score <ArrowRight className="ml-2 w-5 h-5" /></>
                  )}
                </Button>
                <p className="text-xs text-gray-400 text-center pt-1">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            </div>
          )}

          {/* Result */}
          {step === 'result' && profile && (
            <div className="p-8 sm:p-10 text-center">
              <div className="text-5xl mb-4">{profile.emoji}</div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Comfortaa, cursive' }}>
                Your Score: {score}/15
              </h3>

              {/* Score Bar */}
              <div className="max-w-xs mx-auto my-6">
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={cn('h-full rounded-full animate-score-fill', profile.barClass)}
                    style={{ '--score-width': `${(score / 15) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1.5 text-xs text-gray-400">
                  <span>5</span>
                  <span>10</span>
                  <span>15</span>
                </div>
              </div>

              <div className={cn('inline-block rounded-full px-4 py-1.5 text-sm font-semibold mb-3', profile.bgClass, profile.textClass)}>
                {profile.title}
              </div>
              <p className="text-gray-600 mb-8">{profile.description}</p>

              <Button
                size="lg"
                onClick={() => handleCtaClick(profile.cta)}
                className="rounded-full px-10 py-6 text-base text-white transition-all shadow-lg"
                style={{ backgroundColor: profile.color }}
              >
                {profile.cta.label} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <button
                onClick={reset}
                className="flex items-center gap-2 mx-auto mt-6 text-sm text-gray-400 hover:text-[#703da0] transition-colors"
              >
                <RefreshCw className="w-4 h-4" /> Retake Quiz
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
