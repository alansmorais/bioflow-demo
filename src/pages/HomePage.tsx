import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { BRAND, THERAPIES, type TherapyItem } from '../data/brand';
import { ButterflyEmblem, InstagramIcon, WaveDivider } from '../components/BotanicalAccents';
import { TherapyModal } from '../components/TherapyModal';
import heroSanctuaryImg from '../assets/images/hero-sanctuary.jpg';
import botanicalRitualImg from '../assets/images/botanical-ritual.jpg';
import communityGatheringImg from '../assets/images/community-gathering.jpg';

interface HomePageProps {
  onOpenCommunity: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenCommunity }) => {
  const [selectedTherapy, setSelectedTherapy] = useState<TherapyItem | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    interest: 'Consulta Integrativa da Mulher',
    modality: 'Presencial em São Sebastião',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleScheduleFromModal = (therapyName: string) => {
    setSelectedTherapy(null);
    setFormState((prev) => ({ ...prev, interest: therapyName }));
    setSubmitted(false);
    const el = document.getElementById('fale-conosco');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsappUrl = () => {
    const text = [
      `Olá, ${BRAND.clinic.conciergeName} e equipe BIO FLOW!`,
      `Meu nome é ${formState.name || 'Visitante'}.`,
      `Gostaria de conversar sobre: ${formState.interest} (${formState.modality}).`,
      formState.message ? `Um pouco sobre o que busco: ${formState.message}` : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `https://wa.me/${BRAND.clinic.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <main id="inicio">
      {/* ==================== HERO ==================== */}
      <section className="bf-hero">
        <div className="bf-container bf-hero-grid">
          <div>
            <span className="bf-eyebrow">{BRAND.signature}</span>
            <h1 className="bf-hero-title">
              {BRAND.positioning.lead}{' '}
              <span className="bf-serif-italic">{BRAND.positioning.accent}</span>
            </h1>
            <p className="bf-hero-subtitle">
              {BRAND.mission} Em São Sebastião e no nosso ecossistema digital, integramos
              corpo, consciência e cuidado individualizado.
            </p>

            <div className="bf-hero-ctas">
              <a href="#fale-conosco" className="bf-btn bf-btn--primary">
                Fale Conosco
                <ArrowRight size={16} strokeWidth={1.6} />
              </a>
              <button
                type="button"
                className="bf-btn bf-btn--gold-soft"
                onClick={onOpenCommunity}
              >
                <Sparkles size={15} strokeWidth={1.6} />
                Comunidade {BRAND.communityName}
              </button>
            </div>

            <div className="bf-hero-belief">
              <ButterflyEmblem size={24} />
              <div>
                <span>Crença Central Bio Flow</span>
                <p>
                  “{BRAND.coreBelief.line1} {BRAND.coreBelief.line2}”
                </p>
              </div>
            </div>
          </div>

          <div className="bf-hero-visual">
            <div className="bf-hero-frame">
              <img
                src={heroSanctuaryImg}
                alt="Ambiente acolhedor inspirado na estética serena e natural da clínica BIO FLOW"
              />
            </div>
            <div className="bf-hero-float-card">
              <strong>Cura se constrói.</strong>
              <span>
                Saúde integrativa da mulher • Praia Canto do Mar, São Sebastião – SP
              </span>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* ==================== MANIFESTO / ESSÊNCIA ==================== */}
      <section id="essencia" className="bf-section bf-section--surface">
        <div className="bf-container bf-manifesto-grid">
          <div className="bf-manifesto-img">
            <img
              src={botanicalRitualImg}
              alt="Composição botânica em linho marfim e madeira natural representando equilíbrio e cuidado"
            />
          </div>

          <div>
            <span className="bf-eyebrow">Nosso Propósito</span>
            <h2 className="bf-quote-large">
              O corpo fala.{' '}
              <span className="bf-serif-italic">A Bio Flow ajuda você a escutar.</span>
            </h2>
            <p style={{ color: 'var(--bf-ink-muted)', marginBottom: '1.1rem' }}>
              {BRAND.purpose} Longe da frieza hospitalar e de soluções apressadas, criamos um
              espaço de escuta profunda onde cada mulher compreende seus sinais e retoma o
              protagonismo da própria vitalidade.
            </p>
            <p style={{ color: 'var(--bf-ink-muted)' }}>
              Cuidar de si não precisa ser pesado nem rígido. Quando há clareza, ciência
              integrativa e acolhimento verdadeiro, o organismo encontra seu próprio ritmo de
              equilíbrio — porque <strong style={{ color: 'var(--bf-deep-blue)', fontWeight: 500 }}>você merece ser Flow</strong>.
            </p>

            <div className="bf-pillars-strip" aria-label="Valores percebidos na experiência Bio Flow">
              {BRAND.values.map((value) => (
                <span key={value} className="bf-pill-tag">
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TERAPIAS PRINCIPAIS ==================== */}
      <section id="terapias" className="bf-section">
        <div className="bf-container">
          <div className="bf-section-header">
            <span className="bf-eyebrow">Cuidado Individualizado</span>
            <h2 className="bf-section-title">
              Quatro caminhos integrativos para{' '}
              <span className="bf-serif-italic">reconstruir o seu equilíbrio</span>
            </h2>
            <p className="bf-section-desc">
              Cada terapia é escolhida e combinada de acordo com a sua história, seu momento
              de vida e a escuta atenta do que o seu corpo expressa. Clique em uma frente para
              conhecer os detalhes.
            </p>
          </div>

          <div className="bf-therapies-grid">
            {THERAPIES.map((therapy, idx) => (
              <button
                key={therapy.id}
                type="button"
                className="bf-therapy-card"
                onClick={() => setSelectedTherapy(therapy)}
              >
                <div>
                  <div className="bf-therapy-index">
                    <span className="bf-therapy-num">0{idx + 1}</span>
                    <span className="bf-therapy-tag">{therapy.shortTag}</span>
                  </div>
                  <h3>{therapy.name}</h3>
                  <p>{therapy.essence}</p>
                </div>

                <span className="bf-therapy-link">
                  Compreender esta terapia
                  <ArrowRight size={15} strokeWidth={1.6} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DRA. MARLI PAULINO ==================== */}
      <section id="dra-marli" className="bf-section bf-section--surface">
        <div className="bf-container">
          <div className="bf-specialist-card">
            <div className="bf-portrait-placeholder">
              <ButterflyEmblem size={44} />
              <span className="bf-portrait-placeholder-badge">
                Retrato Oficial • Dra. Marli Paulino
              </span>
              <p className="bf-portrait-caption">
                Espaço reservado para o retrato editorial da Dra. Marli em luz natural e
                paleta marfim/madeira.
              </p>
            </div>

            <div>
              <span className="bf-eyebrow">Idealizadora & Facilitadora de Cura</span>
              <h2 className="bf-section-title" style={{ marginBottom: '0.4rem' }}>
                {BRAND.specialist.name}
              </h2>
              <div className="bf-specialist-meta">
                <span className="bf-crbm-badge">{BRAND.specialist.credentials}</span>
                <span className="bf-pill-tag">{BRAND.specialist.specialty}</span>
              </div>

              <div className="bf-specialist-bio">
                {BRAND.specialist.bioParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="bf-signature-line">
                <span className="bf-signature-name">Dra. Marli Paulino</span>
                <a
                  href={BRAND.specialist.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bf-btn bf-btn--outline bf-btn--sm"
                >
                  <InstagramIcon size={15} />
                  {BRAND.specialist.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="bf-team-strip" aria-label="Equipe multidisciplinar da Clínica Bio Flow">
            {BRAND.team.map((member, index) => (
              <div key={`${member.name}-${index}`} className="bf-team-card">
                <span>{member.role}</span>
                <strong>{member.name}</strong>
                <p>{member.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PONTE PARA O ECOSSISTEMA (COMUNIDADE FLOW) ==================== */}
      <section className="bf-section bf-section--tint">
        <div className="bf-container">
          <div className="bf-eco-showcase">
            <div>
              <span className="bf-eyebrow">Ecossistema • Comunidade {BRAND.communityName}</span>
              <h2 className="bf-section-title">
                A cura continua além das{' '}
                <span className="bf-serif-italic">paredes do consultório</span>
              </h2>
              <p className="bf-section-desc">
                Da clínica presencial ao portal exclusivo da <strong>Comunidade {BRAND.communityName}</strong>{' '}
                (em domínio próprio conectado à BIO FLOW®): um refúgio acolhedor onde mulheres
                constroem saúde com trilhas integrativas, encontros e acompanhamento contínuo.
              </p>

              <div className="bf-eco-features">
                <div className="bf-eco-mini">
                  <strong>
                    <BookOpen size={16} color="var(--bf-serenity)" />
                    Trilhas de Consciência
                  </strong>
                  <p>Aulas curtas, áudios guiados e guias sobre ciclos, sono e vitalidade.</p>
                </div>
                <div className="bf-eco-mini">
                  <strong>
                    <Users size={16} color="var(--bf-serenity)" />
                    Círculos de Escuta
                  </strong>
                  <p>Conversas moderadas e espaço direto para perguntas à Dra. Marli.</p>
                </div>
                <div className="bf-eco-mini">
                  <strong>
                    <Calendar size={16} color="var(--bf-serenity)" />
                    Encontros & Vivências
                  </strong>
                  <p>Rodas online ao vivo e encontros presenciais em São Sebastião.</p>
                </div>
                <div className="bf-eco-mini">
                  <strong>
                    <HeartHandshake size={16} color="var(--bf-serenity)" />
                    Diário “O Corpo Fala”
                  </strong>
                  <p>Registro gentil de energia, sono e sinais corporais para sua jornada.</p>
                </div>
              </div>

              <button
                type="button"
                className="bf-btn bf-btn--primary"
                onClick={onOpenCommunity}
              >
                <Sparkles size={16} strokeWidth={1.6} />
                Ver Modelo da Comunidade {BRAND.communityName}
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div className="bf-eco-photo">
                <img
                  src={communityGatheringImg}
                  alt="Mulheres em conversa serena em ambiente iluminado com madeira natural e linho marfim"
                />
              </div>
              <p
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--bf-ink-muted)',
                  textAlign: 'center',
                }}
              >
                Experimente agora a navegação completa nos perfis{' '}
                <strong style={{ color: 'var(--bf-deep-blue)' }}>Visitante</strong>,{' '}
                <strong style={{ color: 'var(--bf-deep-blue)' }}>Membro Flow</strong> e{' '}
                <strong style={{ color: 'var(--bf-deep-blue)' }}>Paciente Bio Flow</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider flip />

      {/* ==================== CLÍNICA PRESENCIAL & FALE CONOSCO ==================== */}
      <section id="fale-conosco" className="bf-section">
        <div className="bf-container">
          <div className="bf-section-header">
            <span className="bf-eyebrow">Fale Conosco</span>
            <h2 className="bf-section-title">
              Converse com nossa equipe e dê o{' '}
              <span className="bf-serif-italic">primeiro passo</span>
            </h2>
            <p className="bf-section-desc">
              Nosso atendimento é humano do início ao fim. Ao clicar em Fale Conosco, a{' '}
              <strong>{BRAND.clinic.conciergeName}</strong> recebe você diretamente no WhatsApp da
              clínica para tirar dúvidas e organizar seu horário com tranquilidade.
            </p>
          </div>

          <div className="bf-booking-grid">
            <div className="bf-clinic-card">
              <div>
                <h3 style={{ fontSize: '1.7rem', marginBottom: '0.35rem' }}>
                  Clínica BIO FLOW®
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--bf-ink-muted)' }}>
                  Um espaço de tranquilidade à beira-mar, desenhado para acolher sem pressa.
                </p>
              </div>

              <div className="bf-info-row">
                <span className="bf-info-icon">
                  <MapPin size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <strong>Endereço</strong>
                  <p>
                    {BRAND.clinic.addressLine1}
                    <br />
                    {BRAND.clinic.addressLine2}
                  </p>
                </div>
              </div>

              <div className="bf-info-row">
                <span className="bf-info-icon">
                  <Clock size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <strong>Atendimento</strong>
                  <p>{BRAND.clinic.hours}</p>
                </div>
              </div>

              <div className="bf-info-row">
                <span className="bf-info-icon">
                  <InstagramIcon size={18} />
                </span>
                <div>
                  <strong>Instagram Oficial</strong>
                  <p>
                    <a
                      href={BRAND.specialist.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--bf-serenity)', fontWeight: 500 }}
                    >
                      {BRAND.specialist.instagramHandle}
                    </a>
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                <a
                  href={BRAND.clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bf-btn bf-btn--outline bf-btn--sm"
                >
                  Abrir no Google Maps
                </a>
                <button
                  type="button"
                  className="bf-btn bf-btn--gold-soft bf-btn--sm"
                  onClick={onOpenCommunity}
                >
                  Conhecer a Comunidade
                </button>
              </div>
            </div>

            <div className="bf-form-card">
              {submitted ? (
                <div className="bf-confirmation-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <CheckCircle2 size={24} color="var(--bf-serenity)" />
                    <h3 style={{ fontSize: '1.65rem' }}>Recebemos seu pedido de acolhimento</h3>
                  </div>
                  <p style={{ color: 'var(--bf-ink-muted)', fontSize: '0.93rem' }}>
                    Obrigada, <strong>{formState.name}</strong>. Sua mensagem sobre{' '}
                    <strong>{formState.interest}</strong> ({formState.modality}) está pronta.
                    Clique abaixo para falar direto com a <strong>{BRAND.clinic.conciergeName}</strong>{' '}
                    no WhatsApp da clínica:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <a
                      href={buildWhatsappUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="bf-btn bf-btn--primary"
                    >
                      <MessageCircle size={16} strokeWidth={1.6} />
                      Falar com a {BRAND.clinic.conciergeName} no WhatsApp
                    </a>
                    <button
                      type="button"
                      className="bf-btn bf-btn--outline"
                      onClick={() => setSubmitted(false)}
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bf-form-grid">
                  <div>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>
                      Fale Conosco — Atendimento Humanizado
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--bf-ink-muted)' }}>
                      Preencha rapidamente e a <strong>{BRAND.clinic.conciergeName}</strong> assume
                      a conversa com você pelo WhatsApp para orientar e agendar.
                    </p>
                  </div>

                  <div className="bf-form-grid bf-form-grid--two">
                    <div className="bf-field">
                      <label htmlFor="bf-name">Seu nome</label>
                      <input
                        id="bf-name"
                        className="bf-input"
                        type="text"
                        required
                        placeholder="Como gosta de ser chamada"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="bf-field">
                      <label htmlFor="bf-phone">WhatsApp</label>
                      <input
                        id="bf-phone"
                        className="bf-input"
                        type="tel"
                        required
                        placeholder="(12) 99999-9999"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="bf-form-grid bf-form-grid--two">
                    <div className="bf-field">
                      <label htmlFor="bf-interest">O que você busca</label>
                      <select
                        id="bf-interest"
                        className="bf-select"
                        value={formState.interest}
                        onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      >
                        <option value="Consulta Integrativa da Mulher">
                          Consulta Integrativa da Mulher
                        </option>
                        <option value="Terapia Ortomolecular">Terapia Ortomolecular</option>
                        <option value="Ozonioterapia">Ozonioterapia</option>
                        <option value="Terapia Neural">Terapia Neural</option>
                        <option value="Fisioterapia">Fisioterapia</option>
                        <option value="Comunidade Mulher Inteira">
                          Comunidade Mulher Inteira
                        </option>
                      </select>
                    </div>
                    <div className="bf-field">
                      <label htmlFor="bf-modality">Formato preferido</label>
                      <select
                        id="bf-modality"
                        className="bf-select"
                        value={formState.modality}
                        onChange={(e) => setFormState({ ...formState, modality: e.target.value })}
                      >
                        <option value="Presencial em São Sebastião">
                          Presencial em São Sebastião
                        </option>
                        <option value="Acompanhamento Online / Comunidade">
                          Online / Comunidade Flow
                        </option>
                        <option value="Ainda quero entender o melhor caminho">
                          Quero orientação da equipe
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="bf-field">
                    <label htmlFor="bf-message">O que seu corpo tem pedido hoje? (opcional)</label>
                    <textarea
                      id="bf-message"
                      className="bf-textarea"
                      placeholder="Compartilhe se desejar — cansaço, equilíbrio hormonal, dores, prevenção ou vontade de fazer parte da comunidade..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                    <button type="submit" className="bf-btn bf-btn--primary">
                      Falar com a clínica no WhatsApp
                      <ArrowRight size={16} strokeWidth={1.6} />
                    </button>
                    <span style={{ fontSize: '0.78rem', color: 'var(--bf-ink-muted)' }}>
                      Zero compromisso • Atendimento acolhedor
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <TherapyModal
        therapy={selectedTherapy}
        onClose={() => setSelectedTherapy(null)}
        onSchedule={handleScheduleFromModal}
      />
    </main>
  );
};
