import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Flame,
  Music,
  Hash,
  Globe,
  Clapperboard,
  Trophy,
  Newspaper,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  Filter,
} from 'lucide-react';
import toast from 'react-hot-toast';

const trendCategories = [
  { id: 'all', label: 'All Trends', icon: Flame },
  { id: 'entertainment', label: 'Entertainment', icon: Clapperboard },
  { id: 'sports', label: 'Sports', icon: Trophy },
  { id: 'news', label: 'News & Politics', icon: Newspaper },
  { id: 'pop-culture', label: 'Pop Culture', icon: Globe },
];

const mockTrends = [
  { id: 1, title: 'IPL 2026 Auction Reactions', category: 'sports', heat: 98, timeAgo: '2h ago', description: 'Creators are reacting to surprise picks in IPL auction. Great for reaction/POV content.', suggestedFormats: ['Reaction', 'POV', 'Meme'], relatedAudios: ['Auction Hammer Sound', 'Shocked Face Audio'] },
  { id: 2, title: 'AI Tools for Students', category: 'entertainment', heat: 94, timeAgo: '4h ago', description: 'Trending topic: students discovering AI tools. Education + tech crossover content performing well.', suggestedFormats: ['Listicle', 'Tutorial', 'Comparison'], relatedAudios: ['Tech Beat', 'Mind Blown Audio'] },
  { id: 3, title: 'Budget 2026 Memes', category: 'news', heat: 91, timeAgo: '6h ago', description: 'Finance memes exploding after budget announcements. Tax and savings content is viral.', suggestedFormats: ['Meme', 'Explainer', 'Reaction'], relatedAudios: ['News Alert Sound', 'Money Counter Audio'] },
  { id: 4, title: 'Valentine\'s Day Content Wave', category: 'pop-culture', heat: 89, timeAgo: '1d ago', description: 'Couple content, anti-valentine memes, and creative love stories trending across platforms.', suggestedFormats: ['Storytelling', 'Meme', 'POV'], relatedAudios: ['Love Song Remix', 'Heartbreak Audio'] },
  { id: 5, title: 'College Fest Season', category: 'entertainment', heat: 87, timeAgo: '3h ago', description: 'Cultural fest promos and aftermovies getting massive engagement. Behind-the-scenes content is king.', suggestedFormats: ['BTS', 'Montage', 'Day-in-life'], relatedAudios: ['Festival Beat Drop', 'Hype Audio'] },
  { id: 6, title: 'Board Exam Prep Hacks', category: 'entertainment', heat: 85, timeAgo: '5h ago', description: 'Students sharing study hacks and motivation. Relatable content for exam season.', suggestedFormats: ['Tips', 'Relatable', 'Motivation'], relatedAudios: ['Study Lo-fi Beat', 'Motivation Speech'] },
  { id: 7, title: 'Startup Funding News', category: 'news', heat: 82, timeAgo: '8h ago', description: 'New startup unicorns making headlines. Great for business and entrepreneurship content.', suggestedFormats: ['News Update', 'Analysis', 'Reaction'], relatedAudios: ['Business Beat', 'Breaking News Sound'] },
  { id: 8, title: 'Gym Transformation Challenge', category: 'sports', heat: 80, timeAgo: '12h ago', description: '30-day transformation content trending. Before/after format getting huge engagement.', suggestedFormats: ['Transformation', 'Day-in-life', 'Tutorial'], relatedAudios: ['Workout Music', 'Glow Up Sound'] },
];

const mockTrendingAudios = [
  { id: 1, name: 'Metamorphosis - Interworld', mood: 'Hype / Energy', uses: '2.3M', growth: '+340%', niche: ['Dance', 'Fitness', 'Edits'] },
  { id: 2, name: 'Aesthetic Piano Beat', mood: 'Calm / Cinematic', uses: '1.8M', growth: '+210%', niche: ['Photography', 'Art', 'Travel'] },
  { id: 3, name: 'Funny Dialogue - "Ye Kya Ho Raha Hai"', mood: 'Comedy', uses: '4.1M', growth: '+520%', niche: ['Meme', 'Reaction', 'Relatable'] },
  { id: 4, name: 'Motivational VO - "One Day or Day One"', mood: 'Inspirational', uses: '890K', growth: '+180%', niche: ['Business', 'Fitness', 'Education'] },
  { id: 5, name: 'Lo-fi Study Beat', mood: 'Focus / Chill', uses: '1.2M', growth: '+150%', niche: ['Education', 'Study', 'Productivity'] },
  { id: 6, name: 'Trending Bollywood Remix', mood: 'Party / Fun', uses: '5.6M', growth: '+680%', niche: ['Dance', 'Entertainment', 'Celebration'] },
];

