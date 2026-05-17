import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

interface Reply {
  id: string;
  authorEmail: string;
  authorName: string;
  text: string;
  createdAt: string;
}

interface Comment {
  id: string;
  authorEmail: string;
  authorName: string;
  text: string;
  createdAt: string;
  replies: Reply[];
}

const STORAGE_KEY = 'zvl_comments_v1';
// Admin email — change this to your real admin email
const ADMIN_EMAIL = 'zubayer@admin.com';

function getComments(): Comment[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveComments(comments: Comment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'এইমাত্র';
  if (mins < 60) return `${mins} মিনিট আগে`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} ঘণ্টা আগে`;
  const days = Math.floor(hours / 24);
  return `${days} দিন আগে`;
}

function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initial = name.charAt(0).toUpperCase();
  const colors = ['#B9FF66', '#FFA500', '#87CEEB', '#FFB6C1', '#98FB98'];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div
      className="rounded-full flex items-center justify-center font-black flex-shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        border: '2px solid #191a23',
        fontSize: size * 0.4,
        color: '#191a23',
      }}
    >
      {initial}
    </div>
  );
}

function ThreeDotMenu({
  onDelete,
  canDelete,
}: {
  onDelete: () => void;
  canDelete: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!canDelete) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-500 font-black text-lg"
      >
        ⋯
      </button>
      {open && (
        <div
          className="absolute right-0 top-9 bg-white z-50 min-w-[120px]"
          style={{ border: '2px solid #191a23', boxShadow: '3px 3px 0px #191a23' }}
        >
          <button
            onClick={() => {
              if (confirm('এই মন্তব্যটি মুছে ফেলবেন?')) {
                onDelete();
              }
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
          >
            🗑️ Delete
          </button>
        </div>
      )}
    </div>
  );
}

function ReplyBox({
  onSubmit,
  onCancel,
}: {
  onSubmit: (text: string) => void;
  onCancel: () => void;
}) {
  const [text, setText] = useState('');
  return (
    <div className="mt-3 ml-12">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Reply লিখুন..."
        rows={2}
        className="w-full px-3 py-2 text-sm resize-none focus:outline-none"
        style={{ border: '2px solid #191a23', boxShadow: '2px 2px 0px #191a23' }}
      />
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => {
            if (text.trim()) { onSubmit(text.trim()); setText(''); }
          }}
          className="px-4 py-1.5 text-xs font-black uppercase"
          style={{ backgroundColor: '#191a23', color: 'white', border: '2px solid #191a23' }}
        >
          Reply
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-1.5 text-xs font-black uppercase"
          style={{ border: '2px solid #191a23', backgroundColor: 'white' }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export function CommentSection() {
  const { user, isAdmin, setShowLoginModal } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newText, setNewText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  useEffect(() => {
    setComments(getComments());
    // Poll for updates from other tabs
    const interval = setInterval(() => setComments(getComments()), 3000);
    return () => clearInterval(interval);
  }, []);

  const addComment = () => {
    if (!user) { setShowLoginModal(true); return; }
    if (!newText.trim()) return;
    const comment: Comment = {
      id: Date.now().toString(),
      authorEmail: user.email,
      authorName: user.user_metadata?.full_name || user.email.split('@')[0],
      text: newText.trim(),
      createdAt: new Date().toISOString(),
      replies: [],
    };
    const updated = [comment, ...comments];
    saveComments(updated);
    setComments(updated);
    setNewText('');
  };

  const deleteComment = (commentId: string) => {
    const updated = comments.filter((c) => c.id !== commentId);
    saveComments(updated);
    setComments(updated);
  };

  const addReply = (commentId: string, text: string) => {
    if (!user) return;
    const reply: Reply = {
      id: Date.now().toString(),
      authorEmail: user.email,
      authorName: user.user_metadata?.full_name || user.email.split('@')[0],
      text,
      createdAt: new Date().toISOString(),
    };
    const updated = comments.map((c) =>
      c.id === commentId ? { ...c, replies: [...c.replies, reply] } : c
    );
    saveComments(updated);
    setComments(updated);
    setReplyingTo(null);
  };

  const deleteReply = (commentId: string, replyId: string) => {
    const updated = comments.map((c) =>
      c.id === commentId ? { ...c, replies: c.replies.filter((r) => r.id !== replyId) } : c
    );
    saveComments(updated);
    setComments(updated);
  };

  const canDeleteComment = (authorEmail: string) =>
    !!user && (user.email === authorEmail || isAdmin || user.email === ADMIN_EMAIL);

  return (
    <section className="max-w-4xl mx-auto px-4 md:px-6 pb-16 md:pb-24">
      {/* Section header */}
      <div className="mb-8">
        <div className="inline-block bg-black text-white px-4 md:px-6 py-2 rounded-lg md:rounded-xl mb-2">
          <h2 className="font-black text-2xl md:text-3xl">💬 Feedback</h2>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          {comments.length} টি মন্তব্য • সবার জন্য public
        </p>
      </div>

      {/* Comment Input */}
      <div
        className="bg-white p-5 md:p-6 mb-8"
        style={{ border: '3px solid #191a23', boxShadow: '4px 4px 0px #191a23' }}
      >
        {user ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={user.user_metadata?.full_name || user.email} />
              <div>
                <p className="font-black text-sm">{user.user_metadata?.full_name || user.email.split('@')[0]}</p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
            </div>
            <textarea
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="আপনার মতামত বা feedback লিখুন..."
              rows={3}
              className="w-full px-4 py-3 text-base resize-none focus:outline-none"
              style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23' }}
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={addComment}
                disabled={!newText.trim()}
                className="px-6 py-2.5 font-black text-sm uppercase disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#191a23',
                  color: 'white',
                  border: '3px solid #191a23',
                  boxShadow: '3px 3px 0px #B9FF66',
                  letterSpacing: '0.5px',
                }}
              >
                Post Comment
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-6">
            <p className="font-black text-lg mb-1">মন্তব্য করতে Login করুন</p>
            <p className="text-gray-500 text-sm mb-4">আপনার feedback আমাদের কাছে গুরুত্বপূর্ণ!</p>
            <button
              onClick={() => setShowLoginModal(true)}
              className="px-8 py-3 font-black text-base uppercase transition-all hover:-translate-y-0.5"
              style={{
                backgroundColor: '#B9FF66',
                border: '3px solid #191a23',
                boxShadow: '4px 4px 0px #191a23',
                color: '#191a23',
              }}
            >
              🔑 Login করুন
            </button>
          </div>
        )}
      </div>

      {/* Comments List */}
      <div className="space-y-5">
        {comments.length === 0 && (
          <div
            className="bg-white p-8 text-center"
            style={{ border: '2px solid #e5e7eb', borderRadius: '12px' }}
          >
            <p className="text-4xl mb-2">💭</p>
            <p className="font-black text-gray-400">এখনো কোনো মন্তব্য নেই। প্রথম মন্তব্য করুন!</p>
          </div>
        )}

        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white p-4 md:p-5"
            style={{ border: '3px solid #191a23', boxShadow: '3px 3px 0px #191a23' }}
          >
            {/* Comment header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Avatar name={comment.authorName} />
                <div className="min-w-0">
                  <p className="font-black text-sm truncate">
                    {comment.authorName}
                    {comment.authorEmail === ADMIN_EMAIL && (
                      <span
                        className="ml-2 text-xs px-2 py-0.5 rounded"
                        style={{ backgroundColor: '#B9FF66', border: '1px solid #191a23' }}
                      >
                        Admin
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">{timeAgo(comment.createdAt)}</p>
                </div>
              </div>
              <ThreeDotMenu
                canDelete={canDeleteComment(comment.authorEmail)}
                onDelete={() => deleteComment(comment.id)}
              />
            </div>

            {/* Comment text */}
            <p className="mt-3 text-sm md:text-base leading-relaxed">{comment.text}</p>

            {/* Reply button */}
            <div className="mt-3">
              {user ? (
                <button
                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                  className="text-xs font-black uppercase hover:opacity-70 transition-opacity"
                  style={{ color: '#191a23' }}
                >
                  💬 Reply {comment.replies.length > 0 && `(${comment.replies.length})`}
                </button>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="text-xs font-bold text-gray-400 hover:text-black transition-colors"
                >
                  Reply করতে login করুন
                </button>
              )}
            </div>

            {/* Reply input */}
            {replyingTo === comment.id && (
              <ReplyBox
                onSubmit={(text) => addReply(comment.id, text)}
                onCancel={() => setReplyingTo(null)}
              />
            )}

            {/* Replies */}
            {comment.replies.length > 0 && (
              <div className="mt-4 ml-4 md:ml-10 space-y-3 pl-4 border-l-4" style={{ borderColor: '#B9FF66' }}>
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="flex items-start gap-2">
                    <Avatar name={reply.authorName} size={28} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="font-black text-xs truncate">
                          {reply.authorName}
                          <span className="ml-2 font-normal text-gray-400">{timeAgo(reply.createdAt)}</span>
                        </p>
                        <ThreeDotMenu
                          canDelete={canDeleteComment(reply.authorEmail)}
                          onDelete={() => deleteReply(comment.id, reply.id)}
                        />
                      </div>
                      <p className="text-sm mt-0.5 leading-relaxed">{reply.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
