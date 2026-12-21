import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Feather,
  Heart,
  Lock,
  MessageCircle,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  COMMUNITY_EVENTS,
  INITIAL_JOURNAL,
  INITIAL_POSTS,
  INITIAL_TRACKS,
  TIER_META,
  type BodyJournalEntry,
  type CirclePost,
  type MemberTier,
} from '../data/community';
import { ButterflyEmblem } from '../components/BotanicalAccents';

type CommunityTab = 'inicio' | 'trilhas' | 'circulos' | 'agenda' | 'diario';

interface CommunityPageProps {
  onBackToSite: (sectionId?: string) => void;
}

const STORAGE_KEYS = {
  completed: 'bioflow_completed_lessons_v1',
  posts: 'bioflow_circle_posts_v1',
  rsvps: 'bioflow_event_rsvps_v1',
  journal: 'bioflow_body_journal_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const CommunityPage: React.FC<CommunityPageProps> = ({ onBackToSite }) => {
  const [tier, setTier] = useState<MemberTier>('membro');
  const [activeTab, setActiveTab] = useState<CommunityTab>('inicio');

  // Persisted interactive state
  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    loadJson(STORAGE_KEYS.completed, ['esc-1']),
  );
  const [posts, setPosts] = useState<CirclePost[]>(() =>
    loadJson(STORAGE_KEYS.posts, INITIAL_POSTS),
  );
  const [rsvps, setRsvps] = useState<string[]>(() =>
    loadJson(STORAGE_KEYS.rsvps, ['evt-1']),
  );
  const [journal, setJournal] = useState<BodyJournalEntry[]>(() =>
    loadJson(STORAGE_KEYS.journal, INITIAL_JOURNAL),
  );

  // Track viewer state
  const [selectedLessonId, setSelectedLessonId] = useState<string>('esc-1');

  // Circles state
  const [circleFilter, setCircleFilter] = useState<string>('Todos');
  const [newPostCircle, setNewPostCircle] = useState<CirclePost['circle']>('Acolhimento');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Journal form state
  const [energy, setEnergy] = useState(4);
  const [sleep, setSleep] = useState(4);
  const [calm, setCalm] = useState(4);
  const [signal, setSignal] = useState('Respiração tranquila e boa disposição');
  const [journalNote, setJournalNote] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rsvps, JSON.stringify(rsvps));
  }, [rsvps]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.journal, JSON.stringify(journal));
  }, [journal]);

  const canAccess = (required: 'aberto' | 'membro' | 'paciente') => {
    if (required === 'aberto') return true;
    if (required === 'membro') return tier === 'membro' || tier === 'paciente';
    return tier === 'paciente';
  };

  const totalLessons = INITIAL_TRACKS.reduce((sum, track) => sum + track.lessons.length, 0);

  const selectedLessonBundle = (() => {
    for (const track of INITIAL_TRACKS) {
      const lesson = track.lessons.find((l) => l.id === selectedLessonId);
      if (lesson) return { track, lesson };
    }
    return { track: INITIAL_TRACKS[0], lesson: INITIAL_TRACKS[0].lessons[0] };
  })();

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId],
    );
  };

  const toggleRsvp = (eventId: string) => {
    setRsvps((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId],
    );
  };

  const handleToggleWarmth = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const already = Boolean(post.warmedByMe);
        return {
          ...post,
          warmedByMe: !already,
          warmthCount: already ? Math.max(0, post.warmthCount - 1) : post.warmthCount + 1,
        };
      }),
    );
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;
    const created: CirclePost = {
      id: `post-${Date.now()}`,
      circle: newPostCircle,
      author: TIER_META[tier].greetingName === 'Bem-vinda' ? 'Visitante Flow' : TIER_META[tier].greetingName,
      authorRole: TIER_META[tier].label,
      timeLabel: 'Agora mesmo',
      title: newPostTitle.trim(),
      body: newPostBody.trim(),
      warmthCount: 1,
      warmedByMe: true,
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
    setNewPostTitle('');
    setNewPostBody('');
  };

  const handleAddReply = (postId: string) => {
    const text = (replyDrafts[postId] || '').trim();
    if (!text) return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              replies: [
                ...post.replies,
                {
                  id: `rep-${Date.now()}`,
                  author:
                    TIER_META[tier].greetingName === 'Bem-vinda'
                      ? 'Visitante'
                      : TIER_META[tier].greetingName,
                  timeLabel: 'Agora mesmo',
                  body: text,
                },
              ],
            }
          : post,
      ),
    );
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const entry: BodyJournalEntry = {
      id: `j-${Date.now()}`,
      dateLabel: `Hoje • ${timeStr}`,
      energy,
      sleep,
      calm,
      signal: signal.trim() || 'Observação diária',
      note: journalNote.trim() || 'Registro de escuta consciente realizado.',
    };
    setJournal((prev) => [entry, ...prev]);
    setJournalNote('');
  };

  const filteredPosts =
    circleFilter === 'Todos' ? posts : posts.filter((p) => p.circle === circleFilter);

  const meta = TIER_META[tier];

  return (
    <div className="bf-community-shell">
      <div className="bf-container">
        {/* Barra discreta de simulação do Ecossistema Híbrido */}
        <div className="bf-proto-bar">
          <div className="bf-proto-label">
            <Sparkles size={16} color="var(--bf-gold)" />
            <span>
              <strong>Modelo Navegável • Comunidade Mulher Inteira</strong> — alterne o perfil para
              visualizar o ecossistema:
            </span>
          </div>

          <div className="bf-tier-switcher" role="tablist" aria-label="Perfil de visualização">
            {(['visitante', 'membro', 'paciente'] as MemberTier[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={tier === item}
                className={`bf-tier-btn ${tier === item ? 'bf-tier-btn--active' : ''}`}
                onClick={() => setTier(item)}
              >
                {TIER_META[item].label}
              </button>
            ))}
          </div>
        </div>

        <div className="bf-community-layout">
          {/* Sidebar Serena (no celular fica em fluxo normal em pílulas, sem cobrir o conteúdo) */}
          <aside className="bf-community-sidebar" aria-label="Espaços da Comunidade Mulher Inteira">
            <div className="bf-sidebar-profile">
              <strong>
                {tier === 'visitante' ? 'Olá, Visitante' : `Olá, ${meta.greetingName}`}
              </strong>
              <span>{meta.badge}</span>
              <p
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--bf-ink-muted)',
                  marginTop: '0.55rem',
                  lineHeight: 1.5,
                }}
              >
                {meta.description}
              </p>
            </div>

            <div className="bf-sidebar-nav">
              <button
                type="button"
                className={`bf-sidebar-btn ${activeTab === 'inicio' ? 'bf-sidebar-btn--active' : ''}`}
                onClick={() => setActiveTab('inicio')}
              >
                <Compass size={17} strokeWidth={1.6} />
                Início
              </button>
              <button
                type="button"
                className={`bf-sidebar-btn ${activeTab === 'trilhas' ? 'bf-sidebar-btn--active' : ''}`}
                onClick={() => setActiveTab('trilhas')}
              >
                <BookOpen size={17} strokeWidth={1.6} />
                Trilhas
              </button>
              <button
                type="button"
                className={`bf-sidebar-btn ${activeTab === 'circulos' ? 'bf-sidebar-btn--active' : ''}`}
                onClick={() => setActiveTab('circulos')}
              >
                <Users size={17} strokeWidth={1.6} />
                Círculos
              </button>
              <button
                type="button"
                className={`bf-sidebar-btn ${activeTab === 'agenda' ? 'bf-sidebar-btn--active' : ''}`}
                onClick={() => setActiveTab('agenda')}
              >
                <Calendar size={17} strokeWidth={1.6} />
                Encontros
              </button>
              <button
                type="button"
                className={`bf-sidebar-btn ${activeTab === 'diario' ? 'bf-sidebar-btn--active' : ''}`}
                onClick={() => setActiveTab('diario')}
              >
                <Feather size={17} strokeWidth={1.6} />
                Diário Corporal
              </button>
            </div>

            <div style={{ marginTop: '0.45rem', paddingTop: '0.75rem', borderTop: '1px solid var(--bf-border)' }}>
              <button
                type="button"
                className="bf-sidebar-btn"
                onClick={() => onBackToSite('inicio')}
              >
                <ArrowLeft size={16} strokeWidth={1.6} />
                Voltar ao site da clínica
              </button>
            </div>
          </aside>

          {/* Conteúdo Principal do Ecossistema */}
          <main className="bf-community-main">
            {/* ==================== TAB: INÍCIO ==================== */}
            {activeTab === 'inicio' && (
              <>
                <div className="bf-welcome-banner">
                  <div>
                    <span className="bf-eyebrow">Comunidade Mulher Inteira • Bio Flow®</span>
                    <h1 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', marginTop: '0.65rem' }}>
                      Você merece ser <span className="bf-serif-italic">Flow</span>.
                    </h1>
                    <p
                      style={{
                        color: 'var(--bf-ink-muted)',
                        marginTop: '0.75rem',
                        maxWidth: '540px',
                      }}
                    >
                      Este é o seu espaço de pausa, aprendizado consciente e conexão entre
                      consultas. Sem pressa, sem ruído — apenas o cuidado construído passo a
                      passo.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
                      <button
                        type="button"
                        className="bf-btn bf-btn--primary bf-btn--sm"
                        onClick={() => setActiveTab('trilhas')}
                      >
                        Continuar minha trilha
                      </button>
                      <button
                        type="button"
                        className="bf-btn bf-btn--outline bf-btn--sm"
                        onClick={() => setActiveTab('diario')}
                      >
                        Registrar no Diário hoje
                      </button>
                    </div>
                  </div>

                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.78)',
                      border: '1px solid var(--bf-border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <ButterflyEmblem size={20} />
                      <strong
                        style={{
                          fontSize: '0.74rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--bf-wood)',
                        }}
                      >
                        Nota da Dra. Marli
                      </strong>
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: '1.15rem',
                        color: 'var(--bf-deep-blue)',
                        lineHeight: 1.4,
                      }}
                    >
                      “Esta semana, antes de exigir mais do seu corpo, pergunte a ele do que ele
                      precisa para se sentir seguro.”
                    </p>
                  </div>
                </div>

                <div className="bf-stat-grid">
                  <div className="bf-stat-card">
                    <span>Encontros concluídos</span>
                    <strong>
                      {completedLessons.length}/{totalLessons}
                    </strong>
                    <div className="bf-progress-bar" style={{ marginTop: '0.5rem' }}>
                      <div
                        className="bf-progress-fill"
                        style={{
                          width: `${Math.round((completedLessons.length / totalLessons) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="bf-stat-card">
                    <span>Presenças confirmadas</span>
                    <strong>{rsvps.length}</strong>
                    <p style={{ fontSize: '0.78rem', color: 'var(--bf-ink-muted)' }}>
                      Rodas online e vivências
                    </p>
                  </div>
                  <div className="bf-stat-card">
                    <span>Registros “O Corpo Fala”</span>
                    <strong>{journal.length}</strong>
                    <p style={{ fontSize: '0.78rem', color: 'var(--bf-ink-muted)' }}>
                      Histórico salvo neste aparelho
                    </p>
                  </div>
                </div>

                <div className="bf-eco-card">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div>
                      <span className="bf-access-badge bf-access-badge--aberto">
                        Próximo Encontro ao Vivo
                      </span>
                      <h2 style={{ fontSize: '1.7rem', marginTop: '0.5rem' }}>
                        {COMMUNITY_EVENTS[0].title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className={`bf-btn bf-btn--sm ${
                        rsvps.includes(COMMUNITY_EVENTS[0].id)
                          ? 'bf-btn--serenity'
                          : 'bf-btn--primary'
                      }`}
                      onClick={() => toggleRsvp(COMMUNITY_EVENTS[0].id)}
                    >
                      {rsvps.includes(COMMUNITY_EVENTS[0].id) ? (
                        <>
                          <Check size={15} /> Presença confirmada
                        </>
                      ) : (
                        'Confirmar presença'
                      )}
                    </button>
                  </div>
                  <p style={{ color: 'var(--bf-ink-muted)', fontSize: '0.92rem' }}>
                    {COMMUNITY_EVENTS[0].dateLabel} • {COMMUNITY_EVENTS[0].timeLabel} —{' '}
                    {COMMUNITY_EVENTS[0].description}
                  </p>
                </div>
              </>
            )}

            {/* ==================== TAB: TRILHAS ==================== */}
            {activeTab === 'trilhas' && (
              <>
                <div className="bf-eco-card">
                  <span className="bf-eyebrow">Educação Consciente</span>
                  <h2 style={{ fontSize: '2.1rem', marginTop: '0.45rem' }}>
                    Trilhas de Consciência
                  </h2>
                  <p style={{ color: 'var(--bf-ink-muted)', marginTop: '0.45rem' }}>
                    Conteúdos curtos, humanos e aplicáveis para compreender a inteligência do seu
                    corpo.
                  </p>
                </div>

                {/* Leitor do encontro selecionado */}
                {selectedLessonBundle && (
                  <div
                    className="bf-eco-card"
                    style={{ borderColor: 'var(--bf-border-gold)', background: 'var(--bf-surface-warm)' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <span className={`bf-access-badge bf-access-badge--${selectedLessonBundle.track.access}`}>
                        {selectedLessonBundle.track.pillar} • {selectedLessonBundle.lesson.format} (
                        {selectedLessonBundle.lesson.duration})
                      </span>
                      <button
                        type="button"
                        className={`bf-btn bf-btn--sm ${
                          completedLessons.includes(selectedLessonBundle.lesson.id)
                            ? 'bf-btn--serenity'
                            : 'bf-btn--outline'
                        }`}
                        onClick={() => toggleLessonComplete(selectedLessonBundle.lesson.id)}
                      >
                        <CheckCircle2 size={15} />
                        {completedLessons.includes(selectedLessonBundle.lesson.id)
                          ? 'Concluída'
                          : 'Marcar como concluída'}
                      </button>
                    </div>

                    <h3 style={{ fontSize: '1.8rem', marginBottom: '0.65rem' }}>
                      {selectedLessonBundle.lesson.title}
                    </h3>
                    <p style={{ color: 'var(--bf-ink-muted)', marginBottom: '1.2rem' }}>
                      {selectedLessonBundle.lesson.summary}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '1rem',
                      }}
                    >
                      <div
                        style={{
                          background: '#ffffff',
                          border: '1px solid var(--bf-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '1rem 1.15rem',
                        }}
                      >
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '0.72rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--bf-serenity)',
                            marginBottom: '0.35rem',
                          }}
                        >
                          Chave Bio Flow
                        </strong>
                        <p style={{ fontSize: '0.9rem', color: 'var(--bf-deep-blue)' }}>
                          “{selectedLessonBundle.lesson.keyInsight}”
                        </p>
                      </div>
                      <div
                        style={{
                          background: 'var(--bf-gold-tint)',
                          border: '1px solid var(--bf-border-gold)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '1rem 1.15rem',
                        }}
                      >
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '0.72rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--bf-wood)',
                            marginBottom: '0.35rem',
                          }}
                        >
                          Convite à Escuta
                        </strong>
                        <p style={{ fontSize: '0.9rem', color: 'var(--bf-ink)' }}>
                          {selectedLessonBundle.lesson.reflectionPrompt}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Lista das 3 Trilhas */}
                {INITIAL_TRACKS.map((track) => {
                  const unlocked = canAccess(track.access);
                  const doneInTrack = track.lessons.filter((l) =>
                    completedLessons.includes(l.id),
                  ).length;

                  return (
                    <div key={track.id} className="bf-eco-card">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          marginBottom: '0.6rem',
                        }}
                      >
                        <span className={`bf-access-badge bf-access-badge--${track.access}`}>
                          {!unlocked && <Lock size={12} />}
                          {track.access === 'aberto'
                            ? 'Acesso aberto'
                            : track.access === 'membro'
                              ? 'Membro Flow'
                              : 'Exclusivo Pacientes Bio Flow'}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--bf-ink-muted)' }}>
                          {track.estimatedTime} • {doneInTrack}/{track.lessons.length} concluídos
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>{track.title}</h3>
                      <p
                        style={{
                          fontSize: '0.9rem',
                          color: 'var(--bf-ink-muted)',
                          marginBottom: '1.15rem',
                        }}
                      >
                        {track.description}
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        {track.lessons.map((lesson) => {
                          const isDone = completedLessons.includes(lesson.id);
                          const isSelected = selectedLessonId === lesson.id;
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              disabled={!unlocked}
                              className={`bf-lesson-row ${isSelected ? 'bf-lesson-row--active' : ''} ${
                                !unlocked ? 'bf-lesson-row--locked' : ''
                              }`}
                              onClick={() => setSelectedLessonId(lesson.id)}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {unlocked ? (
                                  <CheckCircle2
                                    size={18}
                                    color={isDone ? 'var(--bf-serenity)' : 'var(--bf-border-gold)'}
                                  />
                                ) : (
                                  <Lock size={16} color="var(--bf-wood)" />
                                )}
                                <div>
                                  <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--bf-deep-blue)' }}>
                                    {lesson.title}
                                  </strong>
                                  <span style={{ fontSize: '0.78rem', color: 'var(--bf-ink-muted)' }}>
                                    {lesson.format} • {lesson.duration}
                                  </span>
                                </div>
                              </div>

                              <span style={{ fontSize: '0.76rem', color: 'var(--bf-serenity)', fontWeight: 500 }}>
                                {!unlocked ? 'Bloqueado neste perfil' : isSelected ? 'Em leitura' : 'Abrir'}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {!unlocked && (
                        <div
                          style={{
                            marginTop: '1rem',
                            padding: '0.9rem 1.1rem',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--bf-ivory)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.75rem',
                          }}
                        >
                          <span style={{ fontSize: '0.84rem', color: 'var(--bf-ink-muted)' }}>
                            Para testar esta trilha agora, alterne para o perfil{' '}
                            <strong>
                              {track.access === 'paciente' ? 'Paciente Bio Flow' : 'Membro Flow'}
                            </strong>
                            .
                          </span>
                          <button
                            type="button"
                            className="bf-btn bf-btn--gold-soft bf-btn--sm"
                            onClick={() =>
                              setTier(track.access === 'paciente' ? 'paciente' : 'membro')
                            }
                          >
                            Testar como {track.access === 'paciente' ? 'Paciente' : 'Membro Flow'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {/* ==================== TAB: CÍRCULOS DE ESCUTA ==================== */}
            {activeTab === 'circulos' && (
              <>
                <div className="bf-eco-card">
                  <span className="bf-eyebrow">Trocas Moderadas & Seguras</span>
                  <h2 style={{ fontSize: '2.1rem', marginTop: '0.45rem' }}>Círculos de Escuta</h2>
                  <p style={{ color: 'var(--bf-ink-muted)', marginTop: '0.45rem', marginBottom: '1.15rem' }}>
                    Um espaço respeitoso para compartilhar vivências, celebrar avanços e enviar
                    perguntas à Dra. Marli.
                  </p>

                  <div className="bf-circle-filters">
                    {['Todos', 'Acolhimento', 'Pergunte à Dra. Marli', 'Jornada & Hábitos', 'Relatos de Cura'].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={`bf-chip ${circleFilter === cat ? 'bf-chip--active' : ''}`}
                          onClick={() => setCircleFilter(cat)}
                        >
                          {cat}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                {/* Nova partilha */}
                {tier === 'visitante' ? (
                  <div className="bf-eco-card" style={{ background: 'var(--bf-gold-tint)', borderColor: 'var(--bf-border-gold)' }}>
                    <p style={{ fontSize: '0.92rem', color: 'var(--bf-ink)' }}>
                      No perfil <strong>Visitante</strong>, você pode ler as conversas abertas. Para
                      publicar uma partilha ou perguntar à Dra. Marli, mude para{' '}
                      <strong>Membro Flow</strong> ou <strong>Paciente Bio Flow</strong>.
                    </p>
                    <button
                      type="button"
                      className="bf-btn bf-btn--primary bf-btn--sm"
                      style={{ marginTop: '0.85rem' }}
                      onClick={() => setTier('membro')}
                    >
                      Experimentar como Membro Flow
                    </button>
                  </div>
                ) : (
                  <form className="bf-eco-card bf-form-grid" onSubmit={handlePublishPost}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <h3 style={{ fontSize: '1.45rem' }}>Compartilhar no Círculo</h3>
                      <select
                        className="bf-select"
                        style={{ width: 'auto', padding: '0.5rem 0.9rem' }}
                        value={newPostCircle}
                        onChange={(e) => setNewPostCircle(e.target.value as CirclePost['circle'])}
                      >
                        <option value="Acolhimento">Acolhimento</option>
                        <option value="Pergunte à Dra. Marli">Pergunte à Dra. Marli</option>
                        <option value="Jornada & Hábitos">Jornada & Hábitos</option>
                        <option value="Relatos de Cura">Relatos de Cura</option>
                      </select>
                    </div>
                    <input
                      className="bf-input"
                      placeholder="Título breve da sua partilha ou dúvida..."
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      required
                    />
                    <textarea
                      className="bf-textarea"
                      style={{ minHeight: '80px' }}
                      placeholder="Escreva com liberdade — este é um espaço de escuta e cuidado..."
                      value={newPostBody}
                      onChange={(e) => setNewPostBody(e.target.value)}
                      required
                    />
                    <div>
                      <button type="submit" className="bf-btn bf-btn--primary bf-btn--sm">
                        <Send size={14} />
                        Publicar no círculo
                      </button>
                    </div>
                  </form>
                )}

                {/* Feed de partilhas */}
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bf-post-card">
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <div>
                        <strong style={{ color: 'var(--bf-deep-blue)', fontSize: '0.94rem' }}>
                          {post.author}
                        </strong>
                        <span
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--bf-ink-muted)',
                            marginLeft: '0.5rem',
                          }}
                        >
                          {post.authorRole} • {post.timeLabel}
                        </span>
                      </div>
                      <span className="bf-therapy-tag">{post.circle}</span>
                    </div>

                    <h3 style={{ fontSize: '1.5rem' }}>{post.title}</h3>
                    <p style={{ color: 'var(--bf-ink-muted)', fontSize: '0.93rem' }}>{post.body}</p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.35rem' }}>
                      <button
                        type="button"
                        className="bf-chip"
                        style={
                          post.warmedByMe
                            ? {
                                background: 'var(--bf-gold-tint)',
                                borderColor: 'var(--bf-gold)',
                                color: 'var(--bf-wood)',
                              }
                            : undefined
                        }
                        onClick={() => handleToggleWarmth(post.id)}
                      >
                        <Heart
                          size={13}
                          style={{ marginRight: '0.35rem', verticalAlign: '-2px' }}
                          fill={post.warmedByMe ? 'var(--bf-gold)' : 'none'}
                        />
                        Acolher ({post.warmthCount})
                      </button>
                      <span style={{ fontSize: '0.8rem', color: 'var(--bf-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MessageCircle size={14} />
                        {post.replies.length}{' '}
                        {post.replies.length === 1 ? 'resposta' : 'respostas'}
                      </span>
                    </div>

                    {post.replies.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.35rem' }}>
                        {post.replies.map((reply) => (
                          <div
                            key={reply.id}
                            className={`bf-reply-box ${
                              reply.isSpecialist ? 'bf-reply-box--specialist' : ''
                            }`}
                          >
                            <div style={{ marginBottom: '0.25rem' }}>
                              <strong style={{ fontSize: '0.84rem', color: 'var(--bf-deep-blue)' }}>
                                {reply.author}
                              </strong>
                              {reply.isSpecialist && (
                                <span
                                  style={{
                                    marginLeft: '0.45rem',
                                    fontSize: '0.68rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.08em',
                                    color: 'var(--bf-serenity)',
                                    fontWeight: 600,
                                  }}
                                >
                                  Especialista Bio Flow
                                </span>
                              )}
                              <span
                                style={{
                                  marginLeft: '0.5rem',
                                  fontSize: '0.75rem',
                                  color: 'var(--bf-ink-muted)',
                                }}
                              >
                                {reply.timeLabel}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.88rem', color: 'var(--bf-ink)' }}>{reply.body}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {tier !== 'visitante' && (
                      <div style={{ display: 'flex', gap: '0.55rem', marginTop: '0.35rem' }}>
                        <input
                          className="bf-input"
                          style={{ padding: '0.6rem 0.9rem', fontSize: '0.86rem' }}
                          placeholder="Responder com acolhimento..."
                          value={replyDrafts[post.id] || ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddReply(post.id);
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="bf-btn bf-btn--outline bf-btn--sm"
                          onClick={() => handleAddReply(post.id)}
                        >
                          Enviar
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </>
            )}

            {/* ==================== TAB: ENCONTROS & AGENDA ==================== */}
            {activeTab === 'agenda' && (
              <>
                <div className="bf-eco-card">
                  <span className="bf-eyebrow">Presença Online & São Sebastião</span>
                  <h2 style={{ fontSize: '2.1rem', marginTop: '0.45rem' }}>Encontros & Agenda</h2>
                  <p style={{ color: 'var(--bf-ink-muted)', marginTop: '0.45rem' }}>
                    Rodas ao vivo, aulas integrativas e vivências presenciais na Praia Canto do Mar.
                  </p>
                </div>

                {COMMUNITY_EVENTS.map((evt) => {
                  const unlocked = canAccess(evt.access);
                  const confirmed = rsvps.includes(evt.id);

                  return (
                    <div key={evt.id} className="bf-eco-card">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          marginBottom: '0.7rem',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span className="bf-therapy-tag">{evt.type}</span>
                          <span className={`bf-access-badge bf-access-badge--${evt.access}`}>
                            {!unlocked && <Lock size={12} />}
                            {evt.access === 'aberto'
                              ? 'Aberto'
                              : evt.access === 'membro'
                                ? 'Membros Flow'
                                : 'Pacientes Bio Flow'}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.84rem', color: 'var(--bf-wood)', fontWeight: 500 }}>
                          {evt.dateLabel} • {evt.timeLabel}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.65rem', marginBottom: '0.45rem' }}>{evt.title}</h3>
                      <p style={{ color: 'var(--bf-ink-muted)', fontSize: '0.92rem', marginBottom: '0.85rem' }}>
                        {evt.description}
                      </p>
                      <p style={{ fontSize: '0.82rem', color: 'var(--bf-serenity)', marginBottom: '1.15rem' }}>
                        Condução: <strong>{evt.host}</strong> • Local: {evt.location}
                      </p>

                      {unlocked ? (
                        <button
                          type="button"
                          className={`bf-btn bf-btn--sm ${
                            confirmed ? 'bf-btn--serenity' : 'bf-btn--primary'
                          }`}
                          onClick={() => toggleRsvp(evt.id)}
                        >
                          {confirmed ? (
                            <>
                              <Check size={15} /> Presença confirmada
                            </>
                          ) : (
                            'Confirmar presença'
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="bf-btn bf-btn--gold-soft bf-btn--sm"
                          onClick={() =>
                            setTier(evt.access === 'paciente' ? 'paciente' : 'membro')
                          }
                        >
                          Alterar perfil para experimentar inscrição
                        </button>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {/* ==================== TAB: DIÁRIO "O CORPO FALA" ==================== */}
            {activeTab === 'diario' && (
              <>
                <div className="bf-eco-card">
                  <span className="bf-eyebrow">Ferramenta Autoral Bio Flow</span>
                  <h2 style={{ fontSize: '2.1rem', marginTop: '0.45rem' }}>
                    Diário “O Corpo Fala”
                  </h2>
                  <p style={{ color: 'var(--bf-ink-muted)', marginTop: '0.45rem' }}>
                    Um registro gentil de 30 segundos para reconhecer padrões de energia, sono e
                    emoções — transformando percepções diárias em clareza para suas consultas com a
                    Dra. Marli.
                  </p>
                </div>

                <form className="bf-eco-card bf-form-grid" onSubmit={handleSaveJournal}>
                  <h3 style={{ fontSize: '1.55rem' }}>Como seu corpo conversa com você hoje?</h3>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                      gap: '1.25rem',
                    }}
                  >
                    <div>
                      <label style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bf-wood)' }}>
                        Vitalidade / Energia ({energy}/5)
                      </label>
                      <div className="bf-scale-row">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`bf-scale-dot ${energy === n ? 'bf-scale-dot--active' : ''}`}
                            onClick={() => setEnergy(n)}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bf-wood)' }}>
                        Qualidade do Sono ({sleep}/5)
                      </label>
                      <div className="bf-scale-row">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`bf-scale-dot ${sleep === n ? 'bf-scale-dot--active' : ''}`}
                            onClick={() => setSleep(n)}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bf-wood)' }}>
                        Calma & Leveza ({calm}/5)
                      </label>
                      <div className="bf-scale-row">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`bf-scale-dot ${calm === n ? 'bf-scale-dot--active' : ''}`}
                            onClick={() => setCalm(n)}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bf-field">
                    <label htmlFor="bf-signal">Sinal mais perceptível hoje</label>
                    <input
                      id="bf-signal"
                      className="bf-input"
                      value={signal}
                      onChange={(e) => setSignal(e.target.value)}
                      placeholder="Ex.: Corpo leve, tensão nos ombros, sono profundo, cansaço às 16h..."
                    />
                  </div>

                  <div className="bf-field">
                    <label htmlFor="bf-journal-note">Observação pessoal (privado neste aparelho)</label>
                    <textarea
                      id="bf-journal-note"
                      className="bf-textarea"
                      style={{ minHeight: '82px' }}
                      value={journalNote}
                      onChange={(e) => setJournalNote(e.target.value)}
                      placeholder="O que ajudou seu corpo hoje ou o que você percebeu após sua rotina/terapia?"
                    />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                    <button type="submit" className="bf-btn bf-btn--primary bf-btn--sm">
                      Salvar registro de hoje
                    </button>
                    <button
                      type="button"
                      className="bf-btn bf-btn--outline bf-btn--sm"
                      onClick={() => onBackToSite('fale-conosco')}
                    >
                      Falar com a clínica sobre minha jornada
                    </button>
                  </div>
                </form>

                {/* Histórico */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {journal.map((entry) => (
                    <div key={entry.id} className="bf-eco-card">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.45rem',
                        }}
                      >
                        <strong style={{ color: 'var(--bf-deep-blue)' }}>{entry.signal}</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--bf-wood)' }}>
                          {entry.dateLabel}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--bf-ink-muted)', marginBottom: '0.75rem' }}>
                        {entry.note}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                        <span className="bf-pill-tag">Energia: {entry.energy}/5</span>
                        <span className="bf-pill-tag">Sono: {entry.sleep}/5</span>
                        <span className="bf-pill-tag">Calma: {entry.calm}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
