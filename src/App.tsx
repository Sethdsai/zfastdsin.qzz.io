/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { User, Search, MessageSquare, LogIn, Send, ShieldCheck, Link2, Plus, Clock, Network } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Exabyte Forum Mock Data
const INITIAL_POSTS = [
  { id: 1, author: 'Manny Cololot Ango', title: 'Welcome to the Exabyte Relay', content: 'This forum uses internet connectivity routing instead of local RAM to search through the massive exabyte database. Welcome to zfastdsin.qzz.io.', time: '2 mins ago' },
];

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showPost, setShowPost] = useState(false);
  
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [botVerified, setBotVerified] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && botVerified) {
      setIsLogged(true);
      setShowLogin(false);
    }
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (postTitle && postContent && botVerified) {
      setPosts([{
        id: Date.now(),
        author: username,
        title: postTitle,
        content: postContent,
        time: 'Just now'
      }, ...posts]);
      setShowPost(false);
      setPostTitle('');
      setPostContent('');
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 500); 
  };

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-200 font-sans selection:bg-blue-500/30">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Network className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-medium tracking-tight text-white">Exabyte<span className="text-blue-500">Relay</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
                href="https://www.facebook.com/manny.cololotango" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors hidden sm:flex"
            >
                <Link2 className="w-4 h-4" />
                <span>Manny Cololot Ango</span>
            </a>

            {isLogged ? (
              <div className="flex items-center gap-3 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium">{username}</span>
              </div>
            ) : (
              <button 
                onClick={() => setShowLogin(true)}
                className="flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
          <div className="relative w-full sm:w-96 group">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isSearching ? 'text-blue-400 animate-pulse' : 'text-gray-500 group-focus-within:text-blue-400'}`} />
            <input 
              type="text" 
              placeholder="Deep DB Internet Search..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-500/50 transition-all text-white placeholder:text-gray-600"
            />
            {isSearching && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-blue-400/50 uppercase tracking-widest">Routing...</span>}
          </div>

          <button 
            onClick={() => isLogged ? setShowPost(true) : setShowLogin(true)}
            className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors w-full sm:w-auto justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <Plus className="w-4 h-4" />
            New Thread
          </button>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {filteredPosts.map(post => (
              <motion.article 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={post.id} 
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] transition-colors"
              >
                <h2 className="text-lg font-medium text-white mb-2">{post.title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{post.content}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {post.author}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/30 px-2 py-1 rounded border border-white/5">
                    <MessageSquare className="w-3 h-3" />
                    <span>Discuss</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          {filteredPosts.length === 0 && (
            <div className="text-center py-20 text-gray-500 flex flex-col items-center gap-3">
                <Search className="w-8 h-8 opacity-50" />
                <p>No results found in the Exabyte grid.</p>
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#111114] border border-white/10 w-full max-w-sm rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-2">
                <LogIn className="w-5 h-5 text-blue-400" /> Sign In
              </h3>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1.5 block">Identity</label>
                  <input 
                    type="text" 
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your alias..."
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                
                <div onClick={() => setBotVerified(!botVerified)} className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors ${botVerified ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                    <ShieldCheck className={`w-5 h-5 ${botVerified ? 'text-green-400' : 'text-gray-500'}`} />
                    <span className="text-sm font-medium">{botVerified ? 'Human Verified' : 'Verify Humanity (Bot Detector)'}</span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowLogin(false)} className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-xl py-2.5 text-sm font-medium transition-colors">Cancel</button>
                  <button type="submit" disabled={!botVerified || !username} className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl py-2.5 text-sm font-medium transition-colors">Enter</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#111114] border border-white/10 w-full max-w-lg rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-400" /> New Thread
              </h3>
              <form onSubmit={handlePost} className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    required
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    placeholder="Thread Title..."
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 font-medium"
                  />
                </div>
                <div>
                  <textarea 
                    required
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="Write your transmission..."
                    rows={5}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 resize-none"
                  />
                </div>

                <div onClick={() => setBotVerified(!botVerified)} className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors ${botVerified ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                    <ShieldCheck className={`w-5 h-5 ${botVerified ? 'text-green-400' : 'text-gray-500'}`} />
                    <span className="text-sm font-medium">{botVerified ? 'Human Verified' : 'Verify Humanity (Bot Detector)'}</span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowPost(false)} className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-xl py-2.5 text-sm font-medium transition-colors">Drop</button>
                  <button type="submit" disabled={!botVerified || !postTitle || !postContent} className="flex-1 bg-white text-black hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl py-2.5 text-sm font-medium transition-colors">Broadcast</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
