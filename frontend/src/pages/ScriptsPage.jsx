import { useState } from 'react';
import { useAppStore } from '../context/appStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  Wand2,
  BookOpen,
  MessageSquare,
  Camera,
  Laugh,
  Mic,
  Bookmark,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';

const scriptStyles = [
  { id: 'pov', label: 'POV', icon: Camera, desc: 'First-person perspective hook' },
  { id: 'dialogue', label: 'Dialogue', icon: MessageSquare, desc: 'Conversation-style script' },
  { id: 'storytelling', label: 'Storytelling', icon: BookOpen, desc: 'Narrative arc with hook' },
  { id: 'meme', label: 'Meme Reaction', icon: Laugh, desc: 'Meme format adaptation' },
  { id: 'voiceover', label: 'Cinematic VO', icon: Mic, desc: 'Cinematic voiceover script' },
];

const mockScripts = {
  pov: {
    title: 'POV: The Camera Changes Everything',
    hook: 'POV: You just joined the photography club and they hand you a DSLR for the first time...',
    body: `[Scene 1 - Close-up of hands receiving camera]
You nervously grab the camera. Your hands are shaking.

[Scene 2 - First photo attempt, blurry]
Your first photo? Absolute disaster. 😅

[Scene 3 - Montage of learning, mentor helping]
But then the seniors start teaching you...
Composition. Lighting. Angles.

[Scene 4 - Stunning photo on screen]
And 3 months later? THIS is your photo.

[Scene 5 - Confident walk with camera]
You don't just take photos anymore.
You tell stories. 📸🔥

[CTA - Text overlay]
Photography Club Registrations Open!
Link in bio 👇`,
    audio_suggestion: '"Metamorphosis" by Interworld - beat drop at Scene 4',
    hashtags: ['#photographyclub', '#induction2024', '#college', '#glowup', '#photography', '#dslr', '#learn', '#creative'],
    thumbnail_idea: 'Split image: blurry photo on left (red tint) vs stunning photo on right (golden tint). Text: "Day 1 vs Day 90"',
    meme_clip: null,
  },
  dialogue: {
    title: 'The Club Interview',
    hook: '"So tell me... why do you want to join the photography club?"',
    body: `[Person A - Interviewer, serious face]
"So tell me... why do you want to join the photography club?"

[Person B - Nervous, fidgeting]
"I... I like taking photos?"

[Person A - Raises eyebrow]
"Everyone likes taking photos. What makes YOU different?"

[Person B - Suddenly confident]
"Because I don't just want to capture moments..."
*leans forward*
"...I want to create them."

[Both - Smiling]
[Text overlay: "And that's how legends are made"]

[Final frame - Club logo + registration link]
Registrations open NOW 🔥`,
    audio_suggestion: '"Interview style" trending audio OR original dialogue with subtle background beat',
    hashtags: ['#photographyclub', '#interview', '#comedy', '#college', '#joinus', '#creative', '#registrationopen'],
    thumbnail_idea: 'Two faces in interview setting. Person A: skeptical expression. Person B: determined look. Text bubble: "Why should we pick YOU?"',
    meme_clip: 'Use the "Tell me why" meme format - interviewer leans back dramatically',
  },
  storytelling: {
    title: 'From Phone Camera to Award Winner',
    hook: 'A year ago, I was taking blurry food pics on my phone. Today, my photo is in a national exhibition.',
    body: `[Opening - black screen, text typing effect]
"They laughed when I said I wanted to be a photographer."

[Scene 1 - Old phone photos scrolling]
All I had was a phone with a cracked screen
and zero knowledge about composition.

[Scene 2 - Walking into club room]
Then I walked into Room 204.
The photography club.
And everything changed.

[Scene 3 - Learning montage, golden hour]
They taught me to see light differently.
To find stories in ordinary moments.
To turn pixels into poetry.

[Scene 4 - Award ceremony / exhibition]
365 days later...
My photo hangs in a national exhibition.

[Closing - direct to camera]
This club doesn't just teach photography.
It teaches you to see the world differently.

Are you ready? 📸

[CTA] Link in bio. Spots limited.`,
    audio_suggestion: '"Experience" by Ludovico Einaudi (emotional piano) OR "Another Love" by Tom Odell (slow version)',
    hashtags: ['#photographyjourney', '#inspiration', '#club', '#exhibition', '#storytelling', '#photography', '#growth'],
    thumbnail_idea: 'Cinematic shot: person silhouetted against golden hour light, holding camera up. Overlaid text: "365 Days Changed Everything"',
    meme_clip: null,
  },
  meme: {
    title: 'Photography Club Expectations vs Reality',
    hook: 'What people think we do in photography club vs what we actually do 😂',
    body: `[Meme format: Expectation vs Reality]

EXPECTATION:
[Clip 1] Artistic photoshoots in aesthetic locations 🌸
[Clip 2] Professional equipment everywhere
[Clip 3] Award ceremonies and exhibitions

REALITY:
[Clip 4] Fighting over the ONE working tripod 😭
[Clip 5] "Bro just use portrait mode" meetings
[Clip 6] 47 photos of the campus cat

[Final meme clip - "But we wouldn't change it for anything"]
[Group photo of club - chaotic but happy]

Still the best club on campus. No cap. 🧢
Join us? Link in bio 👀`,
    audio_suggestion: 'Use "Oh No" audio for reality clips OR trending "Expectation vs Reality" sound',
    hashtags: ['#meme', '#photographyclub', '#expectationvsreality', '#college', '#relatable', '#funny', '#clublife'],
    thumbnail_idea: 'Grid layout: professional photo setup (top) vs chaotic club meeting (bottom). Red line dividing them. Text: "How it started vs How it\'s going"',
    meme_clip: 'Insert "Oh no" meme at the tripod fighting scene. Use "This is fine" dog meme for the portrait mode meeting.',
  },
  voiceover: {
    title: 'The Art of Seeing',
    hook: 'In a world full of scrollers, be the one who stops... and truly sees.',
    body: `[Cinematic voiceover - deep, contemplative tone]

[B-roll: sunrise timelapse over campus]
"In a world full of scrollers...
be the one who stops... and truly sees."

[B-roll: hands adjusting camera lens, macro]
"Photography isn't about the camera in your hands."

[B-roll: student looking at scene, then through viewfinder]
"It's about the vision behind your eyes."

[B-roll: club members laughing, shooting, learning]
"We are a community of observers.
Dreamers. Storytellers."

[B-roll: stunning student photos montage]
"And every single frame...
tells a story that only YOU can tell."

[B-roll: camera shutter click, freeze frame]
"Your story starts here."

[End card - Club name, registration CTA, link]`,
    audio_suggestion: '"Time" by Hans Zimmer (Inception OST) - builds emotion perfectly OR custom VO with ambient music',
    hashtags: ['#cinematic', '#photography', '#storytelling', '#voiceover', '#artofseeing', '#college', '#club', '#creative'],
    thumbnail_idea: 'Moody close-up of camera lens reflecting a landscape. Depth of field effect. Text overlay in serif font: "The Art of Seeing"',
    meme_clip: null,
  },
};

