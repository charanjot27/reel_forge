import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Plus,
  MessageCircle,
  Bookmark,
  FileText,
  UserPlus,
  Crown,
  Clock,
  Send,
  Lightbulb,
  ThumbsUp,
} from 'lucide-react';
import toast from 'react-hot-toast';

const mockTeam = {
  id: '1',
  name: 'Photography Club - Content Team',
  members: [
    { id: '1', name: 'You', role: 'Admin', avatar: 'Y' },
    { id: '2', name: 'Arjun Mehta', role: 'Editor', avatar: 'A' },
    { id: '3', name: 'Priya Sharma', role: 'Writer', avatar: 'P' },
    { id: '4', name: 'Rohan Kumar', role: 'Designer', avatar: 'R' },
  ],
};

const mockIdeas = [
  {
    id: '1',
    title: 'Induction Week - POV Series',
    description: 'Create a 5-part POV series showing the journey from joining to first exhibition.',
    author: 'Priya Sharma',
    status: 'In Progress',
    upvotes: 4,
    comments: [
      { author: 'Arjun Mehta', text: 'Love this! I can handle the editing for all 5 parts.', time: '2h ago' },
      { author: 'Rohan Kumar', text: 'I\'ll design the thumbnails. Let\'s use consistent branding.', time: '1h ago' },
    ],
    scripts: 2,
    createdAt: '2d ago',
  },
  {
    id: '2',
    title: 'Behind-the-scenes Montage',
    description: 'Compile BTS footage from last month\'s shoots into a cinematic montage reel.',
    author: 'Arjun Mehta',
    status: 'Planning',
    upvotes: 3,
    comments: [
      { author: 'Priya Sharma', text: 'We have footage from 4 different shoots. Should be enough!', time: '5h ago' },
    ],
    scripts: 1,
    createdAt: '1d ago',
  },
  {
    id: '3',
    title: 'Equipment Review - DSLR vs Phone',
    description: 'Side-by-side comparison showing DSLR vs phone photography. Great for beginners.',
    author: 'Rohan Kumar',
    status: 'Idea',
    upvotes: 2,
    comments: [],
    scripts: 0,
    createdAt: '4h ago',
  },
];

