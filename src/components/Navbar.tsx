import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { BioFlowLogo } from './BioFlowLogo';

export type AppView = 'site' | 'comunidade';

interface NavbarProps {
  currentView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigateView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header className="bf-header">
      <div className="bf-container bf-header-inner">
        <button
          type="button"
          onClick={() => handleLink('site', 'inicio')}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
          aria-label="Ir para o início da BIO FLOW"
        >
          <BioFlowLogo size="sm" />
        </button>

        <nav className="bf-nav-desktop" aria-label="Navegação principal">
          <button
            type="button"
            className={`bf-nav-link ${currentView === 'site' ? 'bf-nav-link--active' : ''}`}
            onClick={() => handleLink('site', 'essencia')}
          >
            A Clínica
          </button>
          <button
            type="button"
            className="bf-nav-link"
            onClick={() => handleLink('site', 'terapias')}
          >
            Terapias
          </button>
          <button
            type="button"
            className="bf-nav-link"
            onClick={() => handleLink('site', 'dra-marli')}
          >
            Dra. Marli
          </button>
          <button
            type="button"
            className={`bf-nav-pill ${currentView === 'comunidade' ? 'bf-nav-pill--active' : ''}`}
            onClick={() => handleLink('comunidade')}
          >
            <Sparkles size={14} strokeWidth={1.7} />
            Comunidade Flow
          </button>
        </nav>

        <div className="bf-nav-actions">
          <button
            type="button"
            className="bf-btn bf-btn--primary bf-btn--sm"
            onClick={() => handleLink('site', 'agendar')}
          >
            Agendar Acolhimento
          </button>
        </div>

        <button
          type="button"
          className="bf-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="bf-mobile-menu">
          <button type="button" className="bf-nav-link" onClick={() => handleLink('site', 'essencia')}>
            A Clínica & Filosofia
          </button>
          <button type="button" className="bf-nav-link" onClick={() => handleLink('site', 'terapias')}>
            Terapias Integrativas
          </button>
          <button type="button" className="bf-nav-link" onClick={() => handleLink('site', 'dra-marli')}>
            Dra. Marli Paulino
          </button>
          <button
            type="button"
            className={`bf-nav-pill ${currentView === 'comunidade' ? 'bf-nav-pill--active' : ''}`}
            onClick={() => handleLink('comunidade')}
            style={{ width: 'fit-content' }}
          >
            <Sparkles size={14} strokeWidth={1.7} />
            Entrar na Comunidade Flow
          </button>
          <button
            type="button"
            className="bf-btn bf-btn--primary bf-btn--sm"
            onClick={() => handleLink('site', 'agendar')}
            style={{ marginTop: '0.35rem', width: 'fit-content' }}
          >
            Agendar Acolhimento
          </button>
        </div>
      )}
    </header>
  );
};
