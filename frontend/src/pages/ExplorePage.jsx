import { useState } from 'react';
import { useAppStore } from '../context/appStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Sparkles,
  BookmarkPlus,
  Bookmark,
  ExternalLink,
  Heart,
  MessageCircle,
  Eye,
  Music,
  Filter,
  RotateCcw,
  ChevronRight,
  Play,
} from 'lucide-react';

const allCategories = [
  {
    id: 'photography', name: 'Photography', emoji: '📸',
    subcategories: ['Induction', 'Portfolio Showcase', 'Behind-the-scenes', 'Tutorial', 'Equipment Review'],
  },
  {
    id: 'finance', name: 'Finance', emoji: '💰',
    subcategories: ['Orientation', 'Investment Tips', 'Market Analysis', 'Personal Finance', 'Crypto Update'],
  },
  {
    id: 'business', name: 'Business', emoji: '🚀',
    subcategories: ['Startup Launch', 'Product Demo', 'Testimonial', 'Pitch Deck', 'Hiring Announcement'],
  },
  {
    id: 'dance', name: 'Dance', emoji: '💃',
    subcategories: ['Choreography', 'Challenge', 'Tutorial', 'Performance', 'Freestyle'],
  },
  {
    id: 'tech', name: 'Tech', emoji: '💻',
    subcategories: ['Workshop Promo', 'Dev Tips', 'Tool Review', 'Hackathon', 'Project Showcase'],
  },
  {
    id: 'food', name: 'Food', emoji: '🍕',
    subcategories: ['Recipe Reel', 'Restaurant Review', 'ASMR Cooking', 'Street Food', 'Meal Prep'],
  },
  {
    id: 'fitness', name: 'Fitness', emoji: '💪',
    subcategories: ['Workout Routine', 'Transformation', 'Motivation', 'Nutrition Tips', 'Yoga Flow'],
  },
  {
    id: 'education', name: 'Education', emoji: '📚',
    subcategories: ['Study Tips', 'Course Promo', 'Explainer', 'Campus Life', 'Exam Prep'],
  },
];

// Mock curated reels for demonstration
const mockReels = [
  { id: '1', thumbnail: '', caption: 'POV: When the new members walk into the photography club orientation and the cameras start clicking', likes: '45.2K', comments: '892', views: '230K', audio: 'Original Sound - @creator', format: 'POV', hashtags: ['#photographyclub', '#induction', '#college'], score: 0.95 },
  { id: '2', thumbnail: '', caption: 'This is how we welcome new members 🔥 Photography club edition', likes: '32.1K', comments: '654', views: '180K', audio: 'Trending Sound - Beat Drop', format: 'Montage', hashtags: ['#photography', '#clublife', '#orientation'], score: 0.92 },
  { id: '3', thumbnail: '', caption: 'Photography club said "We don\'t just take photos, we make memories" 📸', likes: '28.7K', comments: '423', views: '150K', audio: 'Cinematic Orchestra', format: 'Storytelling', hashtags: ['#photos', '#memories', '#club'], score: 0.89 },
  { id: '4', thumbnail: '', caption: 'Before vs After joining the photography club. The glow up is real.', likes: '56.3K', comments: '1.2K', views: '340K', audio: 'Glow Up Sound', format: 'Before/After', hashtags: ['#glowup', '#photography', '#skills'], score: 0.87 },
  { id: '5', thumbnail: '', caption: 'Day in the life of a photography club president during induction week', likes: '18.4K', comments: '312', views: '95K', audio: 'A Day In My Life', format: 'Day-in-life', hashtags: ['#dayinlife', '#president', '#club'], score: 0.85 },
  { id: '6', thumbnail: '', caption: 'The faces when we show freshers what they\'ll learn this semester', likes: '22.9K', comments: '445', views: '120K', audio: 'Reaction Sound', format: 'Reaction', hashtags: ['#freshers', '#photography', '#skills'], score: 0.83 },
  { id: '7', thumbnail: '', caption: 'Every photography club has THAT one member who... 😂', likes: '67.8K', comments: '2.3K', views: '450K', audio: 'Funny Meme Audio', format: 'Meme', hashtags: ['#relatable', '#photographymemes', '#funny'], score: 0.81 },
  { id: '8', thumbnail: '', caption: '5 reasons why you NEED to join the photography club right now', likes: '15.6K', comments: '234', views: '78K', audio: 'Educational Beat', format: 'Listicle', hashtags: ['#tips', '#joinus', '#photography'], score: 0.79 },
  { id: '9', thumbnail: '', caption: 'POV: You just got selected for the photography club\'s exhibition team', likes: '41.2K', comments: '789', views: '210K', audio: 'Celebration Sound', format: 'POV', hashtags: ['#selected', '#exhibition', '#proud'], score: 0.77 },
  { id: '10', thumbnail: '', caption: 'The club that turns beginners into award-winning photographers', likes: '34.5K', comments: '567', views: '190K', audio: 'Motivational Speech', format: 'Transformation', hashtags: ['#beginner', '#pro', '#journey'], score: 0.75 },
  { id: '11', thumbnail: '', caption: 'What people think photography club does vs what we actually do', likes: '52.1K', comments: '1.8K', views: '320K', audio: 'Expectation vs Reality', format: 'Expectation/Reality', hashtags: ['#expectation', '#reality', '#photography'], score: 0.73 },
  { id: '12', thumbnail: '', caption: 'Stop scrolling! Photography club registrations open NOW 📸🔥', likes: '25.3K', comments: '890', views: '140K', audio: 'Alert Sound', format: 'CTA', hashtags: ['#registration', '#open', '#joinnow'], score: 0.71 },
];

