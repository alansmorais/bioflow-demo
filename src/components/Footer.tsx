import React from 'react';
import { MapPin } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BioFlowLogo } from './BioFlowLogo';
import { InstagramIcon } from './BotanicalAccents';
import type { AppView } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateView }) => {
  return (
    <footer className="bf-footer">
      <div className="bf-container">
        <div className="bf-footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <BioFlowLogo tone="light" size="sm" />
            <p style={{ maxWidth: '340px' }}>
              {BRAND.purpose}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: 'var(--bf-gold)',
              }}
            >
              “Cura se constrói. Você merece ser Flow.”
            </p>
          </div>

          <div>
            <h4>Ecossistema</h4>
            <ul>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('site', 'essencia')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer' }}
                >
                  A Clínica & Propósito
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('site', 'terapias')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer' }}
                >
                  Terapias Integrativas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('site', 'dra-marli')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer' }}
                >
                  Dra. Marli Paulino • {BRAND.specialist.crbm}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('comunidade')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'var(--bf-gold)', cursor: 'pointer' }}
                >
                  Comunidade Mulher Inteira (Ecossistema)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Clínica Presencial</h4>
            <ul>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '4px', color: 'var(--bf-gold)' }} />
                <span>
                  {BRAND.clinic.addressLine1}
                  <br />
                  {BRAND.clinic.addressLine2}
                </span>
              </li>
              <li>{BRAND.clinic.hours}</li>
              <li style={{ marginTop: '0.4rem' }}>
                <a
                  href={BRAND.specialist.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--bf-gold)' }}
                >
                  <InstagramIcon size={16} />
                  {BRAND.specialist.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="bf-footer-bottom">
          <span>
            © {CURRENT_YEAR} {BRAND.name} {BRAND.signature}. Todos os direitos reservados.
          </span>
          <span>
            {BRAND.specialist.name} — {BRAND.specialist.credentials}
          </span>
        </div>
      </div>
    </footer>
  );
};
