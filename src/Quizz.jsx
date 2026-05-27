import { useState, useEffect } from 'react'

const SUPABASE_URL = 'https://qglyfohuebgbuztjqaok.supabase.co'
const SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFnbHlmb2h1ZWJnYnV6dGpxYW9rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNTgxODQsImV4cCI6MjA5MTgzNDE4NH0.HKqxiTKQDV8zvfpTmE8RlDq_GsbwHATzfn1gyDkJLxQ'

const ALL_QUESTIONS = [
  {
    type: 'vf',
    q: "La routine d'engagement doit se faire tous les jours, week-end inclus.",
    opts: ['Vrai', 'Faux'], c: 1,
    e: "La routine se fait tous les jours en semaine, mais le week-end c'est repos. L'idée c'est d'ancrer une habitude quotidienne sur tes jours de travail, pas de te cramer 7 jours sur 7.",
  },
  {
    type: 'vf',
    q: "15 minutes de routine d'engagement par jour valent mieux que 2 heures une fois par semaine.",
    opts: ['Vrai', 'Faux'], c: 0,
    e: "La régularité prime sur le volume. 15 minutes tous les jours ancrent l'habitude, te gardent dans le radar de ta cible et envoient des signaux constants à l'algorithme.",
  },
  {
    type: 'qcm',
    q: "L'algorithme LinkedIn construit ton autorité thématique à partir de tes 1000 dernières interactions. Ces interactions incluent :",
    opts: [
      { text: "Uniquement tes posts et l'engagement qu'ils génèrent — seul ton contenu publié est pris en compte par l'IA", correct: false },
      { text: "Ta routine d'engagement aussi — tout ce que tu fais sur la plateforme compte, pas seulement ce que tu publies", correct: true },
      { text: "Seulement les interactions sur ton propre contenu — commentaires et likes reçus sur tes posts uniquement", correct: false },
      { text: "Uniquement les connexions que tu acceptes — LinkedIn se base sur ton réseau pour définir ton autorité thématique", correct: false },
    ],
    e: "LinkedIn lit tout ce que tu fais — y compris ta routine d'engagement. C'est pour ça qu'interagir régulièrement sous les mêmes thématiques renforce ton autorité, même sans publier.",
  },
  {
    type: 'vf',
    q: "La routine d'engagement peut générer des leads même si tu n'as pas encore publié de contenu.",
    opts: ['Vrai', 'Faux'], c: 0,
    e: "C'est exactement ce qui s'est passé avec Noely. Avant même de commencer à poster, elle a mis les bons commentaires au bon endroit et a reçu des messages dès les premiers jours de routine.",
  },
  {
    type: 'qcm',
    q: "Si tu publies un post le lundi et que tu fais ta routine d'engagement uniquement le jeudi, que se passe-t-il entre les deux ?",
    opts: [
      { text: "Rien de grave — LinkedIn continue de distribuer ton contenu naturellement pendant toute la semaine sans interaction de ta part", correct: false },
      { text: "Tu es absent pendant 3 jours — ta cible scrolle sans te voir, ni par ton contenu ni par tes interactions", correct: true },
      { text: "L'algorithme met ton compte en pause automatiquement jusqu'à ta prochaine interaction", correct: false },
      { text: "Ton post du lundi continue de gagner en portée grâce à l'élan de la publication initiale", correct: false },
    ],
    e: "Ta cible scrolle tous les jours. Si tu n'es présent ni par ton contenu ni par ta routine d'engagement, elle n'a aucun moyen de te voir pendant 3 jours. C'est autant de visibilité perdue.",
  },
  {
    type: 'vf',
    q: "Commenter sous le post d'un concurrent peut te permettre de capter une partie de sa notoriété si ton commentaire est plus pertinent que son post.",
    opts: ['Vrai', 'Faux'], c: 0,
    e: "Si tu apportes un point de vue plus fort ou contraire, les lecteurs qui partagent ta vision vont cliquer sur ton profil plutôt que sur celui qui a fait le post. C'est mécanique.",
  },
  {
    type: 'qcm',
    q: "Pourquoi bloquer un créneau fixe chaque jour pour sa routine d'engagement ?",
    opts: [
      { text: "Parce que l'algorithme LinkedIn favorise les comptes qui interagissent à heure régulière — ça booste la portée de tes posts", correct: false },
      { text: "Pour ancrer l'habitude — un créneau fixe transforme la routine en automatisme et garantit la régularité sur le long terme", correct: true },
      { text: "Pour éviter la pénalité de fréquence — LinkedIn limite les interactions si elles ne sont pas distribuées régulièrement dans la journée", correct: false },
      { text: "Pour maximiser la portée de tes posts du jour — interagir juste avant de publier améliore la distribution initiale", correct: false },
    ],
    e: "Un créneau fixe, c'est ce qui transforme la routine en automatisme. Thomas le fait chaque matin avec son café — 15-20 minutes et la journée peut commencer.",
  },
  {
    type: 'qcm',
    q: "Quelles sont les 4 thématiques de listes à construire en priorité dans sa routine d'engagement ?",
    opts: [
      { text: "Concurrents, médias, influenceurs et clients actifs — pour couvrir toutes les sources de visibilité disponibles sur LinkedIn", correct: false },
      { text: "Concurrents, prestataires à audience similaire, top of mind et prospects — chaque liste a un objectif précis et complémentaire", correct: true },
      { text: "Clients actuels, partenaires, médias et top of mind — pour construire une présence forte autour de son réseau existant", correct: false },
      { text: "Prospects, clients actuels, concurrents directs et partenaires — pour mixer acquisition et fidélisation dans la même routine", correct: false },
    ],
    e: "Concurrents pour capter leur notoriété, prestataires à audience similaire pour toucher ta cible indirectement, top of mind pour la visibilité, et prospects pour chauffer les contacts avant de les démarcher.",
  },
  {
    type: 'vf',
    q: "La liste 'top of mind' sert principalement à générer des leads directs.",
    opts: ['Vrai', 'Faux'], c: 1,
    e: "La liste top of mind sert d'abord à gagner en visibilité auprès d'une grande audience. Ce sont des créateurs avec beaucoup d'abonnés — tu vas là pour être vu, pas forcément pour closer.",
  },
  {
    type: 'qcm',
    q: "Quel niveau d'engagement minimum est recommandé pour qu'un profil vaille la peine d'être dans une liste de visibilité ?",
    opts: [
      { text: "Entre 0 et 15 likes par post — même avec peu d'engagement, la régularité de publication suffit pour justifier sa présence dans la liste", correct: false },
      { text: "Entre 15 et 30 likes par post minimum — en dessous, la portée est trop faible pour que ton commentaire soit vraiment vu", correct: true },
      { text: "Plus de 100 likes par post obligatoirement — seuls les très gros comptes garantissent une visibilité réelle sur tes commentaires", correct: false },
      { text: "Le nombre de likes ne compte pas — seules la thématique et la fréquence de publication sont des critères pertinents", correct: false },
    ],
    e: "En dessous de 15-30 likes par post, la portée est trop faible pour que ton commentaire soit vraiment vu. Sauf si le profil est ultra qualifié et que son audience colle parfaitement à ta cible.",
  },
  {
    type: 'vf',
    q: "Chaque liste sur LinkHub.gg (MyFeedIn) peut contenir autant de profils que tu veux.",
    opts: ['Vrai', 'Faux'], c: 1,
    e: "Chaque liste est limitée à environ 27 profils. C'est pour ça qu'il vaut mieux créer plusieurs listes par thématique plutôt qu'une seule grande liste fourre-tout.",
  },
  {
    type: 'qcm',
    q: "Quel est le principal avantage de LinkHub.gg (MyFeedIn) pour ta routine d'engagement ?",
    opts: [
      { text: "Il publie tes posts automatiquement au meilleur moment — il analyse ton audience pour optimiser l'heure de diffusion idéale", correct: false },
      { text: "Il organise tes listes et filtre automatiquement les posts de plus de 24h — pour une routine rapide sans scroll inutile", correct: true },
      { text: "Il analyse tes statistiques LinkedIn en temps réel — tu peux suivre l'impact exact de chaque commentaire sur ta portée globale", correct: false },
      { text: "Il génère automatiquement des demandes de connexion ciblées selon les critères de ta cible idéale", correct: false },
    ],
    e: "LinkHub.gg (MyFeedIn) te fait un zoom sur les posts récents et t'évite le scroll infini. Dès qu'un post dépasse 24h, il te dit de passer à la liste suivante — ce qui rend la routine rapide et efficace.",
  },
  {
    type: 'vf',
    q: "Commenter un post publié il y a plus de 24 heures peut encore t'apporter de la visibilité si le sujet est pertinent pour ta cible.",
    opts: ['Vrai', 'Faux'], c: 1,
    e: "Un post de plus de 24h n'a plus de portée algorithmique. Ton commentaire ne sera vu par presque personne — la pertinence du sujet ne change rien à ça. Passe au suivant.",
  },
  {
    type: 'qcm',
    q: "Parmi ces commentaires, lequel apporte vraiment quelque chose ?",
    opts: [
      { text: "Super post, totalement d'accord avec toi sur tous ces points — continue comme ça, c'est vraiment utile !", correct: false },
      { text: "Merci pour le partage, c'est vraiment très inspirant et ça tombe parfaitement bien pour ma situation actuelle.", correct: false },
      { text: "Je nuancerai sur ce point : j'ai vécu l'inverse chez mes clients. Voici ce que j'observe concrètement dans ma pratique...", correct: true },
      { text: "Intéressant, je n'avais pas envisagé les choses sous cet angle-là. Ça donne vraiment matière à réflexion.", correct: false },
    ],
    e: "Un commentaire qui apporte un point de vue, une expérience concrète ou un contre-argument pousse les gens à cliquer sur ton profil. Les 3 autres ne t'apportent ni visibilité ni crédibilité.",
  },
  {
    type: 'qcm',
    q: "Pourquoi est-il recommandé de faire ses premiers commentaires manuellement avant de laisser l'IA de LinkHub.gg (MyFeedIn) prendre le relais ?",
    opts: [
      { text: "Parce que LinkedIn pénalise les commentaires générés par IA dès le départ — commencer manuellement évite une restriction de compte", correct: false },
      { text: "Parce que l'IA s'entraîne sur tes propres commentaires pour reproduire ton ton de voix — sans base solide, elle génère du générique", correct: true },
      { text: "Parce que l'IA de LinkHub.gg (MyFeedIn) ne fonctionne pas correctement au lancement — elle a besoin d'une période de calibration technique", correct: false },
      { text: "Pour respecter les CGU de LinkedIn qui imposent une période manuelle avant toute automatisation des interactions", correct: false },
    ],
    e: "L'IA de LinkHub.gg (MyFeedIn) s'entraîne sur tes commentaires existants. Si tu commences par des commentaires manuels avec ta vraie patte, l'IA va s'en approcher beaucoup mieux ensuite.",
  },
]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function prepareQuestions(questions) {
  return shuffle(questions).map(q => {
    if (q.type === 'vf') return q
    const shuffled = shuffle(q.opts)
    const correctIndex = shuffled.findIndex(o => o.correct)
    return {
      ...q,
      opts: shuffled.map(o => o.text),
      c: correctIndex,
    }
  })
}

