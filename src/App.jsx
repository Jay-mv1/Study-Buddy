import React, { useState } from 'react';
import { 
  BookOpen, Users, ShoppingBag, Briefcase, Calendar, CheckCircle2, 
  Search, Filter, Star, Clock, MapPin, Award, ArrowRight, ShieldCheck, 
  Lock, Mail, User, LogOut, MessageSquare, Plus, Check, ShoppingCart, 
  Trash2, AlertCircle, Sparkles, ExternalLink, Compass, BookMarked, Layers,
  ChevronRight, Terminal, DollarSign, Send, CheckSquare, Heart, Share2, Edit3, Camera, Bell
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [authView, setAuthView] = useState('login'); // 'login' or 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [careerGoal, setCareerGoal] = useState('Computer Science & AI');
  const [universityInput, setUniversityInput] = useState('Loni Kalbhor University');
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Navigation tab: 'dashboard', 'libraries', 'peers', 'store', 'career', 'profile'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Libraries Booking State with Interactive Map Location
  const [selectedMapLibrary, setSelectedMapLibrary] = useState({
    name: 'Loni Kalbhor Public Library',
    address: 'Main Road, Loni Kalbhor, Pune',
    distance: '0.2 miles away',
    availablePods: 14,
    mapQuery: 'Loni+Kalbhor+Public+Library+Pune'
  });
  const [selectedDate, setSelectedDate] = useState('2026-10-15');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM - 01:00 PM');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookings, setBookings] = useState([
    { id: 'B-101', library: 'Loni Kalbhor Public Library', seat: 'Seat 14 (Quiet Zone)', date: '2026-10-12', time: '09:00 AM - 12:00 PM' }
  ]);

  // Nearby map library pins for interactive selection around Loni Kalbhor and Pune
  const mapLibraries = [
    { name: 'Loni Kalbhor Public Library', address: 'Main Road, Loni Kalbhor, Pune', distance: '0.2 miles away', availablePods: 14, mapQuery: 'Loni+Kalbhor+Public+Library+Pune' },
    { name: 'Rayat Abhyasika & Study Centre', address: 'Near Station, Loni Kalbhor', distance: '0.8 miles away', availablePods: 8, mapQuery: 'Rayat+Abhyasika+Loni+Kalbhor' },
    { name: 'Swami Vivekananda Study Room', address: 'Hadapsar-Loni Road, Pune', distance: '2.1 miles away', availablePods: 22, mapQuery: 'Swami+Vivekananda+Study+Room+Pune' },
    { name: 'Pune Cyber City Library', address: 'Magarpatta, Pune', distance: '3.5 miles away', availablePods: 5, mapQuery: 'Magarpatta+Library+Pune' }
  ];

  const [peerFilter, setPeerFilter] = useState('All');
  const [chatPeer, setChatPeer] = useState(null);
  const [chatMessages, setChatMessages] = useState({});
  const [chatInput, setChatInput] = useState('');

  // Dynamic Peers List (Cleaned up mock records without duplicate names)
  const [peersList, setPeersList] = useState([
    { id: 1, name: 'Aarav Sharma', goal: 'Computer Science & AI', university: 'Loni Kalbhor University', skills: ['Python', 'React', 'AI'], rating: 4.9, avatar: 'https://placehold.co/150x150/2563eb/ffffff?text=AS', email: 'aarav@university.edu' },
    { id: 2, name: 'Priya Patel', goal: 'Data Science', university: 'Pune Tech Institute', skills: ['Pandas', 'SQL', 'ML'], rating: 4.8, avatar: 'https://placehold.co/150x150/0284c7/ffffff?text=PP', email: 'priya@university.edu' },
    { id: 3, name: 'Rohan Deshmukh', goal: 'Cyber Security', university: 'Loni Kalbhor University', skills: ['Networking', 'Linux', 'Security'], rating: 4.7, avatar: 'https://placehold.co/150x150/1d4ed8/ffffff?text=RD', email: 'rohan@university.edu' }
  ]);

  // AI Chatbot State & Handler
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiChatMessages, setAiChatMessages] = useState([]);

  const handleSendMessage = () => {
    if (!aiChatInput.trim()) return;

    const userMsg = aiChatInput.trim();
    const updatedMessages = [...aiChatMessages, { sender: 'user', text: userMsg }];
    setAiChatMessages(updatedMessages);
    setAiChatInput('');

    setTimeout(() => {
      let reply = "That's a great question! Keep focusing on your core milestones and practicing regularly.";
      const lower = userMsg.toLowerCase();

      if (lower.includes('dsa') || lower.includes('coding') || lower.includes('array') || lower.includes('python')) {
        reply = "⚡ For DSA and coding, master arrays, pointers, and sorting algorithms. Check out the Study Material Store for recommended programming guides!";
      } 
      else if (lower.includes('library') || lower.includes('study pod') || lower.includes('quiet') || lower.includes('book')) {
        reply = "🏛️ You can reserve quiet study spots like Rayat Abhyasika or Swami Vivekananda Study Room right from the Libraries tab!";
      } 
      else if (lower.includes('peer') || lower.includes('buddy') || lower.includes('connect') || lower.includes('directory')) {
        reply = "🤝 Head over to the Peer Directory tab to connect with fellow students who share your career goals and study interests.";
      } 
      else if (lower.includes('exam') || lower.includes('career') || lower.includes('tracker') || lower.includes('certification')) {
        reply = "🎯 Stay on top of your schedule by logging and monitoring your upcoming exams and certifications in the Career & Exams tab.";
      } 
      else if (lower.includes('store') || lower.includes('buy') || lower.includes('material') || lower.includes('notes')) {
        reply = "📚 Browse our Study Material Store to find essential semester textbooks, notes, and reference guides.";
      } 
      else if (lower.includes('profile') || lower.includes('edit') || lower.includes('account')) {
        reply = "⚙️ You can update your personal details, academic standing, and career goals anytime under your Profile tab.";
      }
      else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        reply = `👋 Hello ${user?.name || 'Student'}! How can I help you navigate StudySphere today?`;
      }

      setAiChatMessages([...updatedMessages, { sender: 'ai', text: reply }]);
    }, 400);
  };

  const [sentRequests, setSentRequests] = useState({}); 
  const [incomingRequests, setIncomingRequests] = useState([]); 
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Store State
  const [cart, setCart] = useState([]);
  const [storeCategory, setStoreCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Career Tracker State
  const [milestones, setMilestones] = useState([
    { id: 1, title: 'Complete Data Structures & Algorithms Fundamentals', category: 'Skills', completed: true },
    { id: 2, title: 'Build Full-Stack Capstone Project', category: 'Portfolio', completed: true },
    { id: 3, title: 'Contribute to 2 Open Source Repositories', category: 'Experience', completed: false },
    { id: 4, title: 'Mock Technical Interview with Peer', category: 'Interview Prep', completed: false },
  ]);
  const [newMilestoneText, setNewMilestoneText] = useState('');
  const [newMilestoneCategory, setNewMilestoneCategory] = useState('Skills');

  const [exams, setExams] = useState([
    { id: 1, name: 'AWS Certified Solutions Architect', date: '2026-11-20', status: 'Registered' },
    { id: 2, name: 'Advanced System Design Final', date: '2026-10-28', status: 'Preparing' },
    { id: 3, name: 'Google Cloud Professional ML Engineer', date: '2026-12-15', status: 'Planning' },
  ]);
  const [newExamName, setNewExamName] = useState('');
  const [newExamDate, setNewExamDate] = useState('');

  // Profile State
  const [userBio, setUserBio] = useState('Student at Loni Kalbhor & Pune, passionate about computer science, networking, and collaborative learning.');
  const [userUniversity, setUserUniversity] = useState('Loni Kalbhor University');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempName, setTempName] = useState('');
  const [tempBio, setTempBio] = useState(userBio);
  const [tempUniversity, setTempUniversity] = useState(userUniversity);

  // Social feed posts
  const [userPosts, setUserPosts] = useState([
    { id: 1, content: 'Just finished setting up my study group for exams in Loni Kalbhor! 🚀 Anyone want to collaborate?', likes: 14, comments: 3, time: '2 hours ago' },
    { id: 2, content: 'Booked a quiet study pod at Loni Kalbhor Public Library for tomorrow morning. Highly recommend!', likes: 8, comments: 1, time: 'Yesterday' }
  ]);
  const [newPostContent, setNewPostContent] = useState('');

  // Mock data for Store
  const storeItems = [
    { id: 1, title: 'Cracking the Coding Interview (6th Edition)', author: 'Gayle Laakmann McDowell', price: 34.99, category: 'Books', rating: 4.9, image: 'https://placehold.co/300x400/2563eb/ffffff?text=CTCI' },
    { id: 2, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', price: 42.50, category: 'Books', rating: 5.0, image: 'https://placehold.co/300x400/0284c7/ffffff?text=DDIA' },
    { id: 3, title: 'Ultimate System Design Masterclass Notes', author: 'Nexus Tech Academy', price: 19.99, category: 'Notes', rating: 4.8, image: 'https://placehold.co/300x400/1d4ed8/ffffff?text=System+Design' },
    { id: 4, title: 'Deep Learning Specialization Study Cheatsheets', author: 'AI Scholars Hub', price: 14.99, category: 'Notes', rating: 4.7, image: 'https://placehold.co/300x400/0ea5e9/ffffff?text=Deep+Learning' },
    { id: 5, title: 'Python for Data Analysis & Machine Learning E-Guide', author: 'Dr. Evelyn Wright', price: 24.00, category: 'E-Guides', rating: 4.9, image: 'https://placehold.co/300x400/3b82f6/ffffff?text=Python+ML' },
    { id: 6, title: 'Clean Code: A Handbook of Agile Software Craftsmanship', author: 'Robert C. Martin', price: 38.00, category: 'Books', rating: 4.8, image: 'https://placehold.co/300x400/1e40af/ffffff?text=Clean+Code' },
  ];

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    
    if (!name && authView === 'signup') {
      const derived = email.split('@')[0];
      setName(derived.charAt(0).toUpperCase() + derived.slice(1));
    }

    if (authView === 'signup' && !isVerifying) {
      setIsVerifying(true);
      return;
    }
    completeLogin();
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (verificationCode.length >= 4) {
      completeLogin();
    }
  };

  const completeLogin = () => {
    let finalName = name.trim();
    if (!finalName) {
      const derived = email.split('@')[0];
      finalName = derived.charAt(0).toUpperCase() + derived.slice(1);
    }

    const newUserObj = {
      id: Date.now(),
      name: finalName,
      email: email,
      careerGoal: careerGoal,
      university: userUniversity,
      avatar: `https://placehold.co/150x150/2563eb/ffffff?text=${finalName.charAt(0)}`
    };

    setUser(newUserObj);
    setTempName(finalName);
    setTempUniversity(userUniversity);

    // Register user into peers list safely without creating duplicates
    const isAlreadyInPeers = peersList.some(p => p.email === email || p.name.toLowerCase() === finalName.toLowerCase());
    if (!isAlreadyInPeers) {
      setPeersList([
        {
          id: newUserObj.id,
          name: newUserObj.name,
          goal: newUserObj.careerGoal,
          university: newUserObj.university,
          skills: ['React', 'JavaScript', 'Networking'],
          rating: 5.0,
          avatar: newUserObj.avatar,
          email: newUserObj.email
        },
        ...peersList
      ]);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setAuthView('login');
    setEmail('');
    setPassword('');
    setName('');
    setIsVerifying(false);
    setVerificationCode('');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-white text-slate-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-100 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-sky-100 rounded-full blur-3xl pointer-events-none"></div>

          <div className="text-center mb-8 relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-blue-600 to-sky-500 rounded-2xl shadow-lg shadow-blue-500/20 mb-4 text-white">
              <BookOpen className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Study Buddy App</h1>
            <p className="text-sm text-slate-500 mt-1">Loni Kalbhor & Pune Student Portal</p>
          </div>

          {!isVerifying ? (
            <form onSubmit={handleAuthSubmit} className="space-y-4 relative z-10">
              <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setAuthView('login')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${authView === 'login' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthView('signup')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${authView === 'signup' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Register
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jayesh"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">College Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jayesh@university.edu"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                  />
                </div>
              </div>

              {authView === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Primary Career Goal</label>
                    <select
                      value={careerGoal}
                      onChange={(e) => setCareerGoal(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    >
                      <option value="Computer Science & AI">Computer Science & AI</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Cyber Security">Cyber Security</option>
                      <option value="Cloud Architecture">Cloud Architecture</option>
                      <option value="Software Engineering">Software Engineering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Institution / College</label>
                    <input
                      type="text"
                      value={userUniversity}
                      onChange={(e) => setUserUniversity(e.target.value)}
                      placeholder="Loni Kalbhor University"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-500/25 hover:opacity-95 transition-all flex items-center justify-center space-x-2"
              >
                <span>{authView === 'login' ? 'Sign In to Dashboard' : 'Continue to Verification'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="space-y-6 text-center relative z-10">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Student ID Verification</h2>
              <p className="text-xs text-slate-500">
                We've sent a 4-digit verification code to <span className="text-blue-600 font-medium">{email}</span>. (Hint: enter any 4 digits, e.g. 1234)
              </p>
              
              <div className="flex justify-center space-x-3">
                <input
                  type="text"
                  maxLength="4"
                  required
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder="1234"
                  className="w-40 bg-slate-50 border border-blue-300 rounded-xl py-3 text-center text-2xl tracking-widest font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-500/25 hover:opacity-95 transition-all"
              >
                Verify & Join Peer Registry
              </button>
              <button
                type="button"
                onClick={() => setIsVerifying(false)}
                className="text-xs text-slate-500 hover:text-slate-800 underline"
              >
                Back to registration
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-100 text-center text-xs text-slate-400 relative z-10">
            Secure Student Authentication • Loni Kalbhor & Pune 2026
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 shadow-sm">
        <div>
          <div className="p-6 flex items-center space-x-3 border-b border-slate-100">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-sky-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-tight text-slate-900">Study Buddy App</h2>
              <span className="text-[10px] text-blue-600 font-semibold px-1.5 py-0.5 bg-blue-50 rounded border border-blue-200">Loni Kalbhor / Pune</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Compass },
              { id: 'libraries', label: 'Libraries & Google Maps', icon: MapPin },
              { id: 'peers', label: 'Study with Peers', icon: Users },
              { id: 'store', label: 'Study Materials', icon: ShoppingBag },
              { id: 'career', label: 'Career & Exams', icon: Briefcase },
              { id: 'profile', label: 'Student Profile', icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div 
            onClick={() => setActiveTab('profile')}
            className="flex items-center space-x-3 mb-3 p-2 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:border-blue-300 transition-all"
          >
            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center font-bold text-sm text-white overflow-hidden shadow-sm">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden flex-1">
              <div className="text-xs font-semibold text-slate-900 truncate">{user.name}</div>
              <div className="text-[10px] text-blue-600 truncate font-medium">{user.careerGoal}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600 text-xs font-medium transition-all border border-slate-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 overflow-y-auto max-h-screen bg-slate-50">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Active Workspace</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-blue-600 capitalize">{activeTab}</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100 text-xs text-blue-700">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Goal: <strong className="text-slate-900">{user.careerGoal}</strong></span>
            </div>

            {/* Notification Bell with Dropdown Modal */}
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-200 transition-all text-slate-700"
                title="Incoming Requests"
              >
                <Bell className="w-4 h-4" />
                {incomingRequests.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow">
                    {incomingRequests.length}
                  </span>
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <h4 className="font-bold text-xs text-slate-900 flex items-center space-x-2">
                      <Bell className="w-3.5 h-3.5 text-blue-600" />
                      <span>Connection Requests ({incomingRequests.length})</span>
                    </h4>
                    <button onClick={() => setIsNotificationsOpen(false)} className="text-slate-400 hover:text-slate-700 text-xs">✕</button>
                  </div>

                  {incomingRequests.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs">No pending connection requests.</div>
                  ) : (
                    <div className="space-y-3">
                      {incomingRequests.map((req) => (
                        <div key={req.id} className="bg-slate-50 border border-slate-200 p-3 rounded-2xl space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-slate-900">{req.senderName}</span>
                            <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">{req.goal}</span>
                          </div>
                          <p className="text-[11px] text-slate-500">Wants to connect as a study buddy with you.</p>
                          <div className="flex items-center space-x-2 pt-1">
                            <button
                              onClick={() => {
                                setSentRequests(prev => ({ ...prev, [req.senderId]: 'accepted' }));
                                setIncomingRequests(incomingRequests.filter(item => item.id !== req.id));
                                alert(`You are now connected with ${req.senderName}!`);
                              }}
                              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-medium py-1.5 rounded-xl shadow-xs"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => {
                                setIncomingRequests(incomingRequests.filter(item => item.id !== req.id));
                              }}
                              className="px-3 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-medium py-1.5 rounded-xl"
                            >
                              Decline
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Cart Trigger button */}
            <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-200 transition-all text-slate-700"
            >
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </header>

        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-sky-600 text-white border border-blue-500 rounded-3xl p-8 shadow-xl">
                <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="max-w-2xl relative z-10">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-4 backdrop-blur-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Welcome back, {user.name}!</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
                    Ready to accelerate your <span className="underline decoration-sky-300 underline-offset-4">{user.careerGoal}</span> journey in Loni Kalbhor & Pune?
                  </h1>
                  <p className="text-blue-100 text-sm leading-relaxed mb-6">
                    You have {bookings.length} library booking active, 1 pending exam countdown, and your profile is live in the peer registry.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button 
                      onClick={() => setActiveTab('libraries')}
                      className="bg-white text-blue-700 hover:bg-blue-50 font-semibold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center space-x-2"
                    >
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>Explore Loni Kalbhor & Pune Libraries</span>
                    </button>
                    <button 
                      onClick={() => setActiveTab('peers')}
                      className="bg-blue-700/80 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-3 rounded-xl border border-blue-400/30 transition-all flex items-center space-x-2"
                    >
                      <Users className="w-4 h-4" />
                      <span>View Registered Peers</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Bookings', value: bookings.length, icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Registered Peers', value: peersList.length, icon: Users, color: 'text-sky-600', bg: 'bg-sky-50' },
                  { label: 'Milestones Completed', value: `${milestones.filter(m => m.completed).length}/${milestones.length}`, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Upcoming Exams', value: exams.length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center space-x-4 shadow-sm">
                      <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold tracking-tight text-slate-900">{stat.value}</div>
                        <div className="text-xs text-slate-500">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:col-span-2 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>Your Study Pod Reservations</span>
                    </h3>
                    <button onClick={() => setActiveTab('libraries')} className="text-xs text-blue-600 hover:underline font-medium">View Map</button>
                  </div>
                  {bookings.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No active library bookings right now.</p>
                  ) : (
                    <div className="space-y-3">
                      {bookings.map((b, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between">
                          <div>
                            <div className="font-semibold text-sm text-slate-900">{b.library}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{b.seat} • {b.date} ({b.time})</div>
                          </div>
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">
                            Confirmed
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2 mb-4">
                      <Briefcase className="w-4 h-4 text-sky-600" />
                      <span>Career Milestone Tracker</span>
                    </h3>
                    <div className="space-y-3">
                      {milestones.slice(0, 3).map((m) => (
                        <div key={m.id} className="flex items-start space-x-3">
                          <input 
                            type="checkbox" 
                            checked={m.completed} 
                            onChange={() => {
                              setMilestones(milestones.map(item => item.id === m.id ? {...item, completed: !item.completed} : item));
                            }}
                            className="mt-1 rounded bg-slate-50 border-slate-300 text-blue-600 focus:ring-0" 
                          />
                          <span className={`text-xs ${m.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{m.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('career')}
                    className="w-full mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium py-2.5 rounded-xl border border-slate-200 transition-all text-center"
                  >
                    Open Career & Exam Hub
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* LIBRARIES TAB */}
          {activeTab === 'libraries' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Libraries & Study Pods in Loni Kalbhor & Pune</h2>
                <p className="text-slate-500 text-sm">Discover local study centers on the interactive map and reserve quiet pods.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                    <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span>Google Maps View: {selectedMapLibrary.name}</span>
                      </div>
                      <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded border border-blue-200">
                        {selectedMapLibrary.distance}
                      </span>
                    </div>

                    <div className="w-full h-80 bg-slate-200 relative">
                      <iframe
                        title="Google Maps Libraries Loni Kalbhor Pune"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        src={`https://maps.google.com/maps?q=${selectedMapLibrary.mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      ></iframe>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {mapLibraries.map((lib, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setSelectedMapLibrary(lib)}
                        className={`cursor-pointer bg-white border rounded-2xl p-4 shadow-xs transition-all ${
                          selectedMapLibrary.name === lib.name ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-500/10' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-bold text-xs text-slate-900">{lib.name}</h4>
                          <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                            {lib.availablePods} pods
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mb-2">{lib.address}</p>
                        <div className="text-[10px] font-medium text-slate-600 flex items-center space-x-1">
                          <Compass className="w-3 h-3 text-blue-500" />
                          <span>{lib.distance}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <span>Book Pod @ {selectedMapLibrary.name}</span>
                    </h3>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Select Date</label>
                      <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Time Slot</label>
                      <select 
                        value={selectedTimeSlot}
                        onChange={(e) => setSelectedTimeSlot(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                      >
                        <option>09:00 AM - 12:00 PM</option>
                        <option>12:30 PM - 03:30 PM</option>
                        <option>04:00 PM - 07:00 PM</option>
                        <option>07:30 PM - 10:30 PM</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-2">Select Seat / Pod</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Pod A1', 'Pod A2', 'Quiet Carrel 1', 'Quiet Carrel 2', 'Mac Workstation', 'Dual Monitor 3'].map((seat) => (
                          <button
                            key={seat}
                            onClick={() => setSelectedSeat(seat)}
                            className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                              selectedSeat === seat 
                                ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50/20'
                            }`}
                          >
                            {seat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={!selectedSeat}
                    onClick={() => {
                      if (selectedSeat) {
                        setBookings([...bookings, {
                          id: `B-${Math.floor(Math.random()*900+100)}`,
                          library: selectedMapLibrary.name,
                          seat: selectedSeat,
                          date: selectedDate,
                          time: selectedTimeSlot
                        }]);
                        setSelectedSeat(null);
                      }
                    }}
                    className={`w-full py-3 rounded-xl font-medium text-xs shadow transition-all ${
                      selectedSeat ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20' : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Confirm Booking Reservation
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PEERS TAB */}
          {activeTab === 'peers' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Find Study Buddies</h2>
                  <p className="text-slate-500 text-sm">Connect with registered students in Loni Kalbhor & Pune matching your career goals.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Computer Science & AI', 'Data Science', 'Cyber Security', 'Cloud Architecture'].map((goal) => (
                    <button
                      key={goal}
                      onClick={() => setPeerFilter(goal)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        peerFilter === goal 
                          ? 'bg-blue-600 text-white shadow-sm' 
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Always render the logged-in user first cleanly with the 'You' badge */}
                <div className="bg-white border-2 border-blue-600 rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden bg-blue-50/10">
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl text-white font-bold flex items-center justify-center text-lg shadow-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                            <span>{user.name}</span>
                            <span className="text-[9px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded">You</span>
                          </h3>
                          <p className="text-xs text-slate-500">{user.university}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 text-amber-700 text-xs font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>5.0</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-100 mb-3">
                        Goal: {user.careerGoal}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['React', 'JavaScript', 'Networking'].map((skill, sIdx) => (
                          <span key={sIdx} className="text-[10px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 font-mono">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-center">
                    <span className="text-xs font-medium text-blue-600">Your Active Profile</span>
                  </div>
                </div>

                {/* Render other peers, filtering out any duplicate entry matching the logged-in user's name or email */}
                {peersList
                  .filter(peer => {
                    const isSameName = peer.name.toLowerCase() === user.name.toLowerCase();
                    const isSameEmail = peer.email && peer.email === user.email;
                    return !isSameName && !isSameEmail && (peerFilter === 'All' || peer.goal === peerFilter);
                  })
                  .map((peer) => {
                    const requestStatus = sentRequests[peer.id];

                    return (
                      <div key={peer.id} className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <img src={peer.avatar} alt={peer.name} className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-xs" />
                              <div>
                                <h3 className="font-bold text-sm text-slate-900">{peer.name}</h3>
                                <p className="text-xs text-slate-500">{peer.university || 'Loni Kalbhor University'}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 text-amber-700 text-xs font-semibold">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                              <span>{peer.rating}</span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-100 mb-3">
                              Goal: {peer.goal}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {peer.skills.map((skill, sIdx) => (
                                <span key={sIdx} className="text-[10px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 font-mono">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-4 border-t border-slate-100">
                          {requestStatus === 'accepted' ? (
                            <button
                              onClick={() => setChatPeer(peer)}
                              className="flex-1 py-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl font-medium text-xs flex items-center justify-center space-x-2"
                            >
                              <MessageSquare className="w-4 h-4 text-emerald-600" />
                              <span>Connected Study Buddy</span>
                            </button>
                          ) : requestStatus === 'pending' ? (
                            <button disabled className="flex-1 py-2.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl font-medium text-xs">
                              Request Sent (Pending...)
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setSentRequests(prev => ({ ...prev, [peer.id]: 'pending' }));
                                setIncomingRequests(prev => [
                                  {
                                    id: Date.now(),
                                    senderName: user.name,
                                    senderId: user.id,
                                    goal: user.careerGoal,
                                    targetEmail: peer.email
                                  },
                                  ...prev
                                ]);

                                alert(`Success! Connection request sent to ${peer.name}.`);
                              }}
                              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium text-xs shadow-sm shadow-blue-500/20 transition-all"
                            >
                              Connect & Match
                            </button>
                          )}

                          {requestStatus === 'accepted' && (
                            <button
                              onClick={() => setChatPeer(peer)}
                              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 transition-all"
                            >
                              <MessageSquare className="w-4 h-4 text-blue-600" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

              {chatPeer && (
                <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col h-[500px]">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                      <div className="flex items-center space-x-3">
                        <img src={chatPeer.avatar} alt={chatPeer.name} className="w-10 h-10 rounded-xl object-cover" />
                        <div>
                          <div className="font-bold text-sm text-slate-900">{chatPeer.name}</div>
                          <div className="text-[10px] text-emerald-600 flex items-center space-x-1 font-medium">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            <span>Active Study Partner</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setChatPeer(null)}
                        className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2 py-1 rounded-lg bg-slate-100"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
                      <div className="bg-white border border-slate-200 p-3 rounded-2xl max-w-[80%] text-xs text-slate-700 shadow-xs">
                        Hey there! Ready to collaborate on our {chatPeer.goal} career path milestones?
                      </div>
                      {(chatMessages[chatPeer.id] || []).map((msg, mIdx) => (
                        <div key={mIdx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`p-3 rounded-2xl max-w-[80%] text-xs shadow-xs ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 border-t border-slate-200 bg-white flex items-center space-x-2">
                      <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && chatInput.trim()) {
                            const list = chatMessages[chatPeer.id] || [];
                            setChatMessages({ ...chatMessages, [chatPeer.id]: [...list, { sender: 'user', text: chatInput }] });
                            setChatInput('');
                          }
                        }}
                        placeholder="Type a message to your study buddy..." 
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
                      />
                      <button 
                        onClick={() => {
                          if (chatInput.trim()) {
                            const list = chatMessages[chatPeer.id] || [];
                            setChatMessages({ ...chatMessages, [chatPeer.id]: [...list, { sender: 'user', text: chatInput }] });
                            setChatInput('');
                          }
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-xl transition-all shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STORE TAB */}
          {activeTab === 'store' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Study Materials & Textbooks Store</h2>
                  <p className="text-slate-500 text-sm">Browse textbooks, verified notes, and e-guides curated from top web resources.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Books', 'Notes', 'E-Guides'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setStoreCategory(cat)}
                      className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all ${
                        storeCategory === cat ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {storeItems
                  .filter(item => storeCategory === 'All' || item.category === storeCategory)
                  .map((item) => {
                    const isInCart = cart.some(c => c.id === item.id);
                    return (
                      <div key={item.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="h-48 overflow-hidden bg-slate-100 relative">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500" />
                            <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-semibold text-blue-600 border border-slate-200 shadow-xs">
                              {item.category}
                            </span>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center space-x-1 text-amber-500 text-xs font-semibold mb-2">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                              <span>{item.rating}</span>
                              <span className="text-slate-400">• {item.author}</span>
                            </div>
                            <h3 className="font-bold text-sm text-slate-900 mb-2 leading-snug">{item.title}</h3>
                            <div className="text-lg font-extrabold text-blue-600">${item.price.toFixed(2)}</div>
                          </div>
                        </div>

                        <div className="p-5 pt-0">
                          <button
                            onClick={() => {
                              if (!isInCart) {
                                setCart([...cart, item]);
                                setIsCartOpen(true);
                              } else {
                                setCart(cart.filter(c => c.id !== item.id));
                              }
                            }}
                            className={`w-full py-2.5 rounded-xl font-medium text-xs transition-all flex items-center justify-center space-x-2 ${
                              isInCart 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm shadow-blue-500/20'
                            }`}
                          >
                            <ShoppingCart className="w-4 h-4" />
                            <span>{isInCart ? 'Added to Cart' : 'Add to Cart'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {isCartOpen && (
                <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
                  <div className="bg-white border-l border-slate-200 w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-right">
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                        <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                          <ShoppingCart className="w-5 h-5 text-blue-600" />
                          <span>Study Material Cart ({cart.length})</span>
                        </h3>
                        <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-700 text-sm font-bold p-1">✕</button>
                      </div>

                      {checkoutSuccess ? (
                        <div className="text-center py-12 space-y-4">
                          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                            <Check className="w-8 h-8" />
                          </div>
                          <h4 className="font-bold text-lg text-slate-900">Purchase Successful!</h4>
                          <p className="text-xs text-slate-500">Digital textbooks and notes have been added to your library cloud access.</p>
                          <button
                            onClick={() => {
                              setCart([]);
                              setCheckoutSuccess(false);
                              setIsCartOpen(false);
                            }}
                            className="bg-blue-600 text-white text-xs font-medium px-6 py-2.5 rounded-xl shadow-sm"
                          >
                            Continue Learning
                          </button>
                        </div>
                      ) : cart.length === 0 ? (
                        <div className="text-center py-16 text-slate-400 text-xs">
                          Your cart is empty. Browse textbooks & notes above!
                        </div>
                      ) : (
                        <div className="space-y-4 max-h-[50vh] overflow-y-auto">
                          {cart.map((cItem, i) => (
                            <div key={i} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold text-xs text-slate-800">{cItem.title}</h4>
                                <div className="text-xs font-bold text-blue-600 mt-1">${cItem.price.toFixed(2)}</div>
                              </div>
                              <button 
                                onClick={() => setCart(cart.filter((_, idx) => idx !== i))}
                                className="text-slate-400 hover:text-red-600 p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {!checkoutSuccess && cart.length > 0 && (
                      <div className="border-t border-slate-100 pt-4 space-y-4">
                        <div className="flex items-center justify-between text-sm font-bold text-slate-900">
                          <span>Total Amount:</span>
                          <span className="text-blue-600">${cart.reduce((acc, item) => acc + item.price, 0).toFixed(2)}</span>
                        </div>
                        <button
                          onClick={() => setCheckoutSuccess(true)}
                          className="w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-500/25 text-xs"
                        >
                          Proceed to Secure Checkout
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CAREER TAB */}
          {activeTab === 'career' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Student Career & Exam Tracker</h2>
                <p className="text-slate-500 text-sm">Monitor milestones, job/internship applications, and upcoming certification or semester exams.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                      <Briefcase className="w-4 h-4 text-blue-600" />
                      <span>{user.careerGoal} Roadmap Milestones</span>
                    </h3>
                    <p className="text-xs text-slate-500">Check off competencies as you master them.</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
                    {milestones.filter(m => m.completed).length} of {milestones.length} Completed
                  </span>
                </div>

                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-sky-500 h-full transition-all duration-500" 
                    style={{ width: `${(milestones.filter(m => m.completed).length / (milestones.length || 1)) * 100}%` }}
                  ></div>
                </div>

                <div className="space-y-3">
                  {milestones.map((m) => (
                    <div key={m.id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input 
                          type="checkbox" 
                          checked={m.completed} 
                          onChange={() => setMilestones(milestones.map(item => item.id === m.id ? {...item, completed: !item.completed} : item))}
                          className="w-4 h-4 rounded bg-white border-slate-300 text-blue-600 focus:ring-0" 
                        />
                        <div>
                          <div className={`text-xs font-semibold ${m.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{m.title}</div>
                          <span className="text-[10px] text-blue-600 font-medium">{m.category}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => setMilestones(milestones.filter(item => item.id !== m.id))}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input 
                    type="text" 
                    placeholder="Add custom career milestone..." 
                    value={newMilestoneText}
                    onChange={(e) => setNewMilestoneText(e.target.value)}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
                  />
                  <select
                    value={newMilestoneCategory}
                    onChange={(e) => setNewMilestoneCategory(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none"
                  >
                    <option>Skills</option>
                    <option>Portfolio</option>
                    <option>Experience</option>
                    <option>Interview Prep</option>
                  </select>
                  <button
                    onClick={() => {
                      if (newMilestoneText.trim()) {
                        setMilestones([...milestones, { id: Date.now(), title: newMilestoneText, category: newMilestoneCategory, completed: false }]);
                        setNewMilestoneText('');
                      }
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    Add Milestone
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-sky-600" />
                    <span>Exam & Certification Countdown Tracker</span>
                  </h3>
                  <span className="text-xs text-slate-500">{exams.length} Active Exams</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exams.map((exam) => {
                    const daysRemaining = Math.max(0, Math.ceil((new Date(exam.date) - new Date()) / (1000 * 60 * 60 * 24)));
                    return (
                      <div key={exam.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] bg-sky-50 text-sky-700 font-semibold px-2 py-0.5 rounded border border-sky-200">
                              {exam.status}
                            </span>
                            <button onClick={() => setExams(exams.filter(e => e.id !== exam.id))} className="text-slate-400 hover:text-red-600">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="font-bold text-sm text-slate-900 mb-1">{exam.name}</h4>
                          <p className="text-xs text-slate-500">Date: {exam.date}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-xs text-slate-500">Countdown</span>
                          <span className="text-sm font-extrabold text-blue-600">{daysRemaining} Days Left</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <input 
                    type="text" 
                    placeholder="Exam or Certification Name" 
                    value={newExamName}
                    onChange={(e) => setNewExamName(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
                  />
                  <input 
                    type="date" 
                    value={newExamDate}
                    onChange={(e) => setNewExamDate(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
                  />
                  <button
                    onClick={() => {
                      if (newExamName.trim() && newExamDate) {
                        setExams([...exams, { id: Date.now(), name: newExamName, date: newExamDate, status: 'Registered' }]);
                        setNewExamName('');
                        setNewExamDate('');
                      }
                    }}
                    className="bg-sky-600 hover:bg-sky-500 text-white font-medium text-xs py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    Add Exam to Tracker
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="h-48 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute right-4 top-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs font-semibold flex items-center space-x-1">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Cover Photo</span>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-0 relative">
                  <div className="flex flex-col md:flex-row md:items-end justify-between -mt-16 mb-6 gap-4">
                    <div className="flex items-end space-x-4">
                      <div className="w-28 h-28 bg-white border-4 border-white rounded-3xl shadow-lg overflow-hidden bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div className="mb-1">
                        <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                        <p className="text-xs text-blue-600 font-medium">{user.careerGoal} • {user.university}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setIsEditingProfile(!isEditingProfile)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-200 transition-all"
                      >
                        {isEditingProfile ? 'Cancel' : 'Edit Profile'}
                      </button>
                    </div>
                  </div>

                  {isEditingProfile && (
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl mb-6 space-y-4">
                      <h3 className="font-bold text-sm text-slate-900">Edit Social Profile Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Display Name</label>
                          <input 
                            type="text" 
                            value={tempName}
                            onChange={(e) => setTempName(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">University</label>
                          <input 
                            type="text" 
                            value={tempUniversity}
                            onChange={(e) => setTempUniversity(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Bio / About Me</label>
                        <textarea 
                          rows="2"
                          value={tempBio}
                          onChange={(e) => setTempBio(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        ></textarea>
                      </div>
                      <button
                        onClick={() => {
                          const updatedUser = { 
                            ...user, 
                            name: tempName, 
                            university: tempUniversity 
                          };
                          setUser(updatedUser);
                          setUserBio(tempBio);

                          setPeersList(prevPeers => 
                            prevPeers.map(peer => 
                              peer.email === user.email 
                                ? { ...peer, name: tempName, university: tempUniversity } 
                                : peer
                            )
                          );

                          setIsEditingProfile(false);
                          alert("Profile updated successfully!");
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-sm"
                      >
                        Save Profile Changes
                      </button>
                    </div>
                  )}

                  {!isEditingProfile && (
                    <p className="text-xs text-slate-600 max-w-2xl leading-relaxed mb-6">
                      {userBio}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-6 py-4 border-t border-b border-slate-100 text-xs text-slate-600">
                    <div><strong className="text-slate-900 font-bold">148</strong> Followers</div>
                    <div><strong className="text-slate-900 font-bold">92</strong> Following</div>
                    <div><strong className="text-slate-900 font-bold">{bookings.length}</strong> Pod Bookings</div>
                    <div><strong className="text-slate-900 font-bold">0</strong> Study Buddies</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Share2 className="w-4 h-4 text-blue-600" />
                      <span>Share a Study Update or Question</span>
                    </h3>
                    <textarea 
                      rows="3"
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="What are you studying today? Share tips or ask your study peers..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    ></textarea>
                    <div className="flex justify-end">
                      <button
                        onClick={() => {
                          if (newPostContent.trim()) {
                            setUserPosts([
                              { id: Date.now(), content: newPostContent, likes: 0, comments: 0, time: 'Just now' },
                              ...userPosts
                            ]);
                            setNewPostContent('');
                          }
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all"
                      >
                        Post Update
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {userPosts.map((post) => (
                      <div key={post.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl text-white font-bold flex items-center justify-center text-xs">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-xs text-slate-900">{user.name}</div>
                              <div className="text-[10px] text-slate-400">{post.time}</div>
                            </div>
                          </div>
                          <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded">
                            {user.careerGoal}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{post.content}</p>
                        <div className="flex items-center space-x-6 pt-3 border-t border-slate-100 text-xs text-slate-500">
                          <button 
                            onClick={() => {
                              setUserPosts(userPosts.map(p => p.id === post.id ? {...p, likes: p.likes + 1} : p));
                            }}
                            className="flex items-center space-x-1.5 hover:text-blue-600 transition-colors"
                          >
                            <Heart className="w-4 h-4 text-blue-500 fill-blue-500/20" />
                            <span>{post.likes} Likes</span>
                          </button>
                          <div className="flex items-center space-x-1.5">
                            <MessageSquare className="w-4 h-4 text-slate-400" />
                            <span>{post.comments} Comments</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Badges & Achievements</span>
                    </h3>
                    <div className="space-y-3">
                      {[
                        { title: 'Algorithm Master', desc: 'Completed 50+ DSA coding problems', icon: '⚡' },
                        { title: 'Pod Champion', desc: 'Booked 10+ quiet library study pods', icon: '🏛️' },
                        { title: 'Peer Mentor', desc: 'Connected with 5+ study buddies', icon: '🤝' },
                        { title: 'Exam Ready', desc: 'Registered & tracking 3 certifications', icon: '🎯' },
                      ].map((badge, bIdx) => (
                        <div key={bIdx} className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex items-center space-x-3">
                          <span className="text-2xl">{badge.icon}</span>
                          <div>
                            <div className="font-bold text-xs text-slate-900">{badge.title}</div>
                            <div className="text-[10px] text-slate-500">{badge.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* FLOATING AI STUDY ASSISTANT CHATBOT */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isAiChatOpen ? (
          <button
            onClick={() => setIsAiChatOpen(true)}
            className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-sky-500 text-white rounded-full shadow-xl shadow-blue-500/30 flex items-center justify-center hover:scale-105 transition-all"
          >
            <Sparkles className="w-6 h-6 animate-pulse" />
          </button>
        ) : (
          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl w-80 md:w-96 flex flex-col h-[480px] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="bg-gradient-to-r from-blue-600 to-sky-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-xs">StudySphere AI Tutor</h4>
                  <p className="text-[10px] text-blue-100">Always here to help with your studies</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAiChatOpen(false)}
                className="text-white/80 hover:text-white font-bold text-sm p-1 rounded-lg bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
              <div className="bg-white border border-slate-200 p-3 rounded-2xl max-w-[85%] text-xs text-slate-700 shadow-xs">
                Hi {user.name}! I'm your AI study assistant. Ask me anything about your {user.careerGoal} curriculum, exam prep, or study spots in Pune! 🚀
              </div>
              {aiChatMessages.map((msg, mIdx) => (
                <div key={mIdx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[85%] text-xs shadow-xs ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-200 bg-white flex items-center space-x-2">
              <input 
                type="text" 
                value={aiChatInput}
                onChange={(e) => setAiChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }}
                placeholder="Ask AI anything..." 
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600" 
              />
              <button 
                onClick={handleSendMessage}
                className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-xl shadow-sm transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}