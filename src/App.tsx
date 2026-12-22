import { useMemo, useState } from 'react'
import { Activity, AudioWaveform, BarChart3, BookOpen, ChevronRight, CircleHelp, Clock3, Dumbbell, Flame, Footprints, Plus, Shield, Target, TrendingUp, Trophy, UserRound, X } from 'lucide-react'

type Session = { id: number; sport: string; title: string; date: string; duration: number; effort: number }
const initialSessions: Session[] = [
  { id: 1, sport: 'Calisthenics', title: 'Push — force', date: 'Aujourd’hui', duration: 52, effort: 7 },
  { id: 2, sport: 'Course', title: 'Footing endurance', date: 'Hier', duration: 38, effort: 5 },
  { id: 3, sport: 'Mobilité', title: 'Hanches & épaules', date: '20 déc.', duration: 18, effort: 3 },
]
const nav = [{ label: 'Accueil', icon: Activity }, { label: 'Journal', icon: Clock3 }, { label: 'Progression', icon: TrendingUp }, { label: 'Exercices', icon: Dumbbell }, { label: 'Coach IA', icon: AudioWaveform }]
const dna = [{ name: 'Force', value: 72 }, { name: 'Endurance', value: 58 }, { name: 'Vitesse', value: 64 }, { name: 'Mobilité', value: 46 }, { name: 'Régularité', value: 81 }]
function App() {
  const [active, setActive] = useState('Accueil')
  const [sessions, setSessions] = useState(initialSessions)
  const [showAdd, setShowAdd] = useState(false)
  const [sport, setSport] = useState('Calisthenics')
  const [title, setTitle] = useState('')
  const [duration, setDuration] = useState('45')
  const [effort, setEffort] = useState('6')
  const [saved, setSaved] = useState(false)
  const total = useMemo(() => sessions.reduce((n, s) => n + s.duration, 0), [sessions])
  const addSession = () => {
    if (!title.trim()) return
    setSessions([{ id: Date.now(), sport, title: title.trim(), date: 'Aujourd’hui', duration: Math.max(1, Number(duration) || 1), effort: Number(effort) }, ...sessions])
    setTitle(''); setShowAdd(false); setSaved(true); window.setTimeout(() => setSaved(false), 2600)
  }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">C<span>EC</span></div><div><b>CALLISTHENIK</b><small>ELITE COMMAND</small></div></div>
      <div className="side-label">ESPACE ATHLÈTE</div>
      <nav>{nav.map(item => <button key={item.label} className={active === item.label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(item.label)}><item.icon size={18}/>{item.label}{item.label === 'Coach IA' && <span className="new-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="status"><span/> SYSTÈME OPÉRATIONNEL</div><div className="profile-mini"><div className="avatar">A</div><div><b>ATHLÈTE</b><small>Profil à compléter</small></div><ChevronRight size={16}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="mobile-brand">CEC <span>/ COMMAND CENTER</span></div><div className="top-right"><span className="live"><i/> MODE DÉMO</span><button className="icon-btn" aria-label="Aide"><CircleHelp size={18}/></button><div className="avatar small">A</div></div></header>
      <div className="content">
        <div className="eyebrow"><span/> CENTRE DE PILOTAGE / {active.toUpperCase()}</div>
        <div className="heading-row"><div><h1>{active === 'Accueil' ? 'TON TERRAIN.' : active.toUpperCase() + '.'}<br/><em>TES RÈGLES.</em></h1><p className="subtitle">Construis tes performances. Une séance après l’autre.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Ajouter une séance</button></div>
        {saved && <div className="toast">✓ Séance ajoutée à ton journal</div>}
        {active === 'Accueil' && <>
          <div className="stats-grid"><Stat icon={<Activity/>} label="TEMPS D'ACTIVITÉ" value={formatTime(total)} detail="sur les séances enregistrées"/><Stat icon={<Flame/>} label="SÉANCES" value={String(sessions.length).padStart(2,'0')} detail="dans ton journal"/><Stat icon={<Target/>} label="OBJECTIF HEBDO" value="03 / 04" detail="séances réalisées"/><Stat icon={<Trophy/>} label="SÉRIE ACTIVE" value="—" detail="à construire dès maintenant" /></div>
          <div className="dashboard-grid"><section className="panel journal-panel"><div className="panel-head"><div><div className="eyebrow">DERNIÈRES ACTIVITÉS</div><h2>Journal sportif</h2></div><button className="text-btn" onClick={() => setActive('Journal')}>Tout voir <ChevronRight size={15}/></button></div><div className="session-list">{sessions.slice(0,4).map(s => <div className="session" key={s.id}><div className="sport-icon">{s.sport === 'Course' ? <Footprints/> : <Dumbbell/>}</div><div className="session-info"><b>{s.title}</b><small>{s.sport} · {s.date}</small></div><div className="session-meta"><b>{s.duration} min</b><small>Effort {s.effort}/10</small></div></div>)}</div></section>
          <section className="panel dna-panel"><div className="panel-head"><div><div className="eyebrow">TON PROFIL ÉVOLUTIF</div><h2>Athlete DNA</h2></div><span className="tag">APERÇU</span></div><p className="muted">Dimensions indicatives — à mesurer avec tes propres tests.</p>{dna.map(d => <div className="dna-row" key={d.name}><div><span>{d.name}</span><b>{d.value}</b></div><div className="bar"><i style={{width: d.value + '%'}}/></div></div>)}<div className="notice">Données de démonstration : aucun score réel n’a encore été calculé.</div></section></div>
          <section className="coach-banner"><div className="coach-symbol"><AudioWaveform size={26}/></div><div><div className="eyebrow">CEC INTELLIGENCE</div><h2>Ton prochain progrès commence ici.</h2><p>Enregistre tes séances pour donner à ton coach une base fiable à analyser.</p></div><button className="outline-btn" onClick={() => setActive('Coach IA')}>Découvrir le coach <ChevronRight size={16}/></button></section>
        </>}
        {active === 'Journal' && <section className="panel page-panel"><div className="panel-head"><div><div className="eyebrow">HISTORIQUE PERSONNEL</div><h2>Toutes tes séances</h2></div><button className="primary-btn compact" onClick={() => setShowAdd(true)}><Plus size={16}/> Ajouter</button></div>{sessions.map(s => <div className="session" key={s.id}><div className="sport-icon"><Dumbbell/></div><div className="session-info"><b>{s.title}</b><small>{s.sport} · {s.date}</small></div><div className="session-meta"><b>{s.duration} min</b><small>Effort {s.effort}/10</small></div></div>)}</section>}
        {active === 'Progression' && <section className="panel page-panel"><div className="eyebrow">VUE D'ENSEMBLE</div><h2>Ta progression se construit dans le temps.</h2><p className="muted">Tes indicateurs apparaîtront à mesure que tu enregistres des séances et des tests comparables.</p><div className="empty-state"><BarChart3 size={34}/><b>Pas encore assez de données</b><span>Enregistre plusieurs séances pour commencer à suivre tes tendances.</span></div></section>}
        {active === 'Exercices' && <section className="panel page-panel"><div className="eyebrow">BIBLIOTHÈQUE DE MOUVEMENTS</div><h2>Apprends. Maîtrise. Progresse.</h2><div className="exercise-grid">{[['Pompes','Pectoraux · Triceps · Épaules'],['Tractions','Dos · Biceps · Avant-bras'],['Squats','Quadriceps · Fessiers'],['Gainage','Sangle abdominale · Stabilité']].map(([n,d])=><div className="exercise-card" key={n}><div className="exercise-symbol"><Dumbbell/></div><b>{n}</b><small>{d}</small><span className="muted">Fiche détaillée bientôt disponible</span></div>)}</div></section>}
        {active === 'Coach IA' && <section className="panel page-panel"><div className="coach-symbol"><AudioWaveform/></div><div className="eyebrow">CEC INTELLIGENCE</div><h2>Ton coach apprend à te connaître.</h2><p className="muted">Le coach analysera tes séances, tes objectifs et ta récupération. Il expliquera ses recommandations et te demandera de valider les changements importants.</p><div className="notice">Le coach n’est pas encore connecté à une IA. Cette première version prépare la structure de l’application.</div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={16}/> Enregistrer une séance</button></section>}
      </div>
    </main>
    {showAdd && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowAdd(false) }}><div className="modal"><div className="modal-head"><div><div className="eyebrow">JOURNAL SPORTIF</div><h2>Nouvelle séance</h2></div><button className="icon-btn" onClick={() => setShowAdd(false)}><X/></button></div><label>Discipline<select value={sport} onChange={e => setSport(e.target.value)}>{['Calisthenics','Musculation','Course','Trail','Cyclisme','Natation','HIIT / WOD','Mobilité','Autre'].map(x=><option key={x}>{x}</option>)}</select></label><label>Nom de la séance<input value={title} onChange={e => setTitle(e.target.value)} placeholder="Ex. : séance full body"/></label><div className="form-row"><label>Durée (minutes)<input type="number" min="1" value={duration} onChange={e => setDuration(e.target.value)}/></label><label>Effort ressenti<select value={effort} onChange={e => setEffort(e.target.value)}>{[1,2,3,4,5,6,7,8,9,10].map(x=><option value={x} key={x}>{x}/10</option>)}</select></label></div><button className="primary-btn full" onClick={addSession} disabled={!title.trim()}>Enregistrer la séance <ChevronRight size={16}/></button><p className="form-note">Prototype local : les données ne sont pas encore synchronisées avec un compte.</p></div></div>}
  </div>
}
function Stat({icon,label,value,detail}:{icon:React.ReactNode;label:string;value:string;detail:string}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>{detail}</small></div> }
function formatTime(n:number) { return n >= 60 ? Math.floor(n/60)+'h '+String(n%60).padStart(2,'0')+'m' : n+' min' }
export default App