function getScoreMsg(score, total) {
  const p = score / total
  if (p >= 0.85) return "Carton plein ! Tu as parfaitement assimilé les mécaniques de la routine d'engagement — t'as plus qu'à la mettre en place."
  if (p >= 0.60) return "Bien joué ! Les bases sont là, mais quelques points méritent d'être revus avant de te lancer."
  return "Les fondations de la routine sont à consolider — c'est exactement ce qu'on va travailler ensemble."
}

async function sendToSupabase(name, email, score, questions, results) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/quiz_results`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        client_name: name,
        client_email: email || null,
        score,
        total_questions: questions.length,
        answers: results.map((r, i) => ({
          question: questions[i].q,
          reponse_choisie: questions[i].opts[r.selected],
          bonne_reponse: questions[i].opts[questions[i].c],
          correct: r.correct,
        })),
      }),
    })
  } catch (e) {
    console.error('Supabase error', e)
  }
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Parkinsans:wght@400;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  #qroot { font-family: 'Parkinsans', sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2.5rem 1rem; color: #121C28; position: relative; overflow: hidden; background: #FAF9F2; }
  #qbg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .blob { position: absolute; border-radius: 50%; background: #018EBB; filter: blur(100px); opacity: 0.25; }
  #grain { position: absolute; inset: 0; pointer-events: none; }
  .qouter { position: relative; z-index: 1; width: 100%; max-width: 640px; border-radius: 24px; border: 10px solid rgba(18,28,40,0.10); background: #FAF9F2; }
  .qcard { background: #FAF9F2; border-radius: 16px; padding: 2.5rem 2rem; width: 100%; }
  .btag { display: inline-block; background: #018EBB; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: .08em; padding: 4px 12px; border-radius: 20px; margin-bottom: 1.25rem; text-transform: uppercase; }
  h1 { font-size: 22px; font-weight: 800; color: #121C28; line-height: 1.25; margin-bottom: .75rem; }
  .sub { font-size: 14px; color: #4a5568; line-height: 1.6; margin-bottom: 2rem; }
  .fg { margin-bottom: 1rem; }
  .fg label { display: block; font-size: 13px; font-weight: 700; color: #121C28; margin-bottom: 6px; }
  .fg input { width: 100%; padding: 12px 16px; border: 1.5px solid rgba(18,28,40,0.15); border-radius: 12px; font-size: 15px; font-family: 'Parkinsans', sans-serif; background: #fff; color: #121C28; outline: none; transition: border-color .2s; }
  .fg input:focus { border-color: #018EBB; }
  .btn-main { width: 100%; background: #121C28; color: #fff; border: none; border-radius: 12px; padding: 14px; font-size: 15px; font-weight: 700; font-family: 'Parkinsans', sans-serif; cursor: pointer; margin-top: 1.5rem; transition: background .2s; }
  .btn-main:hover { background: #1e2f44; }
  .btn-main:disabled { background: #b0b8c1; cursor: not-allowed; }
  .prog-wrap { margin-bottom: 1.75rem; }
  .prog-lbl { display: flex; justify-content: space-between; font-size: 12px; color: #718096; margin-bottom: 8px; }
  .prog-bg { height: 4px; background: rgba(18,28,40,0.08); border-radius: 4px; overflow: hidden; }
  .prog-fill { height: 4px; background: #018EBB; border-radius: 4px; transition: width .4s ease; }
  .qtag { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; margin-bottom: .75rem; letter-spacing: .06em; }
  .qtag.vf { background: rgba(1,142,187,0.12); color: #016a8c; }
  .qtag.qcm { background: rgba(18,28,40,0.07); color: #4a5568; }
  .qtxt { font-size: 17px; font-weight: 700; line-height: 1.45; color: #121C28; margin-bottom: 1.25rem; }
  .opts { display: flex; flex-direction: column; gap: 9px; margin-bottom: 1.25rem; }
  .opt { padding: 13px 16px; border: 1.5px solid rgba(18,28,40,0.12); border-radius: 12px; font-size: 13.5px; font-family: 'Parkinsans', sans-serif; background: #fff; color: #121C28; cursor: pointer; text-align: left; line-height: 1.45; font-weight: 600; transition: all .15s; }
  .opt:hover:not(:disabled) { border-color: #018EBB; background: rgba(1,142,187,0.05); }
  .opt.correct { background: #f0fdf4; border-color: #22c55e; color: #14532d; }
  .opt.wrong { background: #fef2f2; border-color: #ef4444; color: #7f1d1d; }
  .opt.neutral-done { opacity: 0.38; cursor: default; }
  .expl { background: rgba(1,142,187,0.07); border-left: 3px solid #018EBB; border-radius: 0 12px 12px 0; padding: 12px 16px; font-size: 13px; line-height: 1.65; color: #2d4a5e; margin-bottom: 1.25rem; }
  .btn-next { background: #018EBB; color: #fff; border: none; border-radius: 12px; padding: 12px 28px; font-size: 14px; font-weight: 700; font-family: 'Parkinsans', sans-serif; cursor: pointer; transition: background .2s; }
  .btn-next:hover { background: #0179a0; }
  .score-big { font-size: 56px; font-weight: 800; color: #121C28; line-height: 1; }
  .score-lbl { font-size: 14px; color: #718096; margin-top: 6px; }
  .score-msg { font-size: 15px; font-weight: 600; line-height: 1.5; color: #121C28; margin-top: 1rem; padding: 1rem 1.25rem; background: rgba(1,142,187,0.07); border-radius: 12px; }
  .recap-title { font-size: 12px; font-weight: 700; color: #718096; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 1rem; margin-top: 1.75rem; }
  .recap-item { display: flex; align-items: flex-start; gap: 10px; padding: 11px 0; border-bottom: 1px solid rgba(18,28,40,0.07); }
  .ico { flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; margin-top: 1px; }
  .ico.ok { background: #dcfce7; color: #166534; }
  .ico.ko { background: #fee2e2; color: #991b1b; }
`

