import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { useAppStore } from '../context/appStore';
import { motion } from 'framer-motion';
import {
  Compass,
  TrendingUp,
  FileText,
  Sparkles,
  ArrowRight,
  Flame,
  Zap,
  Target,
  Clock,
} from 'lucide-react';

const quickActions = [
  { icon: Compass, label: 'Explore Reels', desc: 'Find viral references for your niche', path: '/app/explore', color: 'from-brand-500 to-brand-400' },
  { icon: FileText, label: 'Generate Script', desc: 'AI scripts from trending formats', path: '/app/scripts', color: 'from-accent-violet to-brand-400' },
  { icon: TrendingUp, label: 'Trend Radar', desc: 'See what\'s trending right now', path: '/app/trends', color: 'from-accent-pink to-accent-orange' },
];

const stats = [
  { icon: Flame, label: 'Reels Explored', value: '0', color: 'text-accent-orange' },
  { icon: FileText, label: 'Scripts Generated', value: '0', color: 'text-accent-violet' },
  { icon: Target, label: 'Trends Caught', value: '0', color: 'text-accent-green' },
  { icon: Clock, label: 'Hours Saved', value: '0', color: 'text-accent-cyan' },
];

const categories = [
  { name: 'Photography', emoji: '📸', subcategories: ['Induction', 'Portfolio', 'Behind-the-scenes', 'Tutorial'] },
  { name: 'Finance', emoji: '💰', subcategories: ['Orientation', 'Tips & Tricks', 'Market Update', 'Personal Finance'] },
  { name: 'Business', emoji: '🚀', subcategories: ['Startup Launch', 'Product Demo', 'Testimonial', 'Announcement'] },
  { name: 'Dance', emoji: '💃', subcategories: ['Choreography', 'Challenge', 'Tutorial', 'Performance'] },
  { name: 'Tech', emoji: '💻', subcategories: ['Workshop Promo', 'Dev Tips', 'Tool Review', 'Hackathon'] },
  { name: 'Food', emoji: '🍕', subcategories: ['Recipe', 'Review', 'ASMR', 'Street Food'] },
  { name: 'Fitness', emoji: '💪', subcategories: ['Workout', 'Transformation', 'Motivation', 'Nutrition'] },
  { name: 'Education', emoji: '📚', subcategories: ['Study Tips', 'Course Promo', 'Explainer', 'Campus Life'] },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [hoveredCat, setHoveredCat] = useState(null);

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold"
        >
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Creator'}</span>
        </motion.h1>
        <p className="text-dark-400 mt-1">What viral content are we creating today?</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(action.path)}
            className="glass-card p-6 text-left hover:border-brand-500/40 transition-all duration-300 group"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-white mb-1">{action.label}</h3>
            <p className="text-sm text-dark-500">{action.desc}</p>
            <div className="flex items-center gap-1 mt-3 text-brand-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Go <ArrowRight className="w-3 h-3" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-5">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-dark-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Category Quick Start */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-brand-400" />
          <h2 className="section-heading text-xl">Quick Start by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onMouseEnter={() => setHoveredCat(i)}
              onMouseLeave={() => setHoveredCat(null)}
              onClick={() => navigate('/app/explore')}
              className="glass-card p-4 text-left hover:border-brand-500/40 transition-all duration-300 relative overflow-hidden"
            >
              <span className="text-2xl mb-2 block">{cat.emoji}</span>
              <h4 className="font-semibold text-sm text-white">{cat.name}</h4>
              <p className="text-[11px] text-dark-500 mt-1">
                {cat.subcategories.length} subcategories
              </p>
              {hoveredCat === i && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 space-y-1"
                >
                  {cat.subcategories.slice(0, 3).map((sub, j) => (
                    <span key={j} className="block text-[10px] text-dark-400">{sub}</span>
                  ))}
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Inspiration prompt */}
      <div className="glass-card p-6 bg-gradient-to-r from-brand-600/5 to-accent-violet/5 border-brand-600/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-violet flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">Quick Inspiration</h3>
            <p className="text-sm text-dark-400 mb-3">
              Describe what you want to create and get instant viral references
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder='e.g. "Photography club induction announcement with hype tone"'
                className="input-field flex-1 text-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    navigate('/app/explore');
                  }
                }}
              />
              <button
                onClick={() => navigate('/app/explore')}
                className="btn-primary !px-5 text-sm"
              >
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