export default function ExplorePage() {
  const {
    selectedCategory, setCategory,
    selectedSubcategory, setSubcategory,
    intentText, setIntentText,
    reelResults, setReelResults,
    isSearching, setIsSearching,
    savedReels, saveReel, unsaveReel,
    resetFlow,
  } = useAppStore();

  const [step, setStep] = useState(1);

  const selectedCatData = allCategories.find((c) => c.id === selectedCategory);

  const handleCategorySelect = (catId) => {
    setCategory(catId);
    setStep(2);
  };

  const handleSubcategorySelect = (sub) => {
    setSubcategory(sub);
    setStep(3);
  };

  const handleSearch = async () => {
    if (!intentText.trim()) return;
    setIsSearching(true);
    // Simulate API call with semantic matching
    await new Promise((r) => setTimeout(r, 1500));
    setReelResults(mockReels);
    setIsSearching(false);
    setStep(4);
  };

  const handleReset = () => {
    resetFlow();
    setStep(1);
  };

  const isReelSaved = (id) => savedReels.some((r) => r.id === id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-heading">Explore Reels</h1>
          <p className="section-subheading">Find viral references matched to your niche and intent</p>
        </div>
        {step > 1 && (
          <button onClick={handleReset} className="btn-secondary text-sm flex items-center gap-2">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        )}
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 text-sm">
        {['Category', 'Subcategory', 'Intent', 'Results'].map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`chip ${step > i ? 'chip-active' : 'chip-inactive'}`}>
              {i + 1}. {s}
            </span>
            {i < 3 && <ChevronRight className="w-3 h-3 text-dark-600" />}
          </div>
        ))}
      </div>

      {/* Step 1: Category Selection */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h3 className="text-lg font-semibold mb-4">Select your category</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {allCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="glass-card p-5 text-left hover:border-brand-500/40 transition-all group"
                >
                  <span className="text-3xl block mb-2">{cat.emoji}</span>
                  <h4 className="font-semibold text-white">{cat.name}</h4>
                  <p className="text-[11px] text-dark-500 mt-1">{cat.subcategories.length} formats</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Subcategory Selection */}
        {step === 2 && selectedCatData && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h3 className="text-lg font-semibold mb-1">
              {selectedCatData.emoji} {selectedCatData.name}
            </h3>
            <p className="text-sm text-dark-500 mb-4">Select content type</p>
            <div className="flex flex-wrap gap-3">
              {selectedCatData.subcategories.map((sub) => (
                <button
                  key={sub}
                  onClick={() => handleSubcategorySelect(sub)}
                  className="chip chip-inactive hover:!bg-brand-600 hover:!text-white hover:!border-brand-500 px-5 py-2.5"
                >
                  {sub}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Intent Input */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h3 className="text-lg font-semibold mb-1">Describe your content goal</h3>
            <p className="text-sm text-dark-500 mb-4">
              The more specific you are, the better our semantic matching will be
            </p>
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm text-dark-400 mb-2">
                <Filter className="w-4 h-4" />
                <span>
                  {selectedCatData?.emoji} {selectedCatData?.name} &gt; {selectedSubcategory}
                </span>
              </div>
              <textarea
                value={intentText}
                onChange={(e) => setIntentText(e.target.value)}
                placeholder={`e.g. "${selectedCatData?.name} club ${selectedSubcategory?.toLowerCase()} - energetic welcome for new members with hype tone"`}
                className="input-field min-h-[100px] resize-none"
                rows={3}
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSearch}
                  disabled={!intentText.trim() || isSearching}
                  className="btn-primary flex items-center gap-2"
                >
                  {isSearching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Matching...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Find Matching Reels
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 4: Results */}
        {step === 4 && reelResults.length > 0 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">
                  {reelResults.length} Curated Reels Found
                </h3>
                <p className="text-sm text-dark-500">
                  Semantically matched to: "{intentText}"
                </p>
              </div>
              <span className="text-xs text-dark-500">
                Sorted by relevance score
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reelResults.map((reel, i) => (
                <motion.div
                  key={reel.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="reel-card"
                >
                  {/* Thumbnail placeholder */}
                  <div className="aspect-[9/16] bg-gradient-to-br from-dark-800 to-dark-900 relative flex items-center justify-center max-h-[200px]">
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/60 text-[10px] text-white font-mono">
                      {Math.round(reel.score * 100)}% match
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 rounded-md bg-brand-600/80 text-[10px] text-white font-medium">
                        {reel.format}
                      </span>
                    </div>
                    <Play className="w-10 h-10 text-white/30" />
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <p className="text-sm text-dark-200 line-clamp-2 leading-relaxed">
                      {reel.caption}
                    </p>

                    {/* Audio */}
                    <div className="flex items-center gap-2 text-xs text-dark-500">
                      <Music className="w-3 h-3" />
                      <span className="truncate">{reel.audio}</span>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-xs text-dark-500">
                      <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{reel.likes}</span>
                      <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{reel.comments}</span>
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{reel.views}</span>
                    </div>

                    {/* Hashtags */}
                    <div className="flex flex-wrap gap-1">
                      {reel.hashtags.map((tag, j) => (
                        <span key={j} className="text-[10px] text-brand-400 bg-brand-600/10 px-1.5 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => isReelSaved(reel.id) ? unsaveReel(reel.id) : saveReel(reel)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          isReelSaved(reel.id)
                            ? 'bg-brand-600/20 text-brand-400 border border-brand-600/30'
                            : 'bg-dark-800 text-dark-400 hover:text-brand-400 border border-dark-700'
                        }`}
                      >
                        {isReelSaved(reel.id) ? <Bookmark className="w-3 h-3" /> : <BookmarkPlus className="w-3 h-3" />}
                        {isReelSaved(reel.id) ? 'Saved' : 'Save'}
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-800 text-dark-400 hover:text-white border border-dark-700 transition-all">
                        <ExternalLink className="w-3 h-3" /> View
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
