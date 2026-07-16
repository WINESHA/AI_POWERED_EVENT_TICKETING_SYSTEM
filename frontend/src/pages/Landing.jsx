import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, QrCode, TrendingUp, ChevronRight } from 'lucide-react';

export default function Landing() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6rem 2rem', minHeight: 'calc(100vh - 80px)' }}>
      
      {/* --- AMBIENT ANIMATED BACKGROUND ORBS --- */}
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: 'absolute', top: '10%', left: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%', zIndex: 0 }}
      />
      <motion.div 
        animate={{ y: [0, 40, 0], x: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: 'absolute', bottom: '10%', right: '10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%', zIndex: 0 }}
      />

      {/* --- MAIN HERO CONTENT --- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ maxWidth: '850px', textAlign: 'center', zIndex: 10, marginTop: '2rem' }}
      >
        <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '50px', color: '#60a5fa', fontSize: '0.9rem', fontWeight: '600', marginBottom: '1.5rem' }}>
          ✨ Version 1.0 is now live
        </div>
        
        <h1 style={{ fontSize: '4.5rem', fontWeight: '900', color: '#ffffff', marginBottom: '1.5rem', lineHeight: '1.1', letterSpacing: '-1px' }}>
          Intelligent Ticketing <br />
          <span style={{ background: 'linear-gradient(to right, #3b82f6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Powered by AI.</span>
        </h1>
        
        <p style={{ fontSize: '1.2rem', color: '#94a3b8', marginBottom: '3rem', lineHeight: '1.7', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
          SmartEvent AI eliminates ticket fraud with instant cryptographic QR generation and empowers organizers with real-time predictive analytics.
        </p>
        
        <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center' }}>
          <Link to="/login" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2.2rem', background: '#ffffff', color: '#0f172a', borderRadius: '50px', fontSize: '1.05rem', fontWeight: '700', textDecoration: 'none', transition: '0.2s' }}>
            Start Building
            <ChevronRight size={18} />
          </Link>
          <Link to="/dashboard" style={{ padding: '1rem 2.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ffffff', borderRadius: '50px', fontSize: '1.05rem', fontWeight: '600', textDecoration: 'none', backdropFilter: 'blur(10px)' }}>
            View Live Demo
          </Link>
        </div>
      </motion.div>

      {/* --- GLASSMORPHISM FEATURE CARDS --- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{ display: 'flex', gap: '2rem', marginTop: '6rem', flexWrap: 'wrap', justifyContent: 'center', zIndex: 10 }}
      >
        <FeatureCard 
          icon={<QrCode size={32} color="#60a5fa"/>} 
          title="Dynamic QR Scanning" 
          desc="Each ticket generates a unique cryptographic QR code verified instantly by our Node.js backend." 
        />
        <FeatureCard 
          icon={<TrendingUp size={32} color="#a855f7"/>} 
          title="Predictive Analytics" 
          desc="Real-time dashboards tracking attendance metrics, revenue flow, and peak booking windows." 
        />
        <FeatureCard 
          icon={<Sparkles size={32} color="#34d399"/>} 
          title="Smart Recommendations" 
          desc="AI-driven insights to help organizers optimize pricing and maximize event capacity." 
        />
      </motion.div>
    </div>
  );
}

// Reusable Glassmorphism Component
function FeatureCard({ icon, title, desc }) {
  return (
    <div style={{ 
      background: 'rgba(255, 255, 255, 0.02)', 
      backdropFilter: 'blur(16px)',
      padding: '2rem', 
      borderRadius: '20px', 
      width: '320px', 
      textAlign: 'left', 
      border: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ marginBottom: '1.2rem', background: 'rgba(255,255,255,0.05)', display: 'inline-block', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#ffffff', fontWeight: '600' }}>{title}</h3>
      <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6' }}>{desc}</p>
    </div>
  );
}