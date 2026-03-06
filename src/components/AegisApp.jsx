import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Shield, Search, MapPin, Calendar, Users, Clock, Star, Phone, Bell,
  ChevronRight, AlertCircle, CheckCircle, TrendingUp, Award,
  Navigation, Zap, Heart, User, CreditCard, History, Settings, LogOut,
  Wifi, Wind, Map, Eye, BatteryCharging, LifeBuoy,
  MessageSquare, Camera, Mic, Volume2,
  Users as UsersIcon, ShieldCheck, Globe, Smartphone,
  Headphones, PhoneCall, Video, Share2, Download, RefreshCw,
  PlayCircle, BookOpen, Bookmark, Filter, Grid, List,
  MoreVertical, Plus, Minus, Edit2, QrCode,
  BarChart2, TrendingDown, DollarSign, Wallet,
  Gift, Ticket, Tag, Percent, Crown,
  Target, Flag, Compass, Cloud, Thermometer, ArrowUpDown,
  X, ChevronDown, ChevronUp, Info, Lock, Unlock, Send
} from 'lucide-react';

// ============ ADVANCED HOOKS ============
const useRealTimeLocation = (active) => {
  const [location, setLocation] = useState(null);
  
  useEffect(() => {
    if (!active) return;
    
    const interval = setInterval(() => {
      setLocation({
        lat: 6.5244 + Math.random() * 0.1,
        lng: 3.3792 + Math.random() * 0.1,
        speed: Math.floor(60 + Math.random() * 40),
        timestamp: new Date(),
        accuracy: Math.floor(10 + Math.random() * 20)
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, [active]);
  
  return location;
};

const useNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', title: 'Traffic Alert', message: 'Heavy traffic on Lagos-Ibadan Expressway', time: '5m ago', read: false },
    { id: 2, type: 'success', title: 'Trip Complete', message: 'Your last trip feedback is pending', time: '2h ago', read: false },
    { id: 3, type: 'info', title: 'New Feature', message: 'Try our AI travel assistant!', time: '1d ago', read: true }
  ]);
  
  return { notifications, setNotifications };
};

// ============ ENHANCED COMPONENTS ============
const GlassCard = ({ children, className = '', blur = 'md' }) => (
  <div className={`bg-white/80 backdrop-blur-${blur} rounded-2xl border border-white/20 shadow-xl ${className}`}>
    {children}
  </div>
);

const AnimatedButton = ({ children, variant = 'primary', onClick, className = '', icon: Icon, disabled }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]',
    secondary: 'bg-white text-gray-800 border-2 border-gray-200 hover:border-blue-500',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${variants[variant]} px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

const StatCard = ({ icon: Icon, label, value, trend, color = 'blue' }) => (
  <div className={`bg-gradient-to-br from-${color}-50 to-${color}-100 rounded-2xl p-4 border border-${color}-200`}>
    <div className="flex items-center justify-between mb-2">
      <Icon className={`text-${color}-600`} size={24} />
      {trend && (
        <span className={`text-xs font-semibold ${trend > 0 ? 'text-green-600' : 'text-red-600'} flex items-center gap-1`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>
      )}
    </div>
    <p className="text-3xl font-bold text-gray-800">{value}</p>
    <p className="text-sm text-gray-600 mt-1">{label}</p>
  </div>
);

const OperatorCard = ({ operator, onSelect, featured = false }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className={`bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${featured ? 'border-yellow-400 shadow-2xl' : 'border-gray-200 shadow-lg'}`}>
      {featured && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2 flex items-center justify-between">
          <span className="text-white font-bold text-sm flex items-center gap-2">
            <Crown size={16} />
            AEGIS VERIFIED PREMIUM
          </span>
        </div>
      )}
      
      <div className="p-5">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-bold text-gray-800 text-xl">{operator.name}</h3>
              {operator.verified && <CheckCircle className="text-blue-600" size={20} />}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Star size={14} fill="#FFA500" className="text-yellow-500" />
                <span className="font-bold text-gray-800">{operator.rating}</span>
                <span className="text-gray-500">({operator.reviews})</span>
              </span>
              <span className="text-gray-500">{operator.trips.toLocaleString()} trips</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ₦{operator.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">per seat</p>
          </div>
        </div>

        {/* AEGIS Trust Score */}
        <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 rounded-xl p-4 mb-4 border border-green-200">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <Shield className="text-green-600" size={20} />
              <span className="font-bold text-gray-800">AEGIS Trust Score</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-green-700">{operator.trustScore}</span>
              <span className="text-sm text-gray-600">/100</span>
            </div>
          </div>
          <div className="relative w-full h-3 bg-green-200 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full transition-all duration-1000"
              style={{ width: `${operator.trustScore}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
            <div className="text-center">
              <p className="font-semibold text-gray-700">{operator.onTime}%</p>
              <p className="text-gray-500">On-time</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-gray-700">{operator.safetyScore}%</p>
              <p className="text-gray-500">Safety</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-gray-700">{operator.satisfaction}%</p>
              <p className="text-gray-500">Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between relative">
            <div className="text-center z-10 bg-gray-50 px-2">
              <p className="text-xs text-gray-500 mb-1">Departure</p>
              <p className="font-bold text-gray-800 text-lg">{operator.departure}</p>
              <p className="text-xs text-blue-600 mt-1">{operator.terminal.from}</p>
            </div>
            
            <div className="flex-1 px-4 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-dashed border-gray-300" />
              </div>
              <div className="relative flex justify-center">
                <div className="bg-white px-3 py-1 rounded-full border-2 border-blue-500 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-blue-600" />
                    <span className="text-xs font-semibold text-gray-700">{operator.duration}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center z-10 bg-gray-50 px-2">
              <p className="text-xs text-gray-500 mb-1">Arrival</p>
              <p className="font-bold text-gray-800 text-lg">{operator.arrival}</p>
              <p className="text-xs text-purple-600 mt-1">{operator.terminal.to}</p>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {operator.amenities.map((amenity, i) => (
              <span key={i} className="bg-blue-50 text-blue-700 text-xs px-3 py-1.5 rounded-full border border-blue-200 font-medium flex items-center gap-1">
                {amenity.icon && <amenity.icon size={12} />}
                {amenity.name || amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Details */}
        {expanded && (
          <div className="space-y-4 mb-4 animate-fadeIn">
            {/* Driver Info */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <User size={16} className="text-indigo-600" />
                Assigned Driver
              </h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800">{operator.driver.name}</p>
                  <p className="text-sm text-gray-600">{operator.driver.experience} experience</p>
                  <p className="text-xs text-gray-500 mt-1">License: {operator.driver.license}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Star size={14} fill="#FFA500" className="text-yellow-500" />
                    <span className="font-bold text-gray-800">{operator.driver.rating}</span>
                  </div>
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <CheckCircle size={12} />
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Safety Features */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <ShieldCheck size={16} className="text-green-600" />
                Safety Features
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(operator.safetyFeatures).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Reviews */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Star size={16} className="text-yellow-500" />
                Recent Reviews
              </h4>
              <div className="space-y-3">
                {operator.recentReviews?.map((review, i) => (
                  <div key={i} className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm text-gray-800">{review.name}</span>
                      <div className="flex items-center gap-1">
                        <Star size={12} fill="#FFA500" className="text-yellow-500" />
                        <span className="text-xs font-semibold text-gray-700">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600">{review.comment}</p>
                    <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
          >
            <Info size={18} />
            {expanded ? 'Less Info' : 'More Info'}
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <AnimatedButton
            variant="primary"
            onClick={() => onSelect(operator)}
            className="flex-1"
          >
            Select Bus
            <ChevronRight size={18} />
          </AnimatedButton>
        </div>

        {/* Seats Left Warning */}
        {operator.seatsLeft <= 5 && (
          <div className="mt-3 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 flex items-center gap-2">
            <AlertCircle size={16} className="text-orange-600" />
            <span className="text-sm text-orange-800">
              <span className="font-bold">{operator.seatsLeft}</span> seats left - Book fast!
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const NotificationBadge = ({ count }) => (
  count > 0 && (
    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
      <span className="text-white text-xs font-bold">{count > 9 ? '9+' : count}</span>
    </div>
  )
);

// ============ MAIN APP ============
const AegisApp = () => {
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0],
    passengers: 1,
    travelClass: 'standard'
  });
  const [sosActive, setSosActive] = useState(false);
  const [tripInProgress, setTripInProgress] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [notificationOpen, setNotificationOpen] = useState(false);
  
  const { notifications } = useNotifications();
  const liveLocation = useRealTimeLocation(!!tripInProgress);
  const unreadCount = notifications.filter(n => !n.read).length;

  // ============ ENHANCED DATA ============
  const operators = [
    {
      id: 1,
      name: 'ABC Transport',
      rating: 4.9,
      reviews: 2847,
      trips: 2100,
      trustScore: 98,
      onTime: 96,
      safetyScore: 98,
      satisfaction: 97,
      price: 9200,
      departure: '06:00 AM',
      arrival: '02:30 PM',
      duration: '8h 30m',
      seatsLeft: 3,
      terminal: { from: 'Jibowu Terminal', to: 'Utako Station' },
      amenities: [
        { name: 'Premium AC', icon: Wind },
        { name: 'Free WiFi', icon: Wifi },
        { name: 'USB Charging', icon: BatteryCharging },
        { name: 'Onboard Toilet', icon: null },
        { name: 'Complimentary Snacks', icon: null },
        { name: 'Entertainment System', icon: PlayCircle }
      ],
      verified: true,
      driver: {
        name: 'Chukwuemeka Okafor',
        license: 'NGF7890456',
        experience: '12 years',
        rating: 4.95,
        verified: true
      },
      safetyFeatures: {
        'CCTV Cameras': true,
        'First Aid Kit': true,
        'Fire Extinguisher': true,
        'Seat Belts': true,
        'Emergency Exits': true,
        'GPS Tracking': true,
        'Security Escort': true,
        'Anti-Theft System': true
      },
      recentReviews: [
        { name: 'Adebayo M.', rating: 5.0, comment: 'Excellent service! Very comfortable journey.', date: '2 days ago' },
        { name: 'Fatima L.', rating: 4.8, comment: 'Professional driver, arrived on time.', date: '5 days ago' }
      ]
    },
    {
      id: 2,
      name: 'GUO Transport',
      rating: 4.8,
      reviews: 1940,
      trips: 1240,
      trustScore: 96,
      onTime: 94,
      safetyScore: 95,
      satisfaction: 94,
      price: 8500,
      departure: '07:00 AM',
      arrival: '03:30 PM',
      duration: '8h 30m',
      seatsLeft: 12,
      terminal: { from: 'Ojota Terminal', to: 'Area 1 Park' },
      amenities: [
        { name: 'Air Conditioning', icon: Wind },
        { name: 'WiFi', icon: Wifi },
        { name: 'Charging Ports', icon: BatteryCharging },
        { name: 'Toilet', icon: null },
        { name: 'Security Escort', icon: ShieldCheck }
      ],
      verified: true,
      driver: {
        name: 'Ibrahim Yusuf',
        license: 'NGF2345678',
        experience: '8 years',
        rating: 4.85,
        verified: true
      },
      safetyFeatures: {
        'CCTV Cameras': true,
        'First Aid Kit': true,
        'Fire Extinguisher': true,
        'Seat Belts': true,
        'GPS Tracking': true
      },
      recentReviews: [
        { name: 'John D.', rating: 4.7, comment: 'Good value for money. Clean bus.', date: '1 week ago' }
      ]
    },
    {
      id: 3,
      name: 'GIG Logistics',
      rating: 4.6,
      reviews: 1203,
      trips: 890,
      trustScore: 92,
      onTime: 89,
      safetyScore: 91,
      satisfaction: 90,
      price: 7800,
      departure: '08:30 AM',
      arrival: '05:00 PM',
      duration: '8h 30m',
      seatsLeft: 18,
      terminal: { from: 'Berger Terminal', to: 'Kubwa Station' },
      amenities: [
        { name: 'AC', icon: Wind },
        { name: 'Charging', icon: BatteryCharging }
      ],
      verified: true,
      driver: {
        name: 'Emeka Nwosu',
        license: 'NGF8901234',
        experience: '6 years',
        rating: 4.7,
        verified: true
      },
      safetyFeatures: {
        'First Aid Kit': true,
        'Fire Extinguisher': true,
        'Seat Belts': true
      },
      recentReviews: [
        { name: 'Sarah K.', rating: 4.5, comment: 'Affordable and reliable.', date: '3 days ago' }
      ]
    }
  ];

  const [emergencyContacts] = useState([
    { id: 1, name: 'Amina Bello', phone: '+234 801 234 5678', relationship: 'Spouse', isPrimary: true },
    { id: 2, name: 'Nigeria Police', phone: '112', relationship: 'Emergency Services', isPrimary: false },
    { id: 3, name: 'AEGIS Security Desk', phone: '+234 700 234 4477', relationship: 'Security Partner', isPrimary: false }
  ]);

  // ============ SCREENS ============
  const HomeScreen = () => (
    <div className="pb-24 relative">
      {/* Premium Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6 pb-8 rounded-b-[2.5rem] shadow-2xl relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Shield className="text-white" size={28} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
                <p className="text-blue-200 text-sm flex items-center gap-2 mt-0.5">
                  <Cloud size={14} />
                  Lagos • 28°C • Sunny
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setNotificationOpen(true)}
                className="relative w-11 h-11 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <Bell size={20} />
                <NotificationBadge count={unreadCount} />
              </button>
              <button className="w-11 h-11 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all">
                <QrCode size={20} />
              </button>
            </div>
          </div>

          {/* Status Cards Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <GlassCard className="p-3 text-center">
              <TrendingUp className="mx-auto mb-1 text-green-400" size={20} />
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-blue-200">Trips</p>
            </GlassCard>
            <GlassCard className="p-3 text-center">
              <Award className="mx-auto mb-1 text-yellow-400" size={20} />
              <p className="text-2xl font-bold">Platinum</p>
              <p className="text-xs text-blue-200">Status</p>
            </GlassCard>
            <GlassCard className="p-3 text-center">
              <Shield className="mx-auto mb-1 text-blue-400" size={20} />
              <p className="text-2xl font-bold">5.0</p>
              <p className="text-xs text-blue-200">Safety</p>
            </GlassCard>
          </div>

          {/* Active Protection Banner */}
          <GlassCard className="p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="text-green-400" size={24} />
                </div>
                <div>
                  <p className="font-bold text-sm">24/7 Protection Active</p>
                  <p className="text-xs text-blue-200">AEGIS Shield monitoring all trips</p>
                </div>
              </div>
              <BatteryCharging className="text-green-400" size={24} />
            </div>
          </GlassCard>

          {/* Enhanced Search Card */}
          <div className="bg-white rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-gray-800 font-bold text-lg flex items-center gap-2">
                <Navigation className="text-blue-600" size={22} />
                Book Your Journey
              </h2>
              <button className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                <History size={16} />
                Recent
              </button>
            </div>
            
            <div className="space-y-3">
              {/* From Input */}
              <div className="relative group">
                <MapPin className="absolute left-3 top-3.5 text-blue-600 z-10" size={20} />
                <input
                  type="text"
                  placeholder="Departure City or Terminal"
                  className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-gray-800 bg-gray-50 transition-all group-hover:border-gray-300"
                  value={searchParams.from}
                  onChange={(e) => setSearchParams({...searchParams, from: e.target.value})}
                />
              </div>
              
              {/* Swap Button */}
              <div className="flex justify-center -my-1 relative z-10">
                <button className="w-10 h-10 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center">
                  <ArrowUpDown size={18} />
                </button>
              </div>
              
              {/* To Input */}
              <div className="relative group">
                <MapPin className="absolute left-3 top-3.5 text-red-600 z-10" size={20} />
                <input
                  type="text"
                  placeholder="Arrival City or Terminal"
                  className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-gray-800 bg-gray-50 transition-all group-hover:border-gray-300"
                  value={searchParams.to}
                  onChange={(e) => setSearchParams({...searchParams, to: e.target.value})}
                />
              </div>
              
              {/* Date and Passengers */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="date"
                    className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-gray-800 bg-gray-50"
                    value={searchParams.date}
                    onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="relative">
                  <Users className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <div className="flex items-center gap-1 border-2 border-gray-200 rounded-xl bg-gray-50 px-2 py-2">
                    <button 
                      onClick={() => setSearchParams({...searchParams, passengers: Math.max(1, searchParams.passengers - 1)})}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <div className="flex-1 text-center">
                      <span className="font-bold text-gray-800">{searchParams.passengers}</span>
                    </div>
                    <button 
                      onClick={() => setSearchParams({...searchParams, passengers: Math.min(6, searchParams.passengers + 1)})}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
              
              <AnimatedButton
                variant="primary"
                onClick={() => setActiveScreen('results')}
                className="w-full py-4 text-base group"
                icon={Search}
              >
                Find Protected Routes
                <ChevronRight className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" size={20} />
              </AnimatedButton>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Zap className="text-yellow-500" size={20} />
            Popular Routes
          </h3>
          <button className="text-sm text-blue-600 font-medium">View All</button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { from: 'Lagos', to: 'Abuja', price: 8500, trips: 340 },
            { from: 'Abuja', to: 'PH', price: 12000, trips: 180 },
            { from: 'Lagos', to: 'Enugu', price: 9500, trips: 220 },
            { from: 'Kano', to: 'Lagos', price: 15000, trips: 150 }
          ].map((route, i) => (
            <button
              key={i}
              onClick={() => {
                setSearchParams({...searchParams, from: route.from, to: route.to});
                setActiveScreen('results');
              }}
              className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-2xl border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-gray-800">{route.from}</p>
                <ChevronRight className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={16} />
              </div>
              <p className="text-sm text-gray-600 mb-2">{route.to}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-blue-600 font-bold">₦{route.price.toLocaleString()}</span>
                <span className="text-gray-500">{route.trips} trips</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Live Updates */}
      <div className="px-6 pb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <AlertCircle className="text-orange-500" size={20} />
          Live Safety Updates
        </h3>
        
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-amber-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="text-amber-700" size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-800">Lagos-Ibadan Expressway</p>
                <p className="text-sm text-gray-600 mt-1">Heavy traffic at Berger. +45min delay expected.</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    15 min ago
                  </span>
                  <span className="flex items-center gap-1">
                    <UsersIcon size={12} />
                    24 reports
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle className="text-green-700" size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-800">Abuja-Kaduna Road</p>
                <p className="text-sm text-gray-600 mt-1">All clear. Safe travel conditions.</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    1 hour ago
                  </span>
                  <span className="flex items-center gap-1 text-green-600 font-semibold">
                    <ShieldCheck size={12} />
                    Verified Safe
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ResultsScreen = () => (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6 pb-8 rounded-b-3xl shadow-2xl sticky top-0 z-40">
        <button 
          onClick={() => setActiveScreen('home')} 
          className="mb-4 flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
        >
          <ChevronRight className="rotate-180" size={20} />
          Back to Search
        </button>
        
        <div className="mb-4">
          <h2 className="text-2xl font-bold mb-1">Available Buses</h2>
          <p className="text-blue-200 text-sm">
            {searchParams.from || 'Lagos'} → {searchParams.to || 'Abuja'} • {new Date(searchParams.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • {searchParams.passengers} passenger{searchParams.passengers > 1 ? 's' : ''}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-white/20 transition-all"
          >
            <Filter size={18} />
            Filters
          </button>
          
          <div className="relative flex-1">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl text-white appearance-none cursor-pointer hover:bg-white/20 transition-all"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="departure">Earliest Departure</option>
              <option value="rating">Highest Rated</option>
              <option value="safety">Safest</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" size={18} />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="p-4 space-y-4">
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <Shield className="text-blue-600" size={20} />
          <p className="text-sm text-blue-800">
            <span className="font-bold">{operators.length} buses</span> with AEGIS Safety Protection
          </p>
        </div>

        {operators.map((op, index) => (
          <OperatorCard
            key={op.id}
            operator={op}
            onSelect={(operator) => {
              setSelectedTrip(operator);
              setActiveScreen('booking');
            }}
            featured={index === 0}
          />
        ))}
      </div>
    </div>
  );

  const BookingScreen = () => (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 text-white p-6 pb-8 rounded-b-3xl shadow-2xl">
        <button 
          onClick={() => setActiveScreen('results')}
          className="mb-4 flex items-center gap-2 text-emerald-200 hover:text-white transition-colors"
        >
          <ChevronRight className="rotate-180" size={20} />
          Back to Results
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">Confirm Booking</h2>
            <p className="text-emerald-200 text-sm">
              {selectedTrip?.name} • {selectedTrip?.departure} - {selectedTrip?.arrival}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">₦{selectedTrip?.price.toLocaleString()}</p>
            <p className="text-sm text-emerald-200">per passenger</p>
          </div>
        </div>
      </div>

      {/* Trip Summary */}
      <div className="p-6">
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-200 mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
            <Navigation className="text-blue-600" size={20} />
            Trip Details
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Departure</p>
                <p className="font-bold text-gray-800">{selectedTrip?.departure}</p>
                <p className="text-sm text-blue-600 mt-1">{selectedTrip?.terminal?.from}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Arrival</p>
                <p className="font-bold text-gray-800">{selectedTrip?.arrival}</p>
                <p className="text-sm text-purple-600 mt-1">{selectedTrip?.terminal?.to}</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-700">Journey Duration</span>
                <span className="text-lg font-bold text-gray-800">{selectedTrip?.duration}</span>
              </div>
              <div className="relative h-2 bg-blue-200 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Passenger Details */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-200 mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
            <Users className="text-blue-600" size={20} />
            Passenger Details
          </h3>
          
          <div className="space-y-3">
            {[...Array(searchParams.passengers)].map((_, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-gray-700">Passenger {index + 1}</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    Adult
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AEGIS Protection */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5 border-2 border-emerald-300 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-1">AEGIS Protection Plan</h3>
              <p className="text-sm text-gray-600">24/7 monitoring, emergency response, and travel insurance included</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {[
              'Real-time GPS tracking',
              'Emergency SOS button',
              'Medical assistance coverage',
              'Trip cancellation protection',
              'Live safety alerts'
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-white rounded-xl border border-emerald-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Protection Plan</span>
              <span className="text-lg font-bold text-emerald-700">₦500</span>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-200 mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Payment Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Base Fare</span>
              <span>₦{selectedTrip?.price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">AEGIS Protection</span>
              <span>₦500</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Booking Fee</span>
              <span>₦200</span>
            </div>
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800">Total</span>
                <span className="text-2xl font-bold text-blue-600">
                  ₦{((selectedTrip?.price || 0) + 700).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Payment Method</h3>
          <div className="grid grid-cols-3 gap-3">
            {['Card', 'Transfer', 'Wallet'].map((method) => (
              <button
                key={method}
                className="bg-white border-2 border-gray-200 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-blue-500 transition-colors"
              >
                <CreditCard className="text-gray-400" size={24} />
                <span className="text-sm font-medium text-gray-700">{method}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <AnimatedButton
            variant="primary"
            onClick={() => {
              setTripInProgress(selectedTrip);
              setActiveScreen('tracking');
            }}
            className="w-full py-4"
          >
            <Lock size={20} />
            Pay Securely & Confirm Booking
          </AnimatedButton>
          
          <button className="w-full text-center text-blue-600 font-semibold py-3 hover:text-blue-700 transition-colors">
            Save & Pay Later
          </button>
        </div>
      </div>
    </div>
  );

  const TrackingScreen = () => {
    const [remainingTime, setRemainingTime] = useState('6h 20m');
    
    useEffect(() => {
      const interval = setInterval(() => {
        const hours = Math.floor(Math.random() * 2) + 5;
        const minutes = Math.floor(Math.random() * 60);
        setRemainingTime(`${hours}h ${minutes}m`);
      }, 30000);
      
      return () => clearInterval(interval);
    }, []);
    
    return (
      <div className="min-h-screen pb-24">
        {/* Map Header */}
        <div className="relative h-48 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Navigation className="text-white mx-auto mb-3" size={40} />
              <p className="text-white text-xl font-bold">Live Tracking Active</p>
              <p className="text-blue-200 text-sm">GPS accuracy: 15m</p>
            </div>
          </div>
          
          <button 
            onClick={() => setActiveScreen('home')}
            className="absolute top-6 left-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <ChevronRight className="rotate-180 text-white" size={20} />
          </button>
        </div>

        {/* Live Info Card */}
        <div className="px-6 -mt-8">
          <div className="bg-white rounded-2xl p-5 shadow-xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-bold text-gray-800">{selectedTrip?.name}</p>
                <p className="text-sm text-gray-600">{selectedTrip?.terminal.from} → {selectedTrip?.terminal.to}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">{remainingTime}</p>
                <p className="text-xs text-gray-500">ETA remaining</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Current Location */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-700">Current Location</p>
                    <p className="text-sm text-gray-600">Ibadan Expressway, Near MTN Office</p>
                  </div>
                </div>
              </div>
              
              {/* Speed & Progress */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Current Speed</p>
                  <p className="text-2xl font-bold text-blue-700">{liveLocation?.speed || 72} km/h</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Journey Progress</p>
                  <p className="text-2xl font-bold text-purple-700">42%</p>
                </div>
              </div>
              
              {/* Next Stop */}
              <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <Flag className="text-green-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-700">Next Stop</p>
                    <p className="text-sm text-gray-600">Ibadan Central Park • ETA 45 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Controls */}
        <div className="p-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Trip Controls</h3>
          
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { icon: Share2, label: 'Share', color: 'blue' },
              { icon: Headphones, label: 'Support', color: 'green' },
              { icon: Camera, label: 'Report', color: 'orange' },
              { icon: MessageSquare, label: 'Chat', color: 'purple' }
            ].map((item) => (
              <button
                key={item.label}
                className={`bg-${item.color}-50 rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-${item.color}-100 transition-colors`}
              >
                <item.icon className={`text-${item.color}-600`} size={24} />
                <span className="text-xs font-medium text-gray-700">{item.label}</span>
              </button>
            ))}
          </div>
          
          {/* Driver Info */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                <User className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-800">Driver: {selectedTrip?.driver?.name}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1">
                    <Star size={14} fill="#FFA500" className="text-yellow-500" />
                    <span className="text-sm font-semibold">{selectedTrip?.driver?.rating}</span>
                  </span>
                  <span className="text-sm text-gray-600">{selectedTrip?.driver?.experience}</span>
                </div>
              </div>
              <button className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <PhoneCall className="text-blue-600" size={20} />
              </button>
            </div>
          </div>

          {/* Emergency Button */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl blur-lg opacity-50"></div>
            <button
              onClick={() => setActiveScreen('sos')}
              className="relative w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:shadow-2xl transition-all"
            >
              <Shield size={28} />
              Emergency SOS
              <AlertCircle size={24} />
            </button>
          </div>

          {/* Safety Tips */}
          <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <ShieldCheck className="text-blue-600" size={20} />
              Safety Status: Active
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Your trip is being monitored. Location shared with 3 emergency contacts.
            </p>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm text-gray-700">GPS tracking active</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const SOSScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-slate-900 text-white p-6 flex flex-col">
      {/* Emergency Header */}
      <div className="text-center pt-8 mb-8">
        <div className={`w-48 h-48 mx-auto mb-8 rounded-full flex items-center justify-center relative ${sosActive ? 'bg-red-500 animate-ping-slow' : 'bg-white/10 backdrop-blur-sm'}`}>
          <div className={`w-44 h-44 rounded-full ${sosActive ? 'bg-red-600' : 'bg-white/10'} flex items-center justify-center`}>
            <Shield size={sosActive ? 100 : 80} className="text-white" />
          </div>
        </div>
        <h1 className="text-5xl font-bold mb-3">{sosActive ? 'EMERGENCY ACTIVE' : 'AEGIS SHIELD'}</h1>
        <p className="text-red-200 text-lg">{sosActive ? 'Response team dispatched' : 'One tap away from safety'}</p>
      </div>

      {/* Emergency Contacts */}
      <div className="mb-8">
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
          <UsersIcon size={24} />
          Emergency Contacts
        </h3>
        <div className="space-y-3">
          {emergencyContacts.map(contact => (
            <div key={contact.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-500/30 rounded-full flex items-center justify-center">
                    {contact.isPrimary ? <Heart className="text-red-300" size={20} /> : <Phone className="text-red-300" size={20} />}
                  </div>
                  <div>
                    <p className="font-bold text-lg">{contact.name}</p>
                    <p className="text-sm text-red-200">{contact.relationship}</p>
                    <p className="text-xs text-red-300 mt-0.5">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-11 h-11 bg-green-500 rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors">
                    <PhoneCall size={20} />
                  </button>
                  <button className="w-11 h-11 bg-blue-500 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <MessageSquare size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SOS Action */}
      <div className="mt-auto space-y-4">
        {!sosActive ? (
          <>
            <button
              onClick={() => setSosActive(true)}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-6 rounded-2xl font-bold text-2xl shadow-2xl hover:shadow-3xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3"
            >
              <Shield size={32} />
              ACTIVATE EMERGENCY
            </button>
            
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-white/10 backdrop-blur-sm py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                <Headphones size={20} />
                Support Line
              </button>
              <button className="bg-white/10 backdrop-blur-sm py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                <MessageSquare size={20} />
                Live Chat
              </button>
            </div>

            <button 
              onClick={() => setActiveScreen('home')}
              className="w-full bg-white/10 backdrop-blur-sm py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
            >
              Return to Safety
            </button>
          </>
        ) : (
          <div className="bg-red-500/30 backdrop-blur-sm rounded-3xl p-8 border-2 border-red-400">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <AlertCircle size={40} />
              </div>
              <p className="text-3xl font-bold mb-2">Help Dispatched</p>
              <p className="text-red-200">Stay calm. Help is on the way.</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between bg-white/10 rounded-xl p-3">
                <span className="flex items-center gap-2">
                  <Navigation size={18} />
                  Location Broadcasting
                </span>
                <div className="w-12 h-6 bg-green-500 rounded-full p-1 flex justify-end">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between bg-white/10 rounded-xl p-3">
                <span className="flex items-center gap-2">
                  <Mic size={18} />
                  Audio Recording
                </span>
                <Volume2 className="text-green-400 animate-pulse" size={20} />
              </div>
              
              <div className="flex items-center justify-between bg-white/10 rounded-xl p-3">
                <span className="flex items-center gap-2">
                  <Clock size={18} />
                  Response ETA
                </span>
                <span className="font-bold text-xl">8-12 min</span>
              </div>
            </div>
            
            <button
              onClick={() => setSosActive(false)}
              className="w-full bg-white text-red-600 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all"
            >
              DEACTIVATE (Hold 3s)
            </button>
          </div>
        )}
      </div>

      {/* Safety Tips */}
      <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
        <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
          <ShieldCheck size={20} />
          Safety Guidelines
        </h4>
        <ul className="space-y-3 text-sm">
          {[
            'Keep your phone charged and visible',
            'Stay in well-lit, populated areas if possible',
            'Note vehicle details: color, plate number, driver',
            'Trust your instincts - if unsafe, activate SOS',
            'Keep emergency contacts updated'
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle size={16} className="flex-shrink-0 mt-0.5 text-green-400" />
              <span className="text-red-100">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const TripsScreen = () => (
    <div className="pb-24">
      <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 text-white p-6 pb-8 rounded-b-3xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-2">My Trips</h2>
        <p className="text-purple-200">24 completed • 2 upcoming • 1 active</p>
      </div>

      {/* Trip Categories */}
      <div className="p-6">
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {['All', 'Upcoming', 'Active', 'Completed', 'Cancelled'].map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-white border-2 border-gray-200 rounded-full text-sm font-medium whitespace-nowrap hover:border-purple-500 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Upcoming Trips */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Upcoming Trips</h3>
          <div className="space-y-3">
            {[
              { date: 'Tomorrow, Dec 20', route: 'Lagos → Abuja', operator: 'ABC Transport', status: 'confirmed' },
              { date: 'Dec 24, 2024', route: 'Abuja → Port Harcourt', operator: 'GUO Transport', status: 'pending' }
            ].map((trip, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-gray-800">{trip.route}</p>
                    <p className="text-sm text-gray-600">{trip.operator}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                    {trip.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{trip.date}</span>
                  <button className="text-blue-600 text-sm font-semibold">View Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Trips */}
        <div>
          <h3 className="font-bold text-gray-800 text-lg mb-4">Recent Trips</h3>
          <div className="space-y-3">
            {[
              { date: 'Dec 15, 2024', route: 'Lagos → Abuja', operator: 'ABC Transport', rating: 5.0 },
              { date: 'Nov 28, 2024', route: 'Abuja → PH', operator: 'GUO Transport', rating: 4.8 },
              { date: 'Nov 15, 2024', route: 'Kano → Lagos', operator: 'GIG Logistics', rating: 4.5 }
            ].map((trip, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-gray-800">{trip.route}</p>
                    <p className="text-sm text-gray-600">{trip.operator}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={14} fill="#FFA500" className="text-yellow-500" />
                    <span className="font-bold text-gray-800">{trip.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{trip.date}</span>
                  <div className="flex gap-2">
                    <button className="text-blue-600 text-sm font-semibold">Details</button>
                    <button className="text-purple-600 text-sm font-semibold">Repeat Trip</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const WalletScreen = () => (
    <div className="pb-24">
      <div className="bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900 text-white p-6 pb-16 rounded-b-[2.5rem] shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">My Wallet</h2>
          <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <MoreVertical size={20} />
          </button>
        </div>
        
        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
          <p className="text-green-200 mb-2">Available Balance</p>
          <p className="text-5xl font-bold mb-6">₦15,430</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-green-200 mb-1">Total Added</p>
              <p className="font-bold">₦48,200</p>
            </div>
            <div>
              <p className="text-xs text-green-200 mb-1">Total Spent</p>
              <p className="font-bold">₦32,770</p>
            </div>
            <div>
              <p className="text-xs text-green-200 mb-1">Cashback</p>
              <p className="font-bold">₦2,340</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 -mt-8 mb-6">
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Plus, label: 'Add Money', color: 'green' },
            { icon: Send, label: 'Send', color: 'blue' },
            { icon: CreditCard, label: 'Cards', color: 'purple' },
            { icon: Gift, label: 'Rewards', color: 'orange' }
          ].map((item) => (
            <button
              key={item.label}
              className={`bg-${item.color}-50 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-${item.color}-100 transition-all`}
            >
              <div className={`w-12 h-12 bg-${item.color}-100 rounded-xl flex items-center justify-center`}>
                <item.icon className={`text-${item.color}-600`} size={24} />
              </div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="px-6">
        <h3 className="font-bold text-gray-800 text-lg mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {[
            { type: 'debit', title: 'ABC Transport Booking', amount: 9200, date: 'Today', status: 'success' },
            { type: 'credit', title: 'Wallet Top-up', amount: 10000, date: 'Yesterday', status: 'success' },
            { type: 'cashback', title: 'Safety Reward', amount: 500, date: 'Dec 12', status: 'completed' },
            { type: 'debit', title: 'GUO Transport', amount: 8500, date: 'Dec 10', status: 'success' }
          ].map((transaction, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    transaction.type === 'credit' ? 'bg-green-100' : 
                    transaction.type === 'cashback' ? 'bg-yellow-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'credit' ? <Plus className="text-green-600" size={20} /> :
                     transaction.type === 'cashback' ? <Gift className="text-yellow-600" size={20} /> :
                     <Minus className="text-red-600" size={20} />}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{transaction.title}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    transaction.type === 'credit' || transaction.type === 'cashback' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'credit' || transaction.type === 'cashback' ? '+' : '-'}₦{transaction.amount.toLocaleString()}
                  </p>
                  <span className="text-xs text-green-600 font-medium">{transaction.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className="pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6 pb-16 rounded-b-[2.5rem] shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">My Profile</h2>
          <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Edit2 size={20} />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl flex items-center justify-center text-3xl font-bold shadow-xl">
            AO
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1">Adebayo Okonkwo</h3>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Crown size={12} />
                Platinum Member
              </div>
            </div>
            <p className="text-blue-200 text-sm">+234 801 234 5678</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 -mt-12 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={Target} label="Total Trips" value="24" color="blue" />
          <StatCard icon={Star} label="Avg Rating" value="4.9" color="yellow" />
          <StatCard icon={Award} label="Points" value="3.2k" trend={12} color="purple" />
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-3">
        {[
          { icon: Phone, label: 'Emergency Contacts', subtitle: '3 contacts', screen: 'contacts' },
          { icon: History, label: 'Trip History', subtitle: '24 completed trips', screen: 'history' },
          { icon: Wallet, label: 'Wallet & Payments', subtitle: '₦15,000 balance', screen: 'wallet' },
          { icon: ShieldCheck, label: 'Safety Preferences', subtitle: 'All enabled', screen: 'safety' },
          { icon: Bell, label: 'Notifications', subtitle: 'Push, SMS, Email', screen: 'notifications' },
          { icon: Gift, label: 'Rewards & Offers', subtitle: '5 active offers', screen: 'rewards' },
          { icon: Headphones, label: 'Help & Support', subtitle: '24/7 available', screen: 'support' },
          { icon: Settings, label: 'Settings', subtitle: 'Privacy, Security', screen: 'settings' }
        ].map((item, i) => (
          <button
            key={i}
            className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center">
                <item.icon className="text-blue-600" size={22} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{item.subtitle}</p>
              </div>
            </div>
            <ChevronRight className="text-gray-400" size={20} />
          </button>
        ))}
        
        <button className="w-full bg-gradient-to-r from-red-50 to-pink-50 text-red-600 rounded-2xl p-4 flex items-center justify-center gap-3 font-bold border-2 border-red-200 hover:border-red-300 hover:shadow-md transition-all mt-6">
          <LogOut size={22} />
          Sign Out
        </button>
      </div>
    </div>
  );

  // ============ NOTIFICATION PANEL ============
  const NotificationPanel = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end" onClick={() => setNotificationOpen(false)}>
      <div className="w-full max-w-md mx-auto bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
          <button 
            onClick={() => setNotificationOpen(false)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div 
              key={notification.id}
              className={`p-4 rounded-2xl border-2 ${!notification.read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  notification.type === 'warning' ? 'bg-orange-100' :
                  notification.type === 'success' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {notification.type === 'warning' ? <AlertCircle className="text-orange-600" size={20} /> :
                   notification.type === 'success' ? <CheckCircle className="text-green-600" size={20} /> :
                   <Bell className="text-blue-600" size={20} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold text-gray-800">{notification.title}</p>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-400">{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <button className="w-full text-center text-blue-600 font-semibold py-3">
            Mark All as Read
          </button>
        </div>
      </div>
    </div>
  );

  // ============ NAVIGATION ============
  const MainNavigation = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 z-50 shadow-2xl">
      <div className="max-w-md mx-auto">
        {/* Trip Progress Bar */}
        {tripInProgress && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center animate-pulse">
                  <Navigation size={20} />
                </div>
                <div>
                  <p className="font-bold">Trip Active</p>
                  <p className="text-xs opacity-90">{tripInProgress.name} • ETA 6h 20m</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-white/20 rounded-lg text-xs font-bold hover:bg-white/30 transition-colors">
                Track Live
              </button>
            </div>
          </div>
        )}

        {/* Nav Buttons */}
        <div className="flex justify-around items-center py-2 px-2">
          {[
            { screen: 'home', icon: Search, label: 'Search', color: 'blue' },
            { screen: 'trips', icon: Bookmark, label: 'Trips', color: 'purple' },
            { screen: 'sos', icon: Shield, label: 'SOS', special: true },
            { screen: 'wallet', icon: Wallet, label: 'Wallet', color: 'green' },
            { screen: 'profile', icon: User, label: 'Profile', color: 'orange' }
          ].map((item) => (
            <button
              key={item.screen}
              onClick={() => setActiveScreen(item.screen)}
              className={`flex flex-col items-center justify-center relative ${item.special ? '-mt-8' : 'py-2'}`}
            >
              {item.special ? (
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-2xl relative transform group-hover:scale-110 transition-transform">
                    <Shield size={32} className="text-white" />
                    {tripInProgress && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                        <CheckCircle size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className={`p-2.5 rounded-2xl transition-all ${activeScreen === item.screen ? `bg-${item.color}-50` : 'hover:bg-gray-50'}`}>
                  <item.icon 
                    size={24} 
                    className={activeScreen === item.screen ? `text-${item.color}-600` : 'text-gray-500'}
                  />
                </div>
              )}
              <span className={`text-xs font-semibold mt-1 transition-colors ${item.special ? 'text-red-600' : activeScreen === item.screen ? `text-${item.color}-600` : 'text-gray-500'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // ============ RENDER ============
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-b from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-24 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {activeScreen === 'home' && <HomeScreen />}
        {activeScreen === 'results' && <ResultsScreen />}
        {activeScreen === 'booking' && selectedTrip && <BookingScreen />}
        {activeScreen === 'tracking' && selectedTrip && <TrackingScreen />}
        {activeScreen === 'sos' && <SOSScreen />}
        {activeScreen === 'trips' && <TripsScreen />}
        {activeScreen === 'wallet' && <WalletScreen />}
        {activeScreen === 'profile' && <ProfileScreen />}
        
        {activeScreen !== 'sos' && <MainNavigation />}
      </div>

      {notificationOpen && <NotificationPanel />}

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes ping-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animate-ping-slow { animation: ping-slow 2s infinite; }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-shimmer { animation: shimmer 2s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default AegisApp;