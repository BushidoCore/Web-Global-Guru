import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import { RenderModuleContent, RoleGateway } from './Settings';

import { 
  User, History, Heart, Bell, DollarSign, MessageSquare, Shield, Terminal, PlusCircle, Activity, 
  RotateCw, BarChart3, ChevronRight, ArrowLeft, Info, Lock, Zap, Globe, 
  Eye, Settings2, CreditCard, LayoutGrid, CheckCircle2, TrendingUp, Share2, Briefcase,
  Camera, ShieldCheck, FileText, 
  UploadCloud, CloudLightning, Landmark, BarChart2, MessageCircle, Grid, Award, Smartphone as MobileIcon, Layers,
  Headphones, ShoppingBag, Gamepad2, Play, Wallet, MapPin, RefreshCw, UserPlus, ShieldAlert, Compass
} from 'lucide-react';

function App() {
  const [view, setView] = useState('home'); 
  const [selectedRole, setSelectedRole] = useState(null); 
  const [activeModule, setActiveModule] = useState(null); 
  const [activeTab, setActiveTab] = useState('For You');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Neutral placeholder gradient for failed image loads
  const fallbackGradient = "linear-gradient(135deg, #475569 0%, #334155 100%)";

  // Theme colors - Modern palette
  const primary = '#6366F1';
  const lightest = '#F8FAFC';

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Breakpoints
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth <= 1024;
  const isDesktop = windowWidth > 1024;

  const goBack = () => {
    if (activeModule) setActiveModule(null);
    else if (selectedRole) setSelectedRole(null);
    else setView('home');
  };

  useEffect(() => { window.scrollTo(0, 0); }, [selectedRole, activeModule]);

  // Banner carousel state
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Play Store style banner carousel with real promotional images
  const banners = [
    { 
      id: 1, 
      title: "Instagram", 
      tagline: "Share your moments instantly", 
      posterImage: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 2, 
      title: "Spotify", 
      tagline: "Music for everyone", 
      posterImage: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 3, 
      title: "WhatsApp", 
      tagline: "Message and call anyone, anywhere", 
      posterImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 4, 
      title: "YouTube", 
      tagline: "Videos that move you", 
      posterImage: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=1600&h=900&fit=crop",
      buttonText: "Open" 
    },
    { 
      id: 5, 
      title: "Netflix", 
      tagline: "Unlimited movies, TV shows & more", 
      posterImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 6, 
      title: "Twitter", 
      tagline: "See what's happening right now", 
      posterImage: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 7, 
      title: "Telegram", 
      tagline: "Fast, secure, and synced everywhere", 
      posterImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
    { 
      id: 8, 
      title: "Discord", 
      tagline: "Your place to talk and hang out", 
      posterImage: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=1600&h=900&fit=crop",
      buttonText: "Install" 
    },
  ];


  const navTabs = [
    { name: "For You", icon: <Compass size={14} />, badge: null },
    { name: "Top Charts", icon: <BarChart2 size={14} />, badge: null },
    { name: "Categories", icon: <Grid size={14} />, badge: null },
    { name: "Editor's Choice", icon: <Award size={14} />, badge: "Editor's" },
    { name: "New Apps", icon: <PlusCircle size={14} />, badge: "New" },
    { name: "Trending", icon: <TrendingUp size={14} />, badge: "Hot" },
  ];

  const popularApps = [
    { id: 1, name: "Social", color: "#E1306C", icon: <Camera size={22}/> },
    { id: 2, name: "Music", color: "#1DB954", icon: <Headphones size={22}/> },
    { id: 3, name: "Chat", color: "#25D366", icon: <MessageCircle size={22}/> },
    { id: 4, name: "Video", color: "#FF0000", icon: <Play size={22}/> },
    { id: 5, name: "Cloud", color: "#4285F4", icon: <CloudLightning size={22}/> },
    { id: 6, name: "Wallet", color: "#662D91", icon: <Wallet size={22}/> },
    { id: 7, name: "Maps", color: "#34A853", icon: <MapPin size={22}/> },
    { id: 8, name: "News", color: "#F4B400", icon: <Globe size={22}/> },
    { id: 9, name: "Docs", color: "#4A90E2", icon: <FileText size={22}/> },
    { id: 10, name: "Bank", color: "#0F9D58", icon: <Landmark size={22}/> },
    { id: 11, name: "Games", color: "#FF4500", icon: <Gamepad2 size={22}/> },
    { id: 12, name: "Shop", color: "#FF9900", icon: <ShoppingBag size={22}/> },
  ];

  const roleData = {
    user: {
      title: "User Settings",
      modules: [
        { id: 'u_profile', title: 'Profile', sub: 'Identity & Security', icon: <User/> },
        { id: 'u_history', title: 'Browse History', sub: 'Past activities', icon: <History/> },
        { id: 'u_saved', title: 'Saved Sites', sub: 'Favorites & Folders', icon: <Heart/> },
        { id: 'u_notify', title: 'Notification', sub: 'Alerts & Updates', icon: <Bell/> },
        { id: 'u_refer', title: 'Refer and Earn', sub: 'Income & Stats', icon: <DollarSign/> },
        { id: 'u_feed', title: 'Feedback Share', sub: 'Rate experience', icon: <MessageSquare/> },
        { id: 'u_legal', title: 'Legal and Policy', sub: 'Terms & Privacy', icon: <Shield/> },
      ]
    },
    developer: {
      title: "Developer Portal",
      modules: [
        { id: 'd_profile', title: 'Developer Profile', sub: 'KYC & Account', icon: <User/> },
        { id: 'd_publish', title: 'Publish New Website', sub: 'Deployment Engine', icon: <UploadCloud/> },
        { id: 'd_buy_domain', title: 'Buy Global Domain', sub: 'Domain Search & Purchase', icon: <Globe/> },
        { id: 'd_buy_ssl', title: 'Buy SSL Certificate', sub: 'Security & Encryption', icon: <Lock/> },
        { id: 'd_status', title: 'Website Publish Status', sub: 'Workflow tracker', icon: <Activity/> },
        { id: 'd_renewal_website', title: 'Renewal Website', sub: 'Hosting & Server', icon: <RefreshCw/> },
        { id: 'd_renewal_domain', title: 'Renewal Domain', sub: 'Domain Expiry', icon: <RotateCw/> },
        { id: 'd_seo', title: 'SEO Ads Run', sub: 'Marketing & Analysis', icon: <TrendingUp/> },
        { id: 'd_project_list', title: 'Project List', sub: 'Manage Projects', icon: <Briefcase/> },
        { id: 'd_performance', title: 'Projects Performance', sub: 'Analytics & Stats', icon: <BarChart3/> },
        { id: 'd_invite', title: 'Invite Developers', sub: 'Team Management', icon: <UserPlus/> },
        { id: 'd_refer', title: 'Refer & Earn (Dev)', sub: 'Commission stats', icon: <DollarSign/> },
        { id: 'd_feed', title: 'Feedback Share', sub: 'Support tickets', icon: <MessageSquare/> },
        { id: 'd_legal', title: 'Legal & Policy', sub: 'Dev Agreement', icon: <Shield/> },
      ]
    },
    client: {
      title: "Website Client Workspace",
      modules: [
        { id: 'c_profile', title: 'Client Profile', sub: 'Business Identity', icon: <User/> },
        { id: 'c_performance', title: 'Website Performance', sub: 'Traffic & Analytics', icon: <BarChart3/> },
        { id: 'c_status', title: 'Website Status', sub: 'Site Health & Expiry', icon: <Zap/> },
        { id: 'c_renewal', title: 'Renewal Website', sub: 'Invoices & Plans', icon: <RotateCw/> },
        { id: 'c_ads', title: 'Website Ads Run', sub: 'Campaign ROI', icon: <TrendingUp/> },
        { id: 'c_refer', title: 'Refer Website', sub: 'Partner Rewards', icon: <Share2/> },
        { id: 'c_feedback', title: 'View Website Feedback', sub: 'Customer Reviews', icon: <MessageSquare/> },
        { id: 'c_legal', title: 'Legal & Policy', sub: 'Service SLA', icon: <Shield/> },
      ]
    },
    admin: {
      title: "Web Global Guru Admin",
      modules: [
        { id: 'a_profile', title: 'Admin Profile', sub: 'Master security', icon: <ShieldAlert/> },
        { id: 'a_listing', title: 'Listing Websites View', sub: 'Global Audit', icon: <LayoutGrid/> },
        { id: 'a_approve', title: 'Website Approval Settings', sub: 'Compliance Control', icon: <CheckCircle2/> },
        { id: 'a_renew_list', title: 'Renewal Website List', sub: 'Revenue Tracking', icon: <RotateCw/> },
        { id: 'a_ads_view', title: 'Website Ads View', sub: 'Ad Monitoring', icon: <Eye/> },
        { id: 'a_ads_set', title: 'Web Store Ads Settings', sub: 'Monetization', icon: <Settings2/> },
        { id: 'a_payments', title: 'Global Payments List', sub: 'Financial Ledger', icon: <CreditCard/> },
        { id: 'a_profit', title: 'Global Profit Checker', sub: 'Revenue Analytics', icon: <BarChart2/> },
        { id: 'a_legal', title: 'Legal and Policy Management', sub: 'Compliance Edit', icon: <Shield/> },
      ]
    }
  };

  const getContainerWidth = () => {
    if (isDesktop) return '1400px';
    if (isTablet) return '100%';
    return '100%';
  };

const getPadding = () => {
    if (isDesktop) return '0 40px';
    if (isTablet) return '0 24px';
    return '0 16px';
  };

  // Banner heights - Fixed heights to prevent layout shifts
  const getBannerHeight = () => {
    if (isDesktop) return '220px';
    if (isTablet) return '200px';
    return '170px';
  };

  // Banner border radius - Responsive
  const getBannerRadius = () => {
    if (isDesktop) return '24px';
    if (isTablet) return '20px';
    return '16px';
  };

  return (
    <div style={{
      ...styles.appWrapper,
      background: isDesktop ? `linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)` : lightest
    }}>
      <Header 
        t={{brandTagline: "SILK WEB SYSTEMS"}} 
        onProfileClick={() => setView('settings')} 
        currentView={view}
        isMobile={isMobile}
        isTablet={isTablet}
        isDesktop={isDesktop}
      />
      
      <div style={{
        ...styles.mainBody,
        padding: isDesktop ? '30px 0' : '20px 0'
      }}>
        <div style={{
          ...styles.mainContainer,
          maxWidth: getContainerWidth(),
          padding: getPadding()
        }}>
          <AnimatePresence mode="wait">
            {view === 'home' && (
              <motion.main 
                key="home" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                style={{
                  ...styles.homeView,
                  maxWidth: isDesktop ? '1200px' : '100%',
                  margin: '0 auto'
                }}
              >
                {/* Navigation Tabs */}
                <div style={{
                  ...styles.navWrapper,
                  justifyContent: isDesktop ? 'center' : 'flex-start',
                }}>
                  <div style={styles.navFadeLeft} />
                  <div style={{
                    ...styles.navScrollContainer,
                    overflowX: isMobile ? 'auto' : 'visible',
                    WebkitOverflowScrolling: 'touch',
                    scrollSnapType: isMobile ? 'x mandatory' : 'none',
                  }}>
                    {navTabs.map((tab) => (
                      <div key={tab.name} style={styles.navItemContainer}>
                        <motion.button 
                          style={{
                            ...(activeTab === tab.name ? styles.navTabActive : styles.navTab),
                            fontSize: isMobile ? '11px' : '13px',
                            flexShrink: 0,
                            scrollSnapAlign: isMobile ? 'start' : 'none',
                          }}
                          onClick={() => setActiveTab(tab.name)}
                          whileHover={{ 
                            scale: 1.02,
                            y: -2,
                            backgroundColor: activeTab === tab.name ? undefined : 'rgba(99, 102, 241, 0.15)',
                            boxShadow: '0 6px 20px rgba(99, 102, 241, 0.3), 0 0 30px rgba(139, 92, 246, 0.15)'
                          }}
                          whileTap={{ scale: 0.98, y: 0 }}
                          initial={false}
                          animate={activeTab === tab.name ? { 
                            backgroundColor: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4), 0 0 20px rgba(139, 92, 246, 0.3)'
                          } : {}}
                          transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        >
                          <motion.span 
                            style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '6px', 
                              color: activeTab === tab.name ? '#fff' : '#64748B',
                              fontWeight: activeTab === tab.name ? '700' : '600'
                            }}
                            animate={{ 
                              scale: activeTab === tab.name ? 1.05 : 1,
                              color: activeTab === tab.name ? '#ffffff' : '#6366F1'
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            {React.cloneElement(tab.icon, { size: isMobile ? 14 : 16, color: activeTab === tab.name ? '#ffffff' : '#64748B' })}
                            {tab.name}
                          </motion.span>
                        </motion.button>
                        {tab.badge && (
                          <motion.span 
                            style={{ 
                              ...styles.badge, 
                              background: tab.badge === 'New' ? '#10B981' : tab.badge === 'Hot' ? '#EF4444' : '#EC4899', 
                              fontSize: isMobile ? '9px' : '10px', 
                              padding: '2px 6px',
                              top: '-8px',
                              right: '-12px'
                            }}
                            initial={{ scale: 0, opacity: 0 }} 
                            animate={{ scale: 1, opacity: 1 }} 
                            transition={{ delay: 0.2, type: "spring" }}
                          >
                            {tab.badge}
                          </motion.span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div style={styles.navFadeRight} />
                </div>

{/* Banner Carousel - Fixed height container */}
                <div 
                  style={{
                    ...styles.bannerSection,
                    height: getBannerHeight(),
                  }}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <div style={{
                    ...styles.bannerContainer,
                    height: getBannerHeight(),
                    borderRadius: getBannerRadius(),
                  }}>
                    <AnimatePresence mode="wait">
                      <motion.div
key={banners[currentBanner].id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        style={styles.bannerCard}
                      >
                        {/* Poster Image Background */}
                        <div 
                          style={{
                            ...styles.bannerImage,
                            backgroundImage: `url(${banners[currentBanner].posterImage})`,
                          }} 
                        />
                        
                        {/* Dark Gradient Overlay for text readability */}
                        <div style={styles.bannerOverlay} />
                        
                        {/* Banner Content */}
                        <div style={{
                          ...styles.bannerContent,
                          padding: isMobile ? '15px 20px' : isTablet ? '20px 30px' : '30px 40px',
                        }}>
                          <h2 style={{
                            ...styles.bannerTitle,
                            fontSize: isMobile ? '20px' : isTablet ? '26px' : '32px',
                          }}>
                            {banners[currentBanner].title}
                          </h2>
                          <p style={{
                            ...styles.bannerTagline,
                            fontSize: isMobile ? '12px' : isTablet ? '14px' : '16px',
                          }}>
                            {banners[currentBanner].tagline}
                          </p>
                          <button style={{
                            ...styles.bannerButton,
                            padding: isMobile ? '6px 16px' : '8px 24px',
                            fontSize: isMobile ? '11px' : '13px',
                          }}>
                            {banners[currentBanner].buttonText}
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  
                  {/* Indicator Dots */}
                  <div style={styles.bannerDots}>
                    {banners.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentBanner(index)}
                        style={{
                          ...styles.bannerDot,
                          width: index === currentBanner ? (isMobile ? '16px' : '24px') : '8px',
                          background: index === currentBanner ? '#fff' : 'rgba(255,255,255,0.5)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Popular Apps Section */}
                <div style={styles.popularSection}>
                  <div style={{ ...styles.sectionHeaderRow, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? '8px' : '0' }}>
                    <h3 style={styles.sectionTitleSmall}>Popular Apps</h3>
                    <span style={styles.seeAllLink}>See All</span>
                  </div>
                  <div style={{ ...styles.appScrollContainer, paddingBottom: isMobile ? '10px' : '15px' }}>
                    {popularApps.map((app) => (
                      <motion.div key={app.id} style={{ ...styles.appItem, minWidth: isMobile ? '55px' : '65px' }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <div style={{ ...styles.appIconCircle, background: app.color, width: isMobile ? '50px' : '60px', height: isMobile ? '50px' : '60px' }}>
                          {React.cloneElement(app.icon, { size: isMobile ? 18 : 22 })}
                        </div>
                        <span style={{ ...styles.appName, maxWidth: isMobile ? '55px' : '65px', fontSize: isMobile ? '10px' : '11px' }}>{app.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>


                {/* Quick Access Section */}
                <div style={styles.quickAccessSection}>
                  <h3 style={{ ...styles.sectionHeader, fontSize: isMobile ? '14px' : '16px' }}>Quick Access</h3>
                  <div style={{ ...styles.quickGrid, gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(6, 1fr)', gap: isMobile ? '10px' : '15px' }}>
                    <motion.div style={{ ...styles.quickCard, padding: isMobile ? '15px' : '20px' }} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                      <Terminal size={isMobile ? 20 : 24} color={primary}/>
                      <span style={{ fontSize: isMobile ? '11px' : '13px' }}>Developer</span>
                    </motion.div>
                    <motion.div style={{ ...styles.quickCard, padding: isMobile ? '15px' : '20px' }} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                      <Briefcase size={isMobile ? 20 : 24} color={primary}/>
                      <span style={{ fontSize: isMobile ? '11px' : '13px' }}>Clients</span>
                    </motion.div>
                    <motion.div style={{ ...styles.quickCard, padding: isMobile ? '15px' : '20px' }} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                      <ShieldCheck size={isMobile ? 20 : 24} color={primary}/>
                      <span style={{ fontSize: isMobile ? '11px' : '13px' }}>Admin</span>
                    </motion.div>
                    {isDesktop && (
                      <>
                        <motion.div style={{...styles.quickCard, padding: '20px'}} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                          <Globe size={24} color={primary}/>
                          <span style={{ fontSize: '13px' }}>Domains</span>
                        </motion.div>
                        <motion.div style={{...styles.quickCard, padding: '20px'}} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                          <BarChart3 size={24} color={primary}/>
                          <span style={{ fontSize: '13px' }}>Analytics</span>
                        </motion.div>
                        <motion.div style={{...styles.quickCard, padding: '20px'}} onClick={() => setView('settings')} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                          <Shield size={24} color={primary}/>
                          <span style={{ fontSize: '13px' }}>Security</span>
                        </motion.div>
                      </>
                    )}
                  </div>
                </div>
              </motion.main>
            )}

            {view === 'settings' && (
              <motion.div 
                key="settings" 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0 }} 
                style={{
                  ...styles.dashboardCard,
                  borderRadius: isDesktop ? '32px' : isTablet ? '20px' : '16px',
                  margin: isMobile ? '10px 8px 100px' : isTablet ? '15px auto 120px' : '20px auto 120px',
                  maxWidth: isDesktop ? '900px' : isTablet ? '90%' : '100%',
                  width: isMobile ? 'calc(100% - 16px)' : '100%',
                  padding: isMobile ? '0' : '0',
                }}
              >
                <div style={{ ...styles.cardHeader, padding: isMobile ? '20px' : '30px 40px', flexDirection: isMobile ? 'row' : 'row', gap: isMobile ? '12px' : '20px' }}>
                  <button onClick={goBack} style={{ ...styles.backCircle, width: isMobile ? '38px' : '45px', height: isMobile ? '38px' : '45px' }}>
                    <ArrowLeft size={isMobile ? 18 : 20} color={primary} />
                  </button>
                  <h2 style={{ ...styles.sheetTitle, fontSize: isMobile ? '16px' : '20px' }}>
                    {activeModule ? activeModule.title : selectedRole ? roleData[selectedRole].title : "Control Center"}
                  </h2>
                </div>
                <div style={{ ...styles.scrollArea, padding: isMobile ? '15px' : '25px 35px 100px 35px' }}>
                  <AnimatePresence mode="wait">
                    {!selectedRole && (
                      <RoleGateway key="gateway" onSelect={(r) => setSelectedRole(r)} theme={primary} />
                    )}
                    {selectedRole && !activeModule && (
                      <div style={styles.verticalList}>
                        {roleData[selectedRole].modules.map(mod => (
                          <div key={mod.id} onClick={() => setActiveModule(mod)} style={{ ...styles.clickableRowCard, padding: isMobile ? '14px 18px' : '18px 25px', borderRadius: isMobile ? '18px' : '25px' }}>
                            <div style={{ ...styles.iconBoxSmall, background: `${primary}11`, width: isMobile ? '36px' : '40px', height: isMobile ? '36px' : '40px' }}>
                              {React.cloneElement(mod.icon, {size: isMobile ? 16 : 18, color: primary})}
                            </div>
                            <div style={{flex: 1}}>
                              <div style={{ ...styles.mTitle, fontSize: isMobile ? '13px' : '15px' }}>{mod.title}</div>
                              <div style={{ ...styles.mSub, fontSize: isMobile ? '10px' : '12px' }}>{mod.sub}</div>
                            </div>
                            <ChevronRight size={isMobile ? 16 : 18} color="#cbd5e1" />
                          </div>
                        ))}
                      </div>
                    )}
                    {activeModule && (
                      <RenderModuleContent key="renderContent" module={activeModule} themeColor={primary} isMobile={isMobile} isTablet={isTablet} isDesktop={isDesktop} />
                    )}
                  </AnimatePresence>
                  <div style={{ ...styles.vCard, marginTop: isMobile ? '25px' : '40px', padding: isMobile ? '12px' : '15px' }}>
                    <Info size={isMobile ? 14 : 16} color={primary} />
                    <span style={{ ...styles.vText, fontSize: isMobile ? '9px' : '11px' }}>ENGINE v1.2.6 • SECURE CONNECTION</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer isMobile={isMobile} isDesktop={isDesktop} />
    </div>
  );
}

const styles = {
  appWrapper: { minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', 'Segoe UI', sans-serif" },
  mainBody: { flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' },
  mainContainer: { width: '100%', margin: '0 auto' },
  homeView: { textAlign: 'center' },
  dashboardCard: { backgroundColor: '#ffffff', boxShadow: '0 25px 80px rgba(0, 0, 0, 0.08)', overflow: 'hidden', minHeight: '450px' },
  cardHeader: { display: 'flex', alignItems: 'center', borderBottom: '1px solid #F1F5F9' },
  backCircle: { borderRadius: '12px', background: '#F1F5F9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  sheetTitle: { fontSize: '20px', fontWeight: '800', color: '#1E293B', margin: 0 },
  scrollArea: { overflowY: 'auto' }, 
  verticalList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  clickableRowCard: { background: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', transition: '0.3s' },
  iconBoxSmall: { borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  mTitle: { fontWeight: '700', color: '#1E293B' },
  mSub: { color: '#94a3b8' },
  vCard: { padding: '15px', background: '#F1F5F9', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  vText: { color: '#64748B', fontWeight: '700' },
  navItemContainer: { position: 'relative', display: 'flex', alignItems: 'center', overflow: 'visible' },
  navScrollContainer: { display: 'flex', gap: '8px', overflowX: 'auto', overflowY: 'visible', padding: '8px 10px', whiteSpace: 'nowrap', scrollbarWidth: 'none', marginBottom: '15px', scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch', msOverflowStyle: 'none', alignItems: 'center', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.08) 100%)', borderRadius: '16px' },
  navTab: { 
    height: '36px', 
    padding: '0 18px', 
    borderRadius: '20px', 
    background: 'transparent', 
    border: 'none', 
    color: '#64748B', 
    fontWeight: '600', 
    cursor: 'pointer', 
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '6px', 
    whiteSpace: 'nowrap', 
    fontFamily: 'inherit', 
    flexShrink: 0, 
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
    fontSize: '13px'
  },
  navTabActive: { 
    height: '36px', 
    padding: '0 18px', 
    borderRadius: '20px', 
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', 
    border: 'none', 
    color: '#ffffff', 
    fontWeight: '700', 
    cursor: 'pointer', 
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '6px', 
    whiteSpace: 'nowrap', 
    fontFamily: 'inherit', 
    flexShrink: 0, 
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
    fontSize: '13px',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4), 0 0 20px rgba(139, 92, 246, 0.3)'
  },
  popularSection: { marginBottom: '30px', textAlign: 'left' },
  sectionHeaderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 5px', marginBottom: '15px' },
  sectionTitleSmall: { fontSize: '18px', fontWeight: '800', color: '#1E293B', margin: 0 },
  seeAllLink: { fontSize: '13px', fontWeight: '600', color: '#6366F1', cursor: 'pointer' },
  appScrollContainer: { display: 'flex', gap: '20px', overflowX: 'auto', padding: '5px 5px 15px 5px', scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x mandatory' },
  appItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', scrollSnapAlign: 'start' },
  appIconCircle: { borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px', color: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', border: '3px solid #fff' },
  appName: { fontWeight: '600', color: '#1E293B', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  quickAccessSection: { textAlign: 'left', marginTop: '20px' },
  quickGrid: { display: 'grid', gap: '15px' },
  quickCard: { background: '#fff', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)', cursor: 'pointer', fontWeight: '600', color: '#1E293B', border: '1px solid #E2E8F0', transition: '0.3s' },
  sectionHeader: { fontWeight: '800', color: '#1E293B', margin: '20px 0 15px 5px', textTransform: 'uppercase' },
  navWrapper: { position: 'relative', display: 'flex', alignItems: 'center', maxWidth: '1280px', margin: '0 auto 20px auto', padding: '0 24px', boxSizing: 'border-box' },
  navFadeLeft: { position: 'absolute', left: '24px', top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to right, #F8FAFC, transparent)', zIndex: 5, pointerEvents: 'none' },
  navFadeRight: { position: 'absolute', right: '24px', top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to left, #F8FAFC, transparent)', zIndex: 5, pointerEvents: 'none' },
  badge: { position: 'absolute', top: '-6px', right: '-10px', zIndex: 20, borderRadius: '8px', color: '#fff', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' },
  activeIndicator: { position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '3px', background: '#fff', borderRadius: '2px' },
  
// Banner Carousel Styles - Fixed position for proper stacking
  bannerSection: { position: 'relative', marginBottom: '30px', textAlign: 'left' },
bannerContainer: { position: 'relative', width: '100%', overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.15)' },
  bannerCard: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  bannerImage: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.5s ease' },
  bannerOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)', zIndex: 1 },
  bannerContent: { position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff' },
  bannerTitle: { fontWeight: '800', margin: '0 0 8px 0', textShadow: '0 2px 15px rgba(0,0,0,0.4)', letterSpacing: '0.5px' },
  bannerTagline: { fontWeight: '500', opacity: 0.95, margin: '0 0 20px 0', maxWidth: '80%' },
  bannerButton: { alignSelf: 'flex-start', background: '#fff', color: '#1E293B', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.3)', transition: '0.2s', textTransform: 'uppercase', letterSpacing: '0.5px' },
  bannerDots: { display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '15px' },
  bannerDot: { height: '8px', borderRadius: '4px', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' },
};

export default App;
