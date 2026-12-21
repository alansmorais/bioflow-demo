import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { TherapyItem } from '../data/brand';

interface TherapyModalProps {
  therapy: TherapyItem | null;
  onClose: () => void;
  onSchedule: (therapyName: string) => void;
}

export const TherapyModal: React.FC<TherapyModalProps> = ({
  therapy,
  onClose,
  onSchedule,
}) => {
  if (!therapy) return null;

  return (
    <div
      className="bf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="therapy-modal-title"
      onClick={onClose}
    >
      <div className="bf-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="bf-modal-close"
          onClick={onClose}
          aria-label="Fechar detalhes da terapia"
        >
          <X size={18} strokeWidth={1.6} />
        </button>

        <span className="bf-therapy-tag">{therapy.shortTag}</span>
        <h2
          id="therapy-modal-title"
          style={{ fontSize: '2.1rem', marginTop: '0.65rem', marginBottom: '0.6rem' }}
        >
          {therapy.name}
        </h2>
        <p style={{ color: 'var(--bf-ink)', fontSize: '0.95rem', marginBottom: '1rem' }}>
          {therapy.description}
        </p>

        <div
          style={{
            background: 'var(--bf-ivory)',
            border: '1px solid var(--bf-border)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem 1.2rem',
            marginBottom: '1rem',
          }}
        >
          <strong
            style={{
              display: 'block',
              fontSize: '0.73rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--bf-wood)',
              marginBottom: '0.25rem',
            }}
          >
            Como atua no corpo
          </strong>
          <p style={{ fontSize: '0.9rem', color: 'var(--bf-ink-muted)' }}>{therapy.howItActs}</p>
        </div>

        <div style={{ marginBottom: '1.05rem' }}>
          <strong
            style={{
              display: 'block',
              fontSize: '0.73rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--bf-wood)',
            }}
          >
            Indicado para mulheres que buscam
          </strong>
          <ul className="bf-modal-list">
            {therapy.forWhom.map((item) => (
              <li key={item} style={{ fontSize: '0.9rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p
          style={{
            fontSize: '0.83rem',
            color: 'var(--bf-serenity)',
            fontStyle: 'italic',
            marginBottom: '1.2rem',
          }}
        >
          {therapy.sessionNote}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            type="button"
            className="bf-btn bf-btn--primary"
            onClick={() => onSchedule(therapy.name)}
          >
            Falar com a clínica sobre {therapy.name}
            <ArrowRight size={16} strokeWidth={1.6} />
          </button>
          <button type="button" className="bf-btn bf-btn--outline" onClick={onClose}>
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
};
