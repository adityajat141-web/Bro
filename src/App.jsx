import React, { useMemo, useState } from 'react';
import {
  MessageCircle,
  Film,
  Users,
  User,
  Send,
  Search,
  Sparkles,
  Sun,
  Moon,
  ShieldCheck,
  Heart,
  Share2,
  Plus,
} from 'lucide-react';

const INITIAL_CHATS = [
  {
    id: '1',
    name: 'Prashant',
    handle: '@prashant',
    unread: 2,
    online: true,
    messages: [
      { id: 'm1', from: 'them', text: 'Bro APK workflow commit kar diya kya?', time: '10:42 PM' },
      { id: 'm2', from: 'me', text: 'Haan, ab UI aur Vite build ready kar raha hoon.', time: '10:45 PM' },
    ],
  },
  {
    id: '2',
    name: 'Manav',
    handle: '@manav',
    unread: 0,
    online: true,
    messages: [
      { id: 'm3', from: 'them', text: 'Midnight violet glass UI kaafi clean lag raha hai.', time: '09:18 PM' },
    ],
  },
  {
    id: '3',
    name: 'Aryan',
    handle: '@aryan',
    unread: 1,
    online: false,
    messages: [
      { id: 'm4', from: 'them', text: 'Reels tab mein next reel kab daal rahe ho?', time: '07:05 PM' },
    ],
  },
];

const REELS = [
  {
    id: 'r1',
    creator: 'Aditya',
    tag: 'Midnight Edition',
    caption: 'Glassmorphism + 3D depth on mobile — built with React & Vite.',
    likes: '4.8K',
  },
  {
    id: 'r2',
    creator: 'Studio Pulse',
    tag: 'Motion UI',
    caption: 'Zero-clutter floating navigation with instant chat switching.',
    likes: '9.2K',
  },
];