function Background() {
  return (
    <div id="qbg">
      <div className="blob" style={{ width: '480px', height: '480px', top: '-140px', left: '-150px' }} />
      <div className="blob" style={{ width: '350px', height: '350px', top: '35%', right: '-100px' }} />
      <div className="blob" style={{ width: '300px', height: '300px', bottom: '-80px', left: '25%' }} />
      <svg id="grain" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <filter id="f">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#f)" opacity="0.15" />
      </svg>
    </div>
  )
}

function HomeScreen({ onStart }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  return (
    <>
      <span className="btag">Quiz Module 3</span>
      <h1>Tu sais vraiment comment construire et utiliser ta routine d'engagement ?</h1>
      <p className="sub">15 questions pour valider tes bases avant de te lancer.</p>
      <div className="fg">
        <label>Ton prénom et nom <span style={{ color: '#ef4444' }}>*</span></label>
        <input type="text" placeholder="Ex : Thomas Fournier" value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="fg">
        <label>Ton email <span style={{ color: '#718096', fontWeight: 400 }}>(optionnel)</span></label>
        <input type="email" placeholder="Ex : thomas@kalanis.fr" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <button className="btn-main" disabled={!name.trim()} onClick={() => onStart(name.trim(), email.trim())}>
        Commencer le quiz
      </button>
    </>
  )
}