export default function TrendsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('trends'); // trends | audios | hashtags
  const [hashtagInput, setHashtagInput] = useState('');
  const [generatedHashtags, setGeneratedHashtags] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const filteredTrends = activeCategory === 'all'
    ? mockTrends
    : mockTrends.filter((t) => t.category === activeCategory);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const generateHashtags = () => {
    if (!hashtagInput.trim()) return;
    setGeneratedHashtags({
      primary: ['#photographyclub', '#induction', '#college', '#joinus', '#creative'],
      trending: ['#reelsinstagram', '#viralreels', '#trending2026', '#explore', '#foryou'],
      niche: ['#photographylovers', '#dslrphotography', '#campuslife', '#clublife', '#studentcreator'],
      longtail: ['#photographyclubinduction', '#collegeclubs2026', '#joinphotographyclub'],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">Trend Radar</h1>
        <p className="section-subheading">
          Daily trends, trending audios, and hashtag intelligence
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2">
        {[
          { id: 'trends', label: 'Daily Trends', icon: TrendingUp },
          { id: 'audios', label: 'Trending Audios', icon: Music },
          { id: 'hashtags', label: 'Hashtag Engine', icon: Hash },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`chip flex items-center gap-1.5 ${
              activeTab === tab.id ? 'chip-active' : 'chip-inactive'
            }`}
          >
            <tab.icon className="w-3 h-3" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Daily Trends */}
      {activeTab === 'trends' && (
        <div className="space-y-4">
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {trendCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`chip flex items-center gap-1.5 whitespace-nowrap ${
                  activeCategory === cat.id ? 'chip-active' : 'chip-inactive'
                }`}
              >
                <cat.icon className="w-3 h-3" />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Trend Cards */}
          <div className="space-y-3">
            {filteredTrends.map((trend, i) => (
              <motion.div
                key={trend.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5 hover:border-brand-500/30 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-white">{trend.title}</h3>
                      <div className="flex items-center gap-1">
                        <Flame className="w-3 h-3 text-accent-orange" />
                        <span className="text-xs font-mono text-accent-orange">{trend.heat}%</span>
                      </div>
                    </div>
                    <p className="text-sm text-dark-400 mb-3">{trend.description}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-dark-500 uppercase">Formats:</span>
                        {trend.suggestedFormats.map((f, j) => (
                          <span key={j} className="text-[10px] bg-brand-600/10 text-brand-400 px-1.5 py-0.5 rounded">{f}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Music className="w-3 h-3 text-dark-500" />
                        <span className="text-[10px] text-dark-500">{trend.relatedAudios[0]}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0 ml-4">
                    <span className="text-[10px] text-dark-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {trend.timeAgo}
                    </span>
                    <button className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
                      Use <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Trending Audios */}
      {activeTab === 'audios' && (
        <div className="space-y-3">
          {mockTrendingAudios.map((audio, i) => (
            <motion.div
              key={audio.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-5 hover:border-brand-500/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-pink/20 to-accent-violet/20 flex items-center justify-center">
                    <Music className="w-5 h-5 text-accent-pink" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{audio.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[11px] text-dark-500">Mood: {audio.mood}</span>
                      <span className="text-[11px] text-dark-500">{audio.uses} uses</span>
                      <span className="text-[11px] text-accent-green font-mono">{audio.growth}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 max-w-[200px] justify-end">
                  {audio.niche.map((n, j) => (
                    <span key={j} className="text-[10px] bg-dark-800 text-dark-400 px-1.5 py-0.5 rounded border border-dark-700">{n}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Hashtag Engine */}
      {activeTab === 'hashtags' && (
        <div className="space-y-5">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-dark-300 mb-3">Generate Hashtags</h3>
            <div className="flex gap-3">
              <input
                value={hashtagInput}
                onChange={(e) => setHashtagInput(e.target.value)}
                placeholder="Describe your reel content..."
                className="input-field flex-1 text-sm"
                onKeyDown={(e) => e.key === 'Enter' && generateHashtags()}
              />
              <button onClick={generateHashtags} className="btn-primary !px-5 text-sm">
                Generate
              </button>
            </div>
          </div>

          {generatedHashtags && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {Object.entries(generatedHashtags).map(([group, tags]) => (
                <div key={group} className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-dark-300 uppercase tracking-wider capitalize">{group} Hashtags</span>
                    <button
                      onClick={() => handleCopy(tags.join(' '), group)}
                      className="text-dark-500 hover:text-white"
                    >
                      {copiedField === group ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, j) => (
                      <span key={j} className="text-xs text-brand-400 bg-brand-600/10 px-2 py-1 rounded-md cursor-pointer hover:bg-brand-600/20 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
