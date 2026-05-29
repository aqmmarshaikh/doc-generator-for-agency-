'use client';

import { useApp } from './ThemeProvider';
import { t } from '@/lib/translations';
import { Module } from '@/types';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileSignature,
  MessageSquareHeart,
  Receipt,
  Globe,
  Heart,
  ChevronRight,
} from 'lucide-react';

const modules: { id: Module; icon: React.ReactNode; color: string }[] = [
  { id: 'dashboard', icon: <LayoutDashboard size={18} />, color: '#C9A84C' },
  { id: 'contract', icon: <FileSignature size={18} />, color: '#7C6EFA' },
  { id: 'welcome', icon: <MessageSquareHeart size={18} />, color: '#4ECDC4' },
  { id: 'invoice', icon: <Receipt size={18} />, color: '#FF6B9D' },
  { id: 'portal', icon: <Globe size={18} />, color: '#45B7D1' },
  { id: 'thankyou', icon: <Heart size={18} />, color: '#F7D374' },
];

export default function Sidebar() {
  const { language, activeModule, setActiveModule } = useApp();

  const moduleLabels: Record<Module, string> = {
    dashboard: t(language, 'dashboard'),
    contract: t(language, 'contractTitle'),
    welcome: t(language, 'welcomeTitle'),
    invoice: t(language, 'invoiceTitle'),
    portal: t(language, 'portalTitle'),
    thankyou: t(language, 'thankYouTitle'),
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">
          <span className="brand-logo-text">TB</span>
        </div>
        <div>
          <div className="brand-name">{t(language, 'appName')}</div>
          <div className="brand-tagline">{t(language, 'tagline')}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {modules.map((mod) => (
          <motion.button
            key={mod.id}
            onClick={() => setActiveModule(mod.id)}
            className={`sidebar-item ${activeModule === mod.id ? 'active' : ''}`}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <span className="sidebar-icon" style={{ color: activeModule === mod.id ? mod.color : undefined }}>
              {mod.icon}
            </span>
            <span className="sidebar-label">{moduleLabels[mod.id]}</span>
            {activeModule === mod.id && (
              <ChevronRight size={14} className="sidebar-chevron" style={{ color: mod.color }} />
            )}
          </motion.button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-text">AMMAR SHAIKH</div>
        <div className="sidebar-footer-sub">TechyBoy Agency</div>
      </div>
    </aside>
  );
}