function QuizScreen({ questions, onFinish }) {
  const [cur, setCur] = useState(0)
  const [sel, setSel] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [results, setResults] = useState([])

  const q = questions[cur]
  const pct = Math.round((cur / questions.length) * 100)

  function handleSelect(i) {
    if (answered) return
    setSel(i)
    setAnswered(true)
    setResults(prev => [...prev, { selected: i, correct: i === q.c }])
  }

  function handleNext() {
    if (cur < questions.length - 1) {
      setCur(c => c + 1)
      setSel(null)
      setAnswered(false)
    } else {
      onFinish(results)
    }
  }

  function optClass(i) {
    if (!answered) return 'opt'
    if (i === q.c) return 'opt correct'
    if (i === sel) return 'opt wrong'
    return 'opt neutral-done'
  }

  return (
    <>
      <div className="prog-wrap">
        <div className="prog-lbl">
          <span>Question {cur + 1} / {questions.length}</span>
          <span>{pct}%</span>
        </div>
        <div className="prog-bg">
          <div className="prog-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <span className={`qtag ${q.type}`}>{q.type === 'vf' ? 'Vrai / Faux' : 'Choix multiple'}</span>
      <p className="qtxt">{q.q}</p>
      <div className="opts">
        {q.opts.map((o, i) => (
          <button key={i} className={optClass(i)} disabled={answered} onClick={() => handleSelect(i)}>{o}</button>
        ))}
      </div>
      {answered && (
        <>
          <div className="expl">{q.e}</div>
          <button className="btn-next" onClick={handleNext}>
            {cur < questions.length - 1 ? 'Question suivante' : 'Voir mes résultats'}
          </button>
        </>
      )}
    </>
  )
}