const COMMUNITIES = [
  { id: 'c1', name: 'Builders Lounge', members: '1.4K online', badge: 'VIP' },
  { id: 'c2', name: 'Design & Motion', members: '860 online', badge: 'PRO' },
  { id: 'c3', name: 'Night Owls Club', members: '2.1K online', badge: 'LIVE' },
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState('chats');
  const [search, setSearch] = useState('');
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState('1');
  const [draft, setDraft] = useState('');
  const [likedReels, setLikedReels] = useState({});

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) || chats[0],
    [chats, activeChatId]
  );

  const filteredChats = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter(
      (c) => c.name.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q)
    );
  }, [chats, search]);

  const sendMessage = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeChat) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              unread: 0,
              messages: [...c.messages, { id: String(Date.now()), from: 'me', text, time: now }],
            }
          : c
      )
    );
    setDraft('');
  };

  const toggleLike = (id) => {
    setLikedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        dark ? 'bg-[#090B12] text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-4 pb-24 pt-4">
        {/* Top Bar */}
        <header
          className={`sticky top-3 z-20 flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl ${
            dark
              ? 'border-white/10 bg-[#171B2B]/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'border-slate-200 bg-white/85 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7655F6] via-[#2998FF] to-amber-300 text-slate-950 shadow-lg shadow-[#7655F6]/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-wide">ADITYA&apos;S APP</h1>
              <p className="text-[11px] text-amber-300/90">Luxury Social Suite</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className={`rounded-xl border p-2 transition ${
              dark ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-slate-200 bg-slate-50'
            }`}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
          </button>
        </header>

        {/* Main Content */}
        <main className="mt-4 flex-1">
          {tab === 'chats' && (
            <div className="space-y-4">
              {/* Search */}
              <div
                className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 ${
                  dark ? 'border-white/10 bg-[#171B2B]/70' : 'border-slate-200 bg-white'
                }`}
              >
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search people..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Stories / Online Strip */}
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {chats.map((c) => {
                  const selected = c.id === activeChat?.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveChatId(c.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-2xl border px-3 py-2 text-xs transition ${
                        selected
                          ? 'border-[#7655F6] bg-gradient-to-r from-[#7655F6]/25 to-[#2998FF]/20 text-white'
                          : dark
                            ? 'border-white/10 bg-[#171B2B]/60 text-slate-300'
                            : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          c.online ? 'bg-emerald-400' : 'bg-slate-500'
                        }`}
                      />
                      <span className="font-medium">{c.name}</span>
                      {c.unread > 0 && (
                        <span className="rounded-full bg-[#7655F6] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {c.unread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Conversation Card */}
              {activeChat && (
                <section
                  className={`flex h-[420px] flex-col rounded-3xl border p-4 ${
                    dark
                      ? 'border-white/10 bg-[#171B2B]/75 backdrop-blur-xl'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="text-sm font-semibold">{activeChat.name}</p>
                      <p className="text-xs text-slate-400">{activeChat.handle}</p>
                    </div>
                    <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-medium text-amber-300">
                      Encrypted
                    </span>
                  </div>

                  <div className="my-3 flex-1 space-y-2.5 overflow-y-auto pr-1">
                    {activeChat.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                            m.from === 'me'
                              ? 'bg-gradient-to-r from-[#7655F6] to-[#2998FF] text-white shadow-md shadow-[#7655F6]/25'
                              : dark
                                ? 'bg-white/10 text-slate-100'
                                : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          <p>{m.text}</p>
                          <span className="mt-1 block text-right text-[10px] opacity-70">
                            {m.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={sendMessage} className="flex items-center gap-2">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={`Message ${activeChat.name}...`}
                      className={`flex-1 rounded-2xl border px-3.5 py-2.5 text-sm outline-none ${
                        dark
                          ? 'border-white/10 bg-[#090B12]/80 text-white placeholder:text-slate-500'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    />
                    <button
                      type="submit"
                      className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-r from-[#7655F6] to-[#2998FF] text-white shadow-lg shadow-[#7655F6]/30 active:scale-95"
                      aria-label="Send message"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </section>
              )}
            </div>
          )}

          {tab === 'reels' && (
            <div className="space-y-4">
              {REELS.map((r) => {
                const isLiked = !!likedReels[r.id];
                return (
                  <article
                    key={r.id}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1636] via-[#12172A] to-[#090B12] p-5 shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                        {r.tag}
                      </span>
                      <span className="text-xs text-slate-300">@{r.creator.toLowerCase()}</span>
                    </div>
                    <div className="my-12 space-y-2">
                      <h2 className="text-xl font-bold tracking-tight text-white">{r.creator}</h2>
                      <p className="text-sm leading-relaxed text-slate-300">{r.caption}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <button
                        type="button"
                        onClick={() => toggleLike(r.id)}
                        className="flex items-center gap-1.5 text-xs font-medium text-white"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-300'
                          }`}
                        />
                        {r.likes}
                      </button>
                      <span className="flex items-center gap-1 text-xs text-slate-300">
                        <Share2 className="h-4 w-4" /> Share
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {tab === 'communities' && (
            <div className="space-y-3">
              {COMMUNITIES.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between rounded-2xl border p-4 ${
                    dark ? 'border-white/10 bg-[#171B2B]/75' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.members}</p>
                  </div>
                  <span className="rounded-xl bg-[#7655F6]/20 px-3 py-1.5 text-xs font-semibold text-[#b8a6ff]">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          )}

          {tab === 'profile' && (
            <div
              className={`space-y-4 rounded-3xl border p-5 ${
                dark ? 'border-white/10 bg-[#171B2B]/75' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7655F6] to-[#2998FF] text-lg font-bold text-white">
                  AC
                </div>
                <div>
                  <h2 className="text-base font-bold">Aditya Chaudhary</h2>
                  <p className="text-xs text-slate-400">@aditya • Founder Edition</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold">128</p>
                  <p className="text-[11px] text-slate-400">Posts</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold">14.2K</p>
                  <p className="text-[11px] text-slate-400">Followers</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold">99%</p>
                  <p className="text-[11px] text-slate-400">Trust</p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-xs">
                <span className="flex items-center gap-2 font-medium text-amber-300">
                  <ShieldCheck className="h-4 w-4" /> Verified Creator Pass
                </span>
                <span className="text-slate-300">Active</span>
              </div>
            </div>
          )}
        </main>

        {/* Floating Bottom Nav */}
        <nav
          className={`fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-around rounded-2xl border px-2 py-2 backdrop-blur-xl ${
            dark
              ? 'border-white/10 bg-[#171B2B]/90 shadow-[0_16px_45px_rgba(0,0,0,0.6)]'
              : 'border-slate-200 bg-white/95 shadow-lg'
          }`}
        >
          {[
            { id: 'chats', label: 'Chats', Icon: MessageCircle },
            { id: 'reels', label: 'Reels', Icon: Film },
            { id: 'communities', label: 'Clubs', Icon: Users },
            { id: 'profile', label: 'Profile', Icon: User },
          ].map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-[#7655F6] to-[#2998FF] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