export default function TeamPage() {
  const [hasTeam] = useState(true); // Simulate having a team
  const [ideas] = useState(mockIdeas);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showNewIdeaModal, setShowNewIdeaModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [newIdea, setNewIdea] = useState({ title: '', description: '' });
  const [newComment, setNewComment] = useState({});
  const [expandedIdea, setExpandedIdea] = useState(null);

  const handleInvite = () => {
    if (inviteEmail.trim()) {
      toast.success(`Invitation sent to ${inviteEmail}`);
      setInviteEmail('');
      setShowInviteModal(false);
    }
  };

  const handleNewIdea = () => {
    if (newIdea.title.trim()) {
      toast.success('Idea added!');
      setNewIdea({ title: '', description: '' });
      setShowNewIdeaModal(false);
    }
  };

  const handleComment = (ideaId) => {
    if (newComment[ideaId]?.trim()) {
      toast.success('Comment added!');
      setNewComment((prev) => ({ ...prev, [ideaId]: '' }));
    }
  };

  if (!hasTeam) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="section-heading">Team Collaboration</h1>
          <p className="section-subheading">Work together on content ideas</p>
        </div>
        <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
          <Users className="w-16 h-16 text-dark-700 mb-4" />
          <h3 className="text-xl font-semibold text-dark-400 mb-2">No team yet</h3>
          <p className="text-sm text-dark-500 mb-6 max-w-md">
            Create a team to collaborate with your club members, save shared ideas, edit scripts together, and iterate content.
          </p>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Team
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-heading">Team Collaboration</h1>
          <p className="section-subheading">{mockTeam.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowInviteModal(true)} className="btn-secondary text-sm flex items-center gap-1.5">
            <UserPlus className="w-3 h-3" /> Invite
          </button>
          <button onClick={() => setShowNewIdeaModal(true)} className="btn-primary text-sm flex items-center gap-1.5">
            <Lightbulb className="w-3 h-3" /> New Idea
          </button>
        </div>
      </div>

      {/* Team Members */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-dark-300 mb-3">Members ({mockTeam.members.length})</h3>
        <div className="flex items-center gap-3 overflow-x-auto">
          {mockTeam.members.map((member) => (
            <div key={member.id} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-800/50 border border-dark-700 shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-violet flex items-center justify-center text-white text-xs font-bold">
                {member.avatar}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{member.name}</p>
                <div className="flex items-center gap-1">
                  {member.role === 'Admin' && <Crown className="w-2.5 h-2.5 text-accent-orange" />}
                  <span className="text-[10px] text-dark-500">{member.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ideas Board */}
      <div>
        <h3 className="text-sm font-semibold text-dark-300 mb-3">Content Ideas</h3>
        <div className="space-y-3">
          {ideas.map((idea, i) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-white">{idea.title}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        idea.status === 'In Progress' ? 'bg-accent-green/10 text-accent-green border border-accent-green/30' :
                        idea.status === 'Planning' ? 'bg-brand-600/10 text-brand-400 border border-brand-600/30' :
                        'bg-dark-800 text-dark-400 border border-dark-700'
                      }`}>
                        {idea.status}
                      </span>
                    </div>
                    <p className="text-sm text-dark-400 mb-2">{idea.description}</p>
                    <div className="flex items-center gap-4 text-xs text-dark-500">
                      <span>by {idea.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{idea.createdAt}</span>
                      <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{idea.scripts} scripts</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <button className="flex items-center gap-1 text-dark-500 hover:text-accent-green transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-xs">{idea.upvotes}</span>
                    </button>
                    <button
                      onClick={() => setExpandedIdea(expandedIdea === idea.id ? null : idea.id)}
                      className="flex items-center gap-1 text-dark-500 hover:text-brand-400 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs">{idea.comments.length}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Comments */}
              {expandedIdea === idea.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="border-t border-dark-800"
                >
                  <div className="p-5 space-y-3">
                    {idea.comments.map((comment, j) => (
                      <div key={j} className="flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-dark-800 flex items-center justify-center text-[10px] text-dark-400 font-bold shrink-0">
                          {comment.author[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-dark-300">{comment.author}</span>
                            <span className="text-[10px] text-dark-600">{comment.time}</span>
                          </div>
                          <p className="text-sm text-dark-400 mt-0.5">{comment.text}</p>
                        </div>
                      </div>
                    ))}

                    {/* Add comment */}
                    <div className="flex gap-2 pt-2">
                      <input
                        value={newComment[idea.id] || ''}
                        onChange={(e) => setNewComment((prev) => ({ ...prev, [idea.id]: e.target.value }))}
                        placeholder="Add a comment..."
                        className="input-field flex-1 text-sm !py-2"
                        onKeyDown={(e) => e.key === 'Enter' && handleComment(idea.id)}
                      />
                      <button
                        onClick={() => handleComment(idea.id)}
                        className="btn-primary !px-3 !py-2"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowInviteModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 w-full max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Invite Team Member</h3>
            <input
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Enter email address"
              className="input-field mb-4"
              onKeyDown={(e) => e.key === 'Enter' && handleInvite()}
            />
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowInviteModal(false)} className="btn-secondary text-sm">Cancel</button>
              <button onClick={handleInvite} className="btn-primary text-sm">Send Invite</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* New Idea Modal */}
      {showNewIdeaModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowNewIdeaModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 w-full max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">New Content Idea</h3>
            <input
              value={newIdea.title}
              onChange={(e) => setNewIdea((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Idea title"
              className="input-field mb-3"
            />
            <textarea
              value={newIdea.description}
              onChange={(e) => setNewIdea((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the content idea..."
              className="input-field mb-4 min-h-[100px] resize-none"
              rows={3}
            />
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowNewIdeaModal(false)} className="btn-secondary text-sm">Cancel</button>
              <button onClick={handleNewIdea} className="btn-primary text-sm">Add Idea</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