export default function ScriptsPage() {
  const { savedReels } = useAppStore();
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [context, setContext] = useState('');
  const [generatedScript, setGeneratedScript] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [savedScripts, setSavedScripts] = useState([]);

  const handleGenerate = async () => {
    if (!selectedStyle || !context.trim()) return;
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 2000));
    setGeneratedScript(mockScripts[selectedStyle]);
    setIsGenerating(false);
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveScript = () => {
    if (generatedScript) {
      setSavedScripts((prev) => [...prev, { ...generatedScript, id: Date.now(), style: selectedStyle }]);
      toast.success('Script saved!');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">Script Generator</h1>
        <p className="section-subheading">
          AI-powered scripts aligned to viral reel formats
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Controls */}
        <div className="lg:col-span-2 space-y-5">
          {/* Style Selection */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-dark-300 mb-3">Script Style</h3>
            <div className="space-y-2">
              {scriptStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm transition-all ${
                    selectedStyle === style.id
                      ? 'bg-brand-600/15 border border-brand-600/30 text-brand-400'
                      : 'bg-dark-800/50 border border-dark-700 text-dark-400 hover:bg-dark-800'
                  }`}
                >
                  <style.icon className="w-4 h-4 shrink-0" />
                  <div>
                    <span className="font-medium block">{style.label}</span>
                    <span className="text-[11px] text-dark-500">{style.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Context Input */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-dark-300 mb-3">Content Context</h3>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Describe your reel goal, e.g. 'Photography club induction announcement - energetic, welcoming, show the transformation journey'"
              className="input-field min-h-[120px] resize-none text-sm"
              rows={4}
            />
            {savedReels.length > 0 && (
              <p className="text-[11px] text-dark-500 mt-2">
                {savedReels.length} saved reel(s) will be used as reference
              </p>
            )}
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!selectedStyle || !context.trim() || isGenerating}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" /> Generate Script
              </>
            )}
          </button>
        </div>

        {/* Right: Generated Script */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {!generatedScript && !isGenerating && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-12 flex flex-col items-center justify-center text-center min-h-[400px]"
              >
                <FileText className="w-12 h-12 text-dark-700 mb-4" />
                <h3 className="text-lg font-semibold text-dark-500">No script generated yet</h3>
                <p className="text-sm text-dark-600 mt-1 max-w-xs">
                  Select a style, describe your content, and let AI create a viral script for you
                </p>
              </motion.div>
            )}

            {isGenerating && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-12 flex flex-col items-center justify-center text-center min-h-[400px]"
              >
                <div className="w-12 h-12 border-3 border-brand-600/30 border-t-brand-500 rounded-full animate-spin mb-4" />
                <h3 className="text-lg font-semibold text-dark-300">Generating your script...</h3>
                <p className="text-sm text-dark-500 mt-1">
                  Analyzing viral formats and creating aligned content
                </p>
              </motion.div>
            )}

            {generatedScript && !isGenerating && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Script Title & Actions */}
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">{generatedScript.title}</h3>
                  <div className="flex items-center gap-2">
                    <button onClick={handleSaveScript} className="btn-secondary !px-3 !py-2 text-xs flex items-center gap-1">
                      <Bookmark className="w-3 h-3" /> Save
                    </button>
                    <button onClick={handleGenerate} className="btn-secondary !px-3 !py-2 text-xs flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" /> Regenerate
                    </button>
                  </div>
                </div>

                {/* Hook */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-orange uppercase tracking-wider">Hook (First 3 Seconds)</span>
                    <button onClick={() => handleCopy(generatedScript.hook, 'hook')} className="text-dark-500 hover:text-white">
                      {copiedField === 'hook' ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <p className="text-sm text-white font-medium leading-relaxed">{generatedScript.hook}</p>
                </div>

                {/* Script Body */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Full Script</span>
                    <button onClick={() => handleCopy(generatedScript.body, 'body')} className="text-dark-500 hover:text-white">
                      {copiedField === 'body' ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <pre className="text-sm text-dark-300 leading-relaxed whitespace-pre-wrap font-sans">{generatedScript.body}</pre>
                </div>

                {/* Audio Suggestion */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-pink uppercase tracking-wider">Audio Suggestion</span>
                    <button onClick={() => handleCopy(generatedScript.audio_suggestion, 'audio')} className="text-dark-500 hover:text-white">
                      {copiedField === 'audio' ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <p className="text-sm text-dark-300">{generatedScript.audio_suggestion}</p>
                </div>

                {/* Meme Clip Suggestion */}
                {generatedScript.meme_clip && (
                  <div className="glass-card p-4">
                    <span className="text-xs font-semibold text-accent-orange uppercase tracking-wider block mb-2">Meme Clip Suggestion</span>
                    <p className="text-sm text-dark-300">{generatedScript.meme_clip}</p>
                  </div>
                )}

                {/* Hashtags */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-green uppercase tracking-wider">Hashtags</span>
                    <button onClick={() => handleCopy(generatedScript.hashtags.join(' '), 'hashtags')} className="text-dark-500 hover:text-white">
                      {copiedField === 'hashtags' ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {generatedScript.hashtags.map((tag, i) => (
                      <span key={i} className="text-xs text-brand-400 bg-brand-600/10 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Thumbnail Idea */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-cyan uppercase tracking-wider">Thumbnail Idea</span>
                    <button onClick={() => handleCopy(generatedScript.thumbnail_idea, 'thumbnail')} className="text-dark-500 hover:text-white">
                      {copiedField === 'thumbnail' ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <p className="text-sm text-dark-300">{generatedScript.thumbnail_idea}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved Scripts */}
          {savedScripts.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-dark-300 mb-3">Saved Scripts ({savedScripts.length})</h3>
              <div className="space-y-2">
                {savedScripts.map((script) => (
                  <div key={script.id} className="glass-card p-4 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-white">{script.title}</span>
                      <span className="text-[11px] text-dark-500 ml-2 capitalize">{script.style}</span>
                    </div>
                    <button
                      onClick={() => setSavedScripts((prev) => prev.filter((s) => s.id !== script.id))}
                      className="text-dark-600 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
