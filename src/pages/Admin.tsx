import React, { useState, useEffect } from 'react';
import { auth, db, googleProvider, signInWithPopup, onAuthStateChanged, collection, addDoc, getDocs, query, orderBy, onSnapshot, deleteDoc, doc, updateDoc, OperationType, handleFirestoreError } from '../firebase';
import { User, LogIn, LogOut, Plus, Trash2, Edit2, X, Save, AlertCircle } from 'lucide-react';
import { ContentItem } from '../types';
import { APP_LOGO } from '../constants';
import { motion } from 'motion/react';

export function AdminPanel() {
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<ContentItem[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    thumbnail: '',
    category: 'news',
    description: '',
  });

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Check if user is admin (by email or by role in Firestore)
        const isAdminEmail = currentUser.email === "info.samitv.bd@gmail.com";
        setIsAdmin(isAdminEmail);
        
        // Load content (only news)
        const q = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
        const unsubscribeContent = onSnapshot(q, (snapshot) => {
          const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContentItem));
          setContent(items.filter(i => i.category === 'news'));
        }, (error) => {
          handleFirestoreError(error, OperationType.LIST, 'content');
        });

        setLoading(false);
        return () => unsubscribeContent();
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = () => auth.signOut();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;

    try {
      const data = {
        ...formData,
        isLive: false,
        createdAt: new Date(),
        authorUid: user.uid
      };

      if (editingId) {
        await updateDoc(doc(db, 'content', editingId), data);
        setEditingId(null);
      } else {
        await addDoc(collection(db, 'content'), data);
      }

      setFormData({
        title: '',
        thumbnail: '',
        category: 'news',
        description: '',
      });
      setIsAdding(false);
    } catch (error) {
      handleFirestoreError(error, editingId ? OperationType.UPDATE : OperationType.CREATE, 'content');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this news item?")) return;
    try {
      await deleteDoc(doc(db, 'content', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'content');
    }
  };

  const startEdit = (item: ContentItem) => {
    setFormData({
      title: item.title,
      thumbnail: item.thumbnail,
      category: 'news',
      description: item.description,
    });
    setEditingId(item.id);
    setIsAdding(true);
  };

  if (loading) return <div className="p-10 text-center">Loading Admin Panel...</div>;

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center space-y-6">
        <div className="w-24 h-24 bg-white rounded-2xl shadow-xl p-4 flex items-center justify-center">
          <img src={APP_LOGO} alt="Sami TV" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-gray-500">Please sign in to manage Sami TV News.</p>
        </div>
        <button 
          onClick={handleLogin}
          className="flex items-center space-x-3 bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl shadow-sm hover:bg-gray-50 transition-colors"
        >
          <LogIn className="w-5 h-5" />
          <span className="font-semibold">Sign in with Google</span>
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center space-y-4">
        <AlertCircle className="w-16 h-16 text-red-500" />
        <h1 className="text-2xl font-bold text-gray-900">Access Denied</h1>
        <p className="text-gray-500">You do not have permission to access the admin panel.</p>
        <button onClick={handleLogout} className="text-red-600 font-bold">Sign Out</button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">News Dashboard</h1>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-600">
          <LogOut className="w-6 h-6" />
        </button>
      </div>

      <button 
        onClick={() => {
          setIsAdding(true);
          setEditingId(null);
          setFormData({ title: '', thumbnail: '', category: 'news', description: '' });
        }}
        className="w-full bg-red-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-red-600/20 active:scale-95 transition-transform"
      >
        <Plus className="w-5 h-5" />
        <span>Add New News</span>
      </button>

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Manage News</h2>
        <div className="grid grid-cols-1 gap-4">
          {content.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center space-x-4 shadow-sm">
              <img src={item.thumbnail} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-900 truncate">{item.title}</h3>
                <p className="text-[10px] text-gray-500 uppercase font-bold">NEWS ITEM</p>
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={() => startEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit2 className="w-5 h-5" />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            className="bg-white w-full max-w-md rounded-t-[32px] sm:rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{editingId ? 'Edit News' : 'Add News'}</h2>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">News Title</label>
                <input 
                  required
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all"
                  placeholder="Enter news title"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Thumbnail URL</label>
                <input 
                  required
                  type="url" 
                  value={formData.thumbnail}
                  onChange={e => setFormData({...formData, thumbnail: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all"
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full News Description</label>
                <textarea 
                  required
                  rows={6}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all resize-none"
                  placeholder="Enter full news details..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-red-600/20 active:scale-95 transition-transform mt-4"
              >
                <Save className="w-5 h-5" />
                <span>{editingId ? 'Update News' : 'Save News'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