function ResultScreen({ name, email, questions, results }) {
  const [sent, setSent] = useState(false)
  const score = results.filter(r => r.correct).length

  useEffect(() => {
    sendToSupabase(name, email, score, questions, results).finally(() => setSent(true))
  }, [])

  return (
    <>
      <span className="btag">Résultats</span>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div className="score-big">{score}<span style={{ fontSize: '32px', color: '#718096' }}>/{questions.length}</span></div>
        <div className="score-lbl">bonnes réponses</div>
        <div className="score-msg">{getScoreMsg(score, questions.length)}</div>
      </div>
      <div className="recap-title">Détail des réponses</div>
      {results.map((r, i) => (
        <div key={i} className="recap-item">
          <div className={`ico ${r.correct ? 'ok' : 'ko'}`}>{r.correct ? '✓' : '✗'}</div>
          <div>
            <div style={{ fontWeight: 600, color: '#121C28', fontSize: '13px' }}>{questions[i].q}</div>
            <div style={{ color: '#4a5568', marginTop: '2px', fontSize: '12.5px' }}>
              Bonne réponse : {questions[i].opts[questions[i].c]}
            </div>
          </div>
        </div>
      ))}
      {!sent && <p style={{ textAlign: 'center', fontSize: '13px', color: '#718096', marginTop: '1rem' }}>Enregistrement...</p>}
    </>
  )
}

export default function Quiz() {
  const [screen, setScreen] = useState('home')
  const [participant, setParticipant] = useState({ name: '', email: '' })
  const [finalResults, setFinalResults] = useState([])
  const [questions] = useState(() => prepareQuestions(ALL_QUESTIONS))

  function handleStart(name, email) {
    setParticipant({ name, email })
    setScreen('quiz')
  }

  function handleFinish(results) {
    setFinalResults(results)
    setScreen('result')
  }

  return (
    <>
      <style>{css}</style>
      <div id="qroot">
        <Background />
        <div className="qouter">
          <div className="qcard">
            {screen === 'home' && <HomeScreen onStart={handleStart} />}
            {screen === 'quiz' && <QuizScreen questions={questions} onFinish={handleFinish} />}
            {screen === 'result' && (
              <ResultScreen
                name={participant.name}
                email={participant.email}
                questions={questions}
                results={finalResults}
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
