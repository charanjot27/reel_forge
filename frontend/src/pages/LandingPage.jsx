import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  TrendingUp,
  FileText,
  Music,
  Hash,
  Image,
  Users,
  Radar,
  ArrowRight,
  CheckCircle,
  Play,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Curated Reel Feed',
    description: 'Get 15-20 niche-matched viral reels instantly based on your category and intent.',
    color: 'from-brand-500 to-brand-400',
  },
  {
    icon: FileText,
    title: 'AI Script Generator',
    description: 'LLM-powered scripts in POV, dialogue, cinematic, and meme formats aligned to viral references.',
    color: 'from-accent-violet to-brand-400',
  },
  {
    icon: Music,
    title: 'Trending Audio Match',
    description: 'Audio suggestions fitted to your reel format, emotion, and niche for maximum retention.',
    color: 'from-accent-pink to-accent-orange',
  },
  {
    icon: Hash,
    title: 'Hashtag Engine',
    description: 'SEO-style hashtags based on trending keywords, platform signals, and niche matching.',
    color: 'from-accent-green to-accent-cyan',
  },
  {
    icon: Image,
    title: 'Thumbnail Ideas',
    description: 'High-contrast, story-driven thumbnail concepts inspired by top creator strategies.',
    color: 'from-accent-orange to-accent-pink',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Save ideas, edit scripts, comment, and iterate content together with your team.',
    color: 'from-accent-cyan to-brand-400',
  },
  {
    icon: Radar,
    title: 'Trend Radar',
    description: 'Daily trend feed across entertainment, geopolitics, pop culture, and sports.',
    color: 'from-brand-400 to-accent-violet',
  },
  {
    icon: Sparkles,
    title: 'Personalized Learning',
    description: 'Reinforcement-based system that improves recommendations from your behavior.',
    color: 'from-accent-violet to-accent-pink',
  },
];

const steps = [
  { num: '01', title: 'Select Category', desc: 'Pick your niche and subcategory (Photography Club, Finance, Startup, etc.)' },
  { num: '02', title: 'Enter Your Intent', desc: '"Photography club induction announcement" or "Startup launch hype reel"' },
  { num: '03', title: 'Get Curated Reels', desc: 'Semantic matching returns 15-20 best viral references for your context' },
  { num: '04', title: 'Generate & Execute', desc: 'Get scripts, audios, hashtags, thumbnails - everything to shoot immediately' },
];

const painPoints = [
  'Hours scrolling for inspiration',
  'Saving random, irrelevant reels',
  'Missing trends after they peak',
  'Creative burnout & idea fatigue',
  'Using 5-6 disconnected tools',
  'Inconsistent posting schedule',
];

const pricing = [
  {
    name: 'Free',
    price: '0',
    features: ['5 daily inspirations', '3 script generations', 'Basic hashtags', 'Community access'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '199',
    period: '/month',
    features: ['Unlimited inspirations', 'Unlimited scripts', 'Trending audio match', 'Hashtag engine', 'Thumbnail ideas', 'Priority support'],
    cta: 'Upgrade to Pro',
    highlight: true,
  },
  {
    name: 'Team',
    price: '499',
    period: '/month',
    features: ['Everything in Pro', 'Team collaboration', 'Shared workspace', 'Admin dashboard', 'Custom categories', 'API access'],
    cta: 'Start Team Plan',
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-violet flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">HookLab</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-dark-300 hover:text-white transition-colors">
              Log in
            </Link>
            <Link to="/signup" className="btn-primary text-sm !px-5 !py-2.5">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600/10 border border-brand-600/30 text-brand-400 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              Context-to-Inspiration Trend Engine
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
              Stop Scrolling.
              <br />
              <span className="gradient-text">Start Creating.</span>
            </h1>
            <p className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              HookLab converts your context into curated viral references and ready-to-shoot content.
              Scripts, audios, hashtags, thumbnails — all matched to your niche.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary text-base flex items-center gap-2">
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="btn-secondary text-base flex items-center gap-2">
                <Play className="w-4 h-4" /> Watch Demo
              </button>
            </div>
          </motion.div>

          {/* Hero visual - pipeline mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 glass-card p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {steps.map((step, i) => (
                <div key={i} className="text-left p-4 rounded-xl bg-dark-800/50">
                  <span className="text-brand-500 text-xs font-mono font-bold">{step.num}</span>
                  <h4 className="text-sm font-semibold text-white mt-1">{step.title}</h4>
                  <p className="text-xs text-dark-500 mt-1">{step.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 px-6 border-t border-dark-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Problem Every Creator Faces</h2>
            <p className="text-dark-400 max-w-xl mx-auto">
              Before shooting a single reel, creators waste hours on manual trend hunting.
              This isn't creativity — it's exhausting busywork.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {painPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20"
              >
                <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-sm text-dark-300">{point}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-dark-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need. <span className="gradient-text">One Platform.</span>
            </h2>
            <p className="text-dark-400 max-w-xl mx-auto">
              From trend discovery to execution — HookLab replaces 5-6 tools with one intelligent engine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-6 hover:border-brand-500/30 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 border-t border-dark-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-dark-400">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`p-8 rounded-2xl border ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-brand-600/10 to-dark-900 border-brand-500/50 shadow-xl shadow-brand-600/10'
                    : 'bg-dark-900 border-dark-700'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-brand-600 text-white rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="mt-3 mb-6">
                  <span className="text-4xl font-extrabold">&#x20B9;{plan.price}</span>
                  {plan.period && <span className="text-dark-500 text-sm">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-dark-300">
                      <CheckCircle className="w-4 h-4 text-accent-green shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlight ? 'btn-primary w-full' : 'btn-secondary w-full'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-dark-800/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Ready to Convert <span className="gradient-text">Context into Content?</span>
          </h2>
          <p className="text-dark-400 text-lg mb-10">
            Join creators who stopped scrolling and started shipping viral reels consistently.
          </p>
          <Link to="/signup" className="btn-primary text-lg inline-flex items-center gap-2">
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-800/50 py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-dark-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-brand-500" />
            <span>HookLab</span>
          </div>
          <span>&copy; 2026 HookLab. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
