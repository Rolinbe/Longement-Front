

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import sunIcon from './assets/icon/sun.png'
import moonIcon from './assets/icon/moon.png'
import accueilIcon from './assets/icon/vuGeneral.png'
import logoutIcon from './assets/icon/logout.png'
import modifierIcon from './assets/icon/modifier.png'
import annulerIcon from './assets/icon/annuler.png'
import reactiverIcon from './assets/icon/reactiver.png'
import terminerIcon from './assets/icon/terminer.png'
import actualiserIcon from './assets/icon/actualiser.png'
import desactiverIcon from './assets/icon/desactiver.png'
import documentIcon from './assets/icon/document.png'
import archivesIcon from './assets/icon/archives.png'
import partitutionIcon from './assets/icon/partitution1.png'
import botIcon from './assets/icon/bot1.png'
import homeAssistantIcon from './assets/icon/home.png'
import ideeAssistantIcon from './assets/icon/idee.png'
import rapportAssistantIcon from './assets/icon/rapport-f.png'
import securityIcon from './assets/icon/security1.png'
import vanilleImage from './image/vanille2.png'
const navigation = [
  { label: 'Accueil', icon: 'home' },
  { label: 'Membres', icon: 'users' },
  { label: 'Logements', icon: 'building' },
  { label: 'Chambres', icon: 'bed' },
  { label: 'Attributions', icon: 'partitution' },
  { label: 'Campagnes', icon: 'calendar' },
  { label: 'Rapports', icon: 'chart' },
  { label: 'Responsables', icon: 'users' },
]

function NavigationIcon({ name }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 21v-4h6v4M8 7h2m4 0h2M8 11h2m4 0h2" /></>,
    bed: <><path d="M3 18V6m0 9h18v6M3 18v3m18-3v3M3 11h18a2 2 0 0 1 2 2v2H3z" /><path d="M7 11V8a2 2 0 0 1 2-2h3v5" /></>,
    transfer: <><path d="M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4m14 4H3" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    chart: <><path d="M4 20V10m5 10V4m5 16v-7m5 7V7" /><path d="M2 20h20" /></>,
  }
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...common}>{paths[name]}</svg>
}


function StatCard({ label, value, icon, hint, badge, badgeTone }) {
  const icons = {
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    'user-check': <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="m16 11 2 2 4-4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    door: <><path d="M4 21h16M6 21V4.8a1 1 0 0 1 .8-1l10-2A1 1 0 0 1 18 2.8V21" /><path d="M14 12h.01" /></>,
  }
  return (
    <article className="dashboard-stat-card" aria-label={`${label} : ${value}`}>
      <div className="dashboard-stat-card-top">
        <span className="dashboard-stat-card-label">{label}</span>
        <span className="dashboard-stat-card-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
        </span>
      </div>
      <p className="dashboard-stat-card-value">{value}</p>
      <div className="dashboard-stat-card-bottom">
        {badge !== null && badge !== undefined && <span className={`dashboard-stat-badge dashboard-stat-badge--${badgeTone || 'neutral'}`}>{badge}</span>}
        <span className="dashboard-stat-card-hint">{hint}</span>
      </div>
    </article>
  )
}

const nomResponsable = 'Responsable' // À remplacer lorsque le nom du responsable sera défini.
const promotionAnnees = {
  Hirondelle: '2024-2025', Wolf: '2023-2024', Cygne: '2022-2023',
  Narval: '2021-2022', Nepénthèse: '2018-2020', Doré: '2017-2018',
  Vanille: '2015-2017', Cristal: '2014-2015', Miray: '2013-2014',
}
const promotions = Object.keys(promotionAnnees)
const promotionBadgeClass = (promotion) => ({
  Novice: 'promotion-novice',
  Hirondelle: 'promotion-hirondelle',
  Nepénthèse: 'promotion-nepenthes',
  Cygne: 'promotion-cygne',
  Narval: 'promotion-narvale',
  Wolf: 'promotion-wolf',
  Doré: 'promotion-dore',
  Vanille: 'promotion-vanille',
  Miray: 'promotion-miray',
  Cristal: 'promotion-cristal',
}[promotion] || 'promotion-default')
const emptyForm = { nom: '', prenom: '', numeroTelephone: '', numeroCin: '', numeroEtudiant: '', filiere: '', promotion: '', promotionAutre: '', anneePromotion: '' }
const emptyLogement = { code: '', adresse: 'Préfat', description: '' }
const emptyChambre = { numero: '', typeChambre: 'BATIMENT_DEMI', description: '', logementId: '', statut: 'DISPONIBLE' }
const emptyCampagne = { libelle: '', dateDebut: '', dateFin: '', description: '', conditions: [] }
const emptyAttribution = { campagneId: '', membreId: '', chambreId: '', conditionsVerifiees: false, motif: '' }

function PageHero({ breadcrumb, title, subtitle, action }) {
  return (
    <section className="page-hero mb-7 flex min-h-[180px] flex-col justify-center rounded-[24px] p-8 text-white shadow-[0_10px_30px_rgba(22,41,74,0.16)] md:p-10">
      <div className="flex w-full flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-white/80">{breadcrumb}</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/85">{subtitle}</p>
        </div>
        {action && <div className="page-hero-action w-full shrink-0 sm:w-auto">{action}</div>}
      </div>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('aesna_theme') || 'light')
  const [active, setActive] = useState(() => {
    const savedPage = sessionStorage.getItem('longement_active_page')
    return navigation.some((item) => item.label === savedPage) ? savedPage : 'Accueil'
  })
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)
  const [auth, setAuth] = useState(() => sessionStorage.getItem('longement_auth') === 'google' ? 'google' : '')
  const [googleProfile, setGoogleProfile] = useState(null)
  const [invitationToken] = useState(() => new URLSearchParams(window.location.search).get('invitation') || '')
  const [invitationUrl, setInvitationUrl] = useState('')
  const [invitationExpiry, setInvitationExpiry] = useState('')
  const [invitationLoading, setInvitationLoading] = useState(false)
  const [invitationError, setInvitationError] = useState('')
  const [responsables, setResponsables] = useState([])
  const [responsablesLoading, setResponsablesLoading] = useState(false)
  const [responsablesError, setResponsablesError] = useState('')
  const [loginError, setLoginError] = useState('')
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [documentMember, setDocumentMember] = useState(null)
  const [signatureFile, setSignatureFile] = useState(null)
  const [documentLoading, setDocumentLoading] = useState(false)
  const signatureCanvasRef = useRef(null)
  const [signatureDessinee, setSignatureDessinee] = useState(false)
  const [logements, setLogements] = useState([])
  const [chambres, setChambres] = useState([])
  const [logementForm, setLogementForm] = useState(emptyLogement)
  const [chambreForm, setChambreForm] = useState(emptyChambre)
  const [chambreLogementType, setChambreLogementType] = useState('')
  const [chambreCodes, setChambreCodes] = useState([])
  const [codesLoading, setCodesLoading] = useState(false)
  const [codesError, setCodesError] = useState('')
  const [codeSearch, setCodeSearch] = useState('')
  const [codeMenuOpen, setCodeMenuOpen] = useState(false)
  const [editingLogementId, setEditingLogementId] = useState(null)
  const [editingChambreId, setEditingChambreId] = useState(null)
  const [showLogementForm, setShowLogementForm] = useState(false)
  const [showChambreForm, setShowChambreForm] = useState(false)
  const [moduleError, setModuleError] = useState('')
  const [showDisponibilites, setShowDisponibilites] = useState(false)
  const [assistantClosing, setAssistantClosing] = useState(false)
  const [assistantView, setAssistantView] = useState('home')
  const [assistantPulse, setAssistantPulse] = useState(false)
  const [assistantAlert, setAssistantAlert] = useState(false)
  const [assistantReport, setAssistantReport] = useState(null)
  const [assistantReportLoading, setAssistantReportLoading] = useState(false)
  const [assistantReportError, setAssistantReportError] = useState('')
  const [assistantDiagnostic, setAssistantDiagnostic] = useState(null)
  const [assistantDiagnosticLoading, setAssistantDiagnosticLoading] = useState(false)
  const [assistantDiagnosticError, setAssistantDiagnosticError] = useState('')
  const [assistantQuestion, setAssistantQuestion] = useState('')
  const [assistantMessages, setAssistantMessages] = useState([])
  const [assistantChatLoading, setAssistantChatLoading] = useState(false)
  const [assistantPropositions, setAssistantPropositions] = useState([])
  const [assistantPropositionsLoading, setAssistantPropositionsLoading] = useState(false)
  const [assistantPropositionsError, setAssistantPropositionsError] = useState('')
  const [assistantDecisionLoading, setAssistantDecisionLoading] = useState(null)
  const [campagnes, setCampagnes] = useState([])
  const [campagneForm, setCampagneForm] = useState(emptyCampagne)
  const [editingCampagneId, setEditingCampagneId] = useState(null)
  const [showCampagneForm, setShowCampagneForm] = useState(false)
  const [attributions, setAttributions] = useState([])
  const [attributionForm, setAttributionForm] = useState(emptyAttribution)
  const [showAttributionForm, setShowAttributionForm] = useState(false)
  const [editingAttributionId, setEditingAttributionId] = useState(null)

  useEffect(() => {
    localStorage.setItem('aesna_theme', theme)
  }, [theme])

  useEffect(() => {
    const updateDate = () => setCurrentDate(new Date())
    updateDate()
    const intervalId = window.setInterval(updateDate, 60 * 1000)
    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (auth) sessionStorage.setItem('longement_auth', auth)
    else sessionStorage.removeItem('longement_auth')
  }, [auth])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('oauth') === 'success') {
      window.history.replaceState({}, '', window.location.pathname)
      fetch('/api/auth/me', { credentials: 'include' })
        .then((response) => response.json())
        .then((profile) => {
          if (profile.authenticated) { setGoogleProfile(profile); setAuth('google'); setActive('Accueil') }
          else setLoginError('La session Google n’a pas pu être vérifiée. Réessayez.')
        })
        .catch(() => setLoginError('Impossible de vérifier la session Google.'))
    } else if (params.get('oauth') === 'error') {
      window.history.replaceState({}, '', window.location.pathname)
      setLoginError('Connexion Google refusée. Vérifiez que votre compte est autorisé.')
    }
  }, [])

  useEffect(() => {
    if (auth !== 'google') return
    fetch('/api/auth/me', { credentials: 'include' })
      .then((response) => response.json())
      .then((profile) => { if (profile.authenticated) setGoogleProfile(profile); else { setAuth(''); setGoogleProfile(null) } })
      .catch(() => { setAuth(''); setGoogleProfile(null) })
  }, [auth])

  useEffect(() => {
    sessionStorage.setItem('longement_active_page', active)
  }, [active])

  // Restaure les données lorsque la session est récupérée après actualisation.
  useEffect(() => {
    if (!auth) return
    const headers = auth === 'google' ? {} : { Authorization: `Basic ${auth}` }
    let cancelled = false
    Promise.all([
      fetch('/api/membres', { headers, credentials: 'include' }),
      fetch('/api/logements', { headers, credentials: 'include' }),
      fetch('/api/chambres', { headers, credentials: 'include' }),
      fetch('/api/campagnes', { headers, credentials: 'include' }),
      fetch('/api/attributions', { headers, credentials: 'include' }),
    ]).then(async (responses) => {
      if (responses.every((response) => response.status === 401)) {
        if (!cancelled) { setAuth(''); setLoginError('Votre session a expiré. Veuillez vous reconnecter.') }
        return
      }
      if (responses.some((response) => !response.ok)) throw new Error('Certaines données ne sont pas disponibles. Vérifiez la connexion au serveur puis actualisez le module.')
      const [membresData, logementsData, chambresData, campagnesData, attributionsData] = await Promise.all(responses.map((response) => response.json()))
      if (!cancelled) { setMembers(membresData); setLogements(logementsData); setChambres(chambresData); setCampagnes(campagnesData); setAttributions(attributionsData) }
    }).catch((error) => { if (!cancelled) setNotice(error.message) })
    return () => { cancelled = true }
  }, [auth])

  const api = useCallback(async (url, options = {}) => {
    const method = (options.method || 'GET').toUpperCase()
    const headers = {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(auth === 'google' ? {} : { Authorization: `Basic ${auth}` }),
      ...options.headers,
    }
    if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
      const csrfResponse = await fetch('/api/auth/csrf', { credentials: 'include', cache: 'no-store' })
      if (!csrfResponse.ok) throw new Error('Impossible de vérifier la sécurité de la session. Actualisez la page puis réessayez.')
      const csrfData = await csrfResponse.json()
      headers['X-XSRF-TOKEN'] = csrfData.token
    }
    const response = await fetch(url, {
      ...options,
      method,
      headers,
      credentials: 'include',
    })
    if (!response.ok) {
      let message = 'Une erreur est survenue.'
      try {
        const data = await response.json()
        message = data.detail || data.message || message
      } catch { /* réponse sans JSON */ }
      throw new Error(message)
    }
    if (response.status === 204) return null
    return response.json()
  }, [auth])

  const envoyerQuestionAgent = async (event) => {
    event.preventDefault()
    const question = assistantQuestion.trim()
    if (!question || assistantChatLoading) return
    setAssistantMessages((messages) => [...messages, { role: 'user', text: question }])
    setAssistantQuestion('')
    setAssistantChatLoading(true)
    try {
      const result = await api('/api/assistant/question', { method: 'POST', body: JSON.stringify({ question }) })
      setAssistantMessages((messages) => [...messages, { role: 'agent', text: result.reponse }])
    } catch (error) {
      setAssistantMessages((messages) => [...messages, { role: 'agent', text: 'Je n’ai pas pu analyser votre question : ' + error.message }])
    } finally { setAssistantChatLoading(false) }
  }

  const chargerDiagnostic = async () => {
    setAssistantDiagnosticLoading(true)
    setAssistantDiagnosticError('')
    try { setAssistantDiagnostic(await api('/api/assistant/diagnostic')) }
    catch (error) { setAssistantDiagnosticError(error.message) }
    finally { setAssistantDiagnosticLoading(false) }
  }

  const ouvrirDiagnostic = () => {
    setAssistantView('diagnostic')
    chargerDiagnostic()
  }

  const chargerPropositions = async (generer = false) => {
    setAssistantPropositionsLoading(true)
    setAssistantPropositionsError('')
    try {
      let erreurGeneration = ''
      if (generer) {
        try { await api('/api/propositions/generer', { method: 'POST' }) }
        catch (error) { erreurGeneration = error.message }
      }
      setAssistantPropositions(await api('/api/propositions/attente'))
      if (erreurGeneration) setAssistantPropositionsError(erreurGeneration)
    } catch (error) { setAssistantPropositionsError(error.message) }
    finally { setAssistantPropositionsLoading(false) }
  }

  const ouvrirPropositions = () => {
    setAssistantView('propositions')
    chargerPropositions(true)
  }

  const traiterProposition = async (proposition, decision) => {
    if (decision === 'accepter' && !window.confirm('Confirmez-vous que les conditions d’éligibilité de ' + proposition.membre + ' ont été vérifiées et que vous autorisez cette attribution réelle ?')) return
    if (decision === 'refuser' && !window.confirm('Refuser la proposition pour ' + proposition.membre + ' ? Le bot cherchera automatiquement le prochain membre prioritaire.')) return
    setAssistantDecisionLoading(proposition.id)
    setAssistantPropositionsError('')
    try {
      await api('/api/propositions/' + proposition.id + '/' + decision, { method: 'POST', body: JSON.stringify({}) })
      if (decision === 'accepter') {
        const data = await api('/api/attributions')
        setAttributions(data)
        setNotice('Attribution créée pour ' + proposition.membre + '.')
      } else {
        setNotice('Proposition refusée. Le bot a recherché le prochain membre prioritaire.')
      }
      await chargerPropositions(true)
    } catch (error) { setAssistantPropositionsError(error.message) }
    finally { setAssistantDecisionLoading(null) }
  }

  const loadMembers = useCallback(async () => {
    if (!auth) return
    setLoading(true)
    try {
      const data = await api('/api/membres')
      setMembers(data)
    } catch (error) {
      setNotice(error.message)
    } finally {
      setLoading(false)
    }
  }, [api, auth])


  const chargerResponsables = async () => {
    setResponsablesLoading(true)
    setResponsablesError('')
    try { setResponsables(await api('/api/auth/invitations/responsables')) }
    catch (error) { setResponsablesError(error.message) }
    finally { setResponsablesLoading(false) }
  }

  useEffect(() => {
    if (active === 'Responsables' && auth) chargerResponsables()
  }, [active, auth, api])

  const creerInvitation = async () => {
    setInvitationLoading(true)
    setInvitationError('')
    try {
      const result = await api('/api/auth/invitations', { method: 'POST' })
      setInvitationUrl(result.url)
      setInvitationExpiry(result.expireLe)
    } catch (error) { setInvitationError(error.message) }
    finally { setInvitationLoading(false) }
  }

  const loadLogements = useCallback(async () => {
    try { setLogements(await api('/api/logements')) } catch (error) { setModuleError(error.message) }
  }, [api])

  const loadChambres = useCallback(async () => {
    try { setChambres(await api('/api/chambres')) } catch (error) { setModuleError(error.message) }
  }, [api])

  const loadCampagnes = useCallback(async () => {
    try { setCampagnes(await api('/api/campagnes')) } catch (error) { setModuleError(error.message) }
  }, [api])

  const loadAttributions = useCallback(async () => {
    try {
      const [data, membresData, logementsData, chambresData, campagnesData] = await Promise.all([
        api('/api/attributions'), api('/api/membres'), api('/api/logements'), api('/api/chambres'), api('/api/campagnes'),
      ])
      setAttributions(data); setMembers(membresData); setLogements(logementsData); setChambres(chambresData); setCampagnes(campagnesData)
    } catch (error) { setModuleError(error.message) }
  }, [api])

  const refreshDashboard = useCallback(async () => {
    setModuleError('')
    try {
      const [membresData, logementsData, chambresData, campagnesData, attributionsData] = await Promise.all([
        api('/api/membres'), api('/api/logements'), api('/api/chambres'), api('/api/campagnes'), api('/api/attributions'),
      ])
      setMembers(membresData)
      setLogements(logementsData)
      setChambres(chambresData)
      setCampagnes(campagnesData)
      setAttributions(attributionsData)
    } catch (error) {
      setModuleError(error.message)
    }
  }, [api])

  const saveAttribution = async (event) => {
    event.preventDefault(); setModuleError('')
    try {
      await api(editingAttributionId ? '/api/attributions/' + editingAttributionId : '/api/attributions', { method: editingAttributionId ? 'PUT' : 'POST', body: JSON.stringify({ ...attributionForm, campagneId: Number(attributionForm.campagneId), membreId: Number(attributionForm.membreId), chambreId: Number(attributionForm.chambreId) }) })
      setAttributionForm(emptyAttribution); setEditingAttributionId(null); setShowAttributionForm(false); setNotice(editingAttributionId ? 'Attribution modifiée avec succès.' : 'Attribution enregistrée avec succès.')
      await loadAttributions()
    } catch (error) { setModuleError(error.message) }
  }

  const annulerAttribution = async (attribution) => {
    const membreDejaHeberge = window.confirm('Avant d’annuler cette attribution, le membre ' + attribution.membre + ' a-t-il déjà été hébergé ?\n\nOK : Oui, il a déjà été hébergé.\nAnnuler : Non, il n’a pas encore été hébergé.')
    if (!window.confirm('Confirmer l’annulation de l’attribution de ' + attribution.membre + ' ?')) return
    setModuleError('')
    try {
      await api('/api/attributions/' + attribution.id + '/annuler', { method: 'PATCH', body: JSON.stringify({ membreDejaHeberge }) })
      setNotice('Attribution annulée. L’historique d’hébergement du membre a été enregistré.')
      await loadAttributions()
    } catch (error) { setModuleError(error.message) }
  }

  const terminerAttribution = async (attribution) => {
    if (!window.confirm('Confirmer la fin de l’hébergement de ' + attribution.membre + ' ? Cette attribution passera au statut « Terminée ».')) return
    setModuleError('')
    try { await api('/api/attributions/' + attribution.id + '/terminer', { method: 'PATCH' }); setNotice('Attribution marquée comme terminée.'); await loadAttributions() }
    catch (error) { setModuleError(error.message) }
  }

  const reactiverAttribution = async (attribution) => {
    if (!window.confirm('Voulez-vous réactiver l’attribution de ' + attribution.membre + ' ? Le système vérifiera la campagne, le membre et les places disponibles.')) return
    setModuleError('')
    try { await api('/api/attributions/' + attribution.id + '/reactiver', { method: 'PATCH' }); setNotice('Attribution réactivée avec succès.'); await loadAttributions() }
    catch (error) { setModuleError(error.message) }
  }

  const saveCampagne = async (event) => {
    event.preventDefault()
    setModuleError('')
    if (campagneForm.dateFin <= campagneForm.dateDebut) { setModuleError('La date de fin doit être postérieure à la date de début.'); return }
    try {
      const payload = { ...campagneForm, conditions: campagneForm.conditions.filter((c) => c.libelle.trim()).map((c) => ({ ...c, libelle: c.libelle.trim() })) }
      await api(editingCampagneId ? '/api/campagnes/' + editingCampagneId : '/api/campagnes', { method: editingCampagneId ? 'PUT' : 'POST', body: JSON.stringify(payload) })
      setCampagneForm(emptyCampagne); setEditingCampagneId(null); setShowCampagneForm(false)
      setNotice('Campagne enregistrée avec succès.')
      await loadCampagnes()
    } catch (error) { setModuleError(error.message) }
  }

  const changerStatutCampagne = async (campagne, statut) => {
    const action = statut === 'EN_COURS' ? 'activer' : 'clôturer'
    if (!window.confirm('Voulez-vous ' + action + ' la campagne « ' + campagne.libelle + ' » ?')) return
    setModuleError('')
    try { await api('/api/campagnes/' + campagne.id + '/statut?statut=' + statut, { method: 'PATCH' }); setNotice(statut === 'EN_COURS' ? 'Campagne activée.' : 'Campagne clôturée.'); await loadCampagnes() }
    catch (error) { setModuleError(error.message) }
  }

  const saveLogement = async (event) => {
    event.preventDefault()
    setModuleError('')
    try {
      await api(editingLogementId ? `/api/logements/${editingLogementId}` : '/api/logements', {
        method: editingLogementId ? 'PUT' : 'POST', body: JSON.stringify(logementForm),
      })
      setLogementForm(emptyLogement); setEditingLogementId(null); setShowLogementForm(false)
      setNotice('Logement enregistré avec succès.')
      await loadLogements()
    } catch (error) { setModuleError(error.message) }
  }

  const loadCodesLogement = async (type, selectedLogementId = '') => {
    if (!type) { setChambreCodes([]); return }
    setCodesLoading(true)
    setCodesError('')
    try {
      const codes = await api('/api/logements/codes?type=' + encodeURIComponent(type))
      setChambreCodes(codes)
      const selected = codes.find((item) => String(item.id) === String(selectedLogementId))
      if (selected) {
        setChambreForm((current) => ({ ...current, logementId: String(selected.id), numero: selected.code }))
        setCodeSearch(selected.code)
      }
    } catch {
      setChambreCodes([])
      setCodesError('Impossible de charger les codes. Réessayer.')
    } finally {
      setCodesLoading(false)
    }
  }

  const choisirTypeLogement = (type) => {
    setChambreLogementType(type)
    setChambreForm((current) => ({
      ...current,
      logementId: '',
      numero: '',
      typeChambre: type === 'Préfat' ? 'PREFAT_PORT1' : 'BATIMENT_DEMI',
    }))
    setCodeSearch('')
    setCodeMenuOpen(false)
    loadCodesLogement(type)
  }

  const choisirCodeLogement = (item) => {
    setChambreForm((current) => ({ ...current, logementId: String(item.id), numero: item.code }))
    setCodeSearch(item.code)
    setCodeMenuOpen(false)
  }

  const saveChambre = async (event) => {
    event.preventDefault()
    setModuleError('')
    try {
      const payload = { ...chambreForm, logementId: Number(chambreForm.logementId) }
      await api(editingChambreId ? `/api/chambres/${editingChambreId}` : '/api/chambres', {
        method: editingChambreId ? 'PUT' : 'POST', body: JSON.stringify(payload),
      })
      setChambreForm(emptyChambre)
      setChambreLogementType(''); setChambreCodes([]); setCodeSearch(''); setCodesError('')
      setEditingChambreId(null); setShowChambreForm(false)
      setNotice('Chambre enregistrée avec succès.')
      await Promise.all([loadChambres(), loadLogements()])
    } catch (error) { setModuleError(error.message) }
  }

  const toggleLogement = async (logement) => {
    const statut = logement.statut === 'ACTIF' ? 'INACTIF' : 'ACTIF'
    try {
      await api(`/api/logements/${logement.id}/statut?statut=${statut}`, { method: 'PATCH' })
      await loadLogements()
    } catch (error) { setModuleError(error.message) }
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!/^[0-9]{12}$/.test(form.numeroCin)) {
      setFormError('La CIN doit contenir exactement 12 chiffres.')
      return
    }
    try {
      const promotionFinale = form.promotion === 'Autre' ? form.promotionAutre.trim() : form.promotion
      if (!promotionFinale) { setFormError('Veuillez saisir le nom de la nouvelle promotion.'); return }
      await api(editingId ? `/api/membres/${editingId}` : '/api/membres', { method: editingId ? 'PUT' : 'POST', body: JSON.stringify({ ...form, promotion: promotionFinale }) })
      setForm(emptyForm)
      setEditingId(null)
      setShowForm(false)
      setNotice('Le membre a été enregistré.')
      await loadMembers()
    } catch (error) {
      setFormError(error.message)
    }
  }

  const archiveMember = async (id) => {
    if (!window.confirm('Archiver ce membre ? Toutes ses attributions encore ACTIVE seront annulées et les chambres correspondantes seront libérées. Les attributions TERMINEE et tout l’historique seront conservés.')) return
    try {
      await api(`/api/membres/${id}/archiver`, { method: 'PATCH' })
      setNotice('Membre archivé. Ses attributions actives ont été annulées ; les attributions terminées et son historique sont conservés.')
      await loadMembers()
    } catch (error) {
      setNotice(error.message)
    }
  }

  const desarchiverMember = async (member) => {
    if (!window.confirm(`Désarchiver ${member.nom} ${member.prenom} ? Le membre retrouvera le statut ACTIF et pourra être pris en compte dans les attributions.`)) return
    try {
      await api(`/api/membres/${member.id}/desarchiver`, { method: 'PATCH' })
      setNotice('Membre désarchivé. Son statut est maintenant ACTIF.')
      await loadMembers()
    } catch (error) {
      setNotice(error.message)
    }
  }

  const sendSignatureFile = async (file) => {
    if (!documentMember || !file) return
    const data = new FormData()
    data.append('fichier', file)
    setDocumentLoading(true)
    try {
      await api(`/api/membres/${documentMember.id}/documents/signature`, { method: 'POST', body: data })
      setNotice('Signature enregistrée.')
      setSignatureFile(null)
      setSignatureDessinee(false)
      await loadMembers()
      setDocumentMember((current) => current ? { ...current, signatureFournie: true } : current)
    } catch (error) {
      setNotice(error.message)
    } finally {
      setDocumentLoading(false)
    }
  }

  const uploadSignature = async () => {
    if (!signatureFile) {
      setNotice('Sélectionnez une image de signature avant de continuer.')
      return
    }
    await sendSignatureFile(signatureFile)
  }

  const clearSignatureCanvas = () => {
    const canvas = signatureCanvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    context.clearRect(0, 0, canvas.width, canvas.height)
    setSignatureDessinee(false)
  }

  const signaturePointerDown = (event) => {
    const canvas = signatureCanvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const context = canvas.getContext('2d')
    context.strokeStyle = 'var(--navy)'
    context.lineWidth = 4
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.beginPath()
    context.moveTo((event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height)
    canvas.setPointerCapture(event.pointerId)
    setSignatureDessinee(true)
  }

  const signaturePointerMove = (event) => {
    const canvas = signatureCanvasRef.current
    if (!canvas || !canvas.hasPointerCapture(event.pointerId)) return
    const rect = canvas.getBoundingClientRect()
    const context = canvas.getContext('2d')
    context.lineTo((event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height)
    context.stroke()
  }

  const saveDrawnSignature = () => {
    const canvas = signatureCanvasRef.current
    if (!canvas || !signatureDessinee) {
      setNotice('Veuillez dessiner la signature avant de l’enregistrer.')
      return
    }
    canvas.toBlob((blob) => {
      if (blob) sendSignatureFile(new File([blob], 'signature.png', { type: 'image/png' }))
      else setNotice('Impossible de préparer la signature.')
    }, 'image/png')
  }

  const activeMembers = useMemo(() => members.filter((member) => member.statut === 'ACTIF').length, [members])
  const membresParPromotion = useMemo(() => Object.entries(members.reduce((groups, member) => {
    const promotion = member.promotion?.trim() || 'Promotion à renseigner'
    const anneePromotion = member.anneePromotion?.trim() || 'Année à renseigner'
    const key = `${promotion}||${anneePromotion}`
    ;(groups[key] ||= { promotion, anneePromotion, liste: [] }).liste.push(member)
    return groups
  }, {})).map(([key, groupe]) => ({ key, ...groupe })).sort((a, b) => a.promotion.localeCompare(b.promotion, 'fr') || a.anneePromotion.localeCompare(b.anneePromotion, 'fr')), [members])
  const rapportOccupation = useMemo(() => {
    const actifs = attributions.filter((a) => a.statut === 'ACTIVE')
    const rooms = chambres.map((chambre) => {
      const occupants = actifs.filter((a) => Number(a.chambreId) === Number(chambre.id))
      const capacite = chambre.capacite || ({ BATIMENT_DEMI: 4, BATIMENT_COMPLETE: 8, PREFAT_PORT1: 4, PREFAT_PORT2: 4, PREFAT_PORT3: 4, AIGLE_PORT4: 2, AIGLE_PORT5: 2, PIGEON: 1 }[chambre.typeChambre] || 0)
      return { ...chambre, occupants, capacite, occupees: occupants.length, libres: Math.max(0, capacite - occupants.length) }
    })
    const classees = rooms.filter((room) => room.typeChambre && room.capacite > 0)
    const capaciteTotale = classees.reduce((sum, room) => sum + room.capacite, 0)
    const placesOccupees = classees.reduce((sum, room) => sum + room.occupees, 0)
    return {
      rooms, capaciteTotale, placesOccupees,
      placesLibres: Math.max(0, capaciteTotale - placesOccupees),
      chambresOccupees: rooms.filter((room) => room.occupees > 0).length,
      chambresLibres: rooms.filter((room) => room.typeChambre && room.occupees === 0).length,
      aClassifier: rooms.filter((room) => !room.typeChambre).length,
      taux: capaciteTotale ? Math.round((placesOccupees / capaciteTotale) * 100) : 0,
      heberges: members.filter((m) => actifs.some((a) => Number(a.membreId) === Number(m.id))),
      nonHeberges: members.filter((m) => m.statut === 'ACTIF' && !actifs.some((a) => Number(a.membreId) === Number(m.id))),
    }
  }, [attributions, chambres, members])

  const chambresDisponibles = useMemo(() => chambres.filter((chambre) => {
    const logement = logements.find((item) => Number(item.id) === Number(chambre.logementId))
    return chambre.statut === 'DISPONIBLE' && Number(chambre.placesDisponibles) > 0 && logement?.statut === 'ACTIF' && chambre.typeChambre
  }), [chambres, logements])

  useEffect(() => {
    if (chambresDisponibles.length === 0) {
      setAssistantPulse(false)
      setAssistantAlert(false)
      return undefined
    }

    let pulseTimeout
    let alertTimeout
    const intervalId = window.setInterval(() => {
      setAssistantPulse(true)
      setAssistantAlert(true)
      window.clearTimeout(pulseTimeout)
      window.clearTimeout(alertTimeout)
      pulseTimeout = window.setTimeout(() => setAssistantPulse(false), 1600)
      alertTimeout = window.setTimeout(() => setAssistantAlert(false), 4500)
    }, 2 * 60 * 1000)

    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(pulseTimeout)
      window.clearTimeout(alertTimeout)
      setAssistantPulse(false)
      setAssistantAlert(false)
    }
  }, [chambresDisponibles.length])

  const totalPlacesDisponibles = chambresDisponibles.reduce((total, chambre) => total + Number(chambre.placesDisponibles || 0), 0)
  const nomTypeChambre = (type) => ({
    BATIMENT_DEMI: 'Demi-chambre', BATIMENT_COMPLETE: 'Chambre complète',
    PREFAT_PORT1: 'Préfat — Port 1', PREFAT_PORT2: 'Préfat — Port 2',
    PREFAT_PORT3: 'Préfat — Port 3', AIGLE_PORT4: 'Aigle — Port 4',
    AIGLE_PORT5: 'Aigle — Port 5', PIGEON: 'Pigeon',
  })[type] || type || 'Chambre'

  const statistiquesLogements = useMemo(() => ['Bâtiment', 'Préfat'].map((type) => {
    const logementsType = logements.filter((l) => type === 'Préfat'
      ? /préfat|prefat/i.test(l.adresse || '')
      : !/préfat|prefat/i.test(l.adresse || ''))
    const ids = new Set(logementsType.map((l) => Number(l.id)))
    const rooms = rapportOccupation.rooms.filter((room) => ids.has(Number(room.logementId)))
    const classees = rooms.filter((room) => room.typeChambre && room.capacite > 0)
    const capacite = classees.reduce((sum, room) => sum + room.capacite, 0)
    const occupes = classees.reduce((sum, room) => sum + room.occupees, 0)
    return { type, logements: logementsType.length, chambres: rooms.length, capacite, occupes, libres: Math.max(0, capacite - occupes), taux: capacite ? Math.round(occupes / capacite * 100) : 0 }
  }), [logements, rapportOccupation])

  const statistiquesPromotions = useMemo(() => {
    const groups = members.reduce((acc, member) => {
      const promotion = member.promotion?.trim() || 'Promotion à renseigner'
      const anneePromotion = member.anneePromotion?.trim() || 'Année à renseigner'
      const key = `${promotion}||${anneePromotion}`
      ;(acc[key] ||= { promotion, anneePromotion, liste: [] }).liste.push(member)
      return acc
    }, {})
    return Object.entries(groups).map(([key, groupe]) => ({ key, ...groupe })).sort((a, b) => a.promotion.localeCompare(b.promotion, 'fr') || a.anneePromotion.localeCompare(b.anneePromotion, 'fr')).map(({ key, promotion, anneePromotion, liste }) => {
      const ids = new Set(rapportOccupation.heberges.map((m) => Number(m.id)))
      const heberges = liste.filter((m) => ids.has(Number(m.id))).length
      return { key, promotion, anneePromotion, total: liste.length, actifs: liste.filter((m) => m.statut === 'ACTIF').length, heberges, nonHeberges: liste.filter((m) => m.statut === 'ACTIF' && !ids.has(Number(m.id))).length }
    })
  }, [members, rapportOccupation])

  const descriptionAction = (action) => {
    const chemin = (action.ressource || '').split('?')[0].split('/').filter(Boolean)
    const ressources = { chambres: 'chambre', logements: 'logement', membres: 'membre', attributions: 'attribution', campagnes: 'campagne', responsables: 'responsable', postes: 'poste', candidatures: 'candidature', notifications: 'notification' }
    const nom = chemin.map((part) => ressources[part]).find(Boolean) || 'information'
    const masculin = ['logement', 'membre', 'responsable', 'poste'].includes(nom)
    const article = masculin ? 'un nouveau ' : 'une nouvelle '
    const complement = masculin ? 'du ' : 'de la '
    let phrase
    if (action.methode === 'POST') phrase = `a ajouté ${nom === 'information' ? 'une nouvelle information' : article + nom}.`
    else if (action.methode === 'PUT' || action.methode === 'PATCH') phrase = nom === 'membre' && action.prenomMembre ? `a modifié les informations du membre ${action.prenomMembre}.` : `a mis à jour les informations ${nom === 'information' ? 'enregistrées' : complement + nom}.`
    else if (action.methode === 'DELETE') phrase = `a supprimé ${nom === 'information' ? 'une information' : (masculin ? 'un ' : 'une ') + nom}.`
    else phrase = 'a effectué une opération dans l’application.'
    return `${action.nomResponsable || 'Un responsable'} ${phrase}`
  }

  const todayLabel = useMemo(() => {
    const formatted = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(currentDate)
    return formatted.charAt(0).toUpperCase() + formatted.slice(1)
  }, [currentDate])

  if (!auth) {
    return (
      <div className="login-page flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="login-layout grid w-full max-w-5xl overflow-hidden rounded-[30px]">
          <section className="login-brand-panel relative flex min-h-[280px] flex-col justify-between overflow-hidden p-7 text-white sm:p-10 lg:min-h-[620px]">
            <div className="login-brand-orb login-brand-orb-one" />
            <div className="login-brand-orb login-brand-orb-two" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-lg ring-1 ring-white/30">
                <img src="/image_aesna.jpg" alt="Logo AESNA Fianarantsoa" className="h-full w-full rounded-full object-cover" />
              </div>
              <div>
                <p className="text-base font-bold tracking-wide sm:text-lg">AESNA FIANARANTSOA</p>
                <p className="mt-0.5 text-xs text-white/65">Espace d'administration</p>
              </div>
            </div>
            <div className="relative z-10 mt-10 max-w-md">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">Gestion des logements</p>
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Bienvenue dans votre espace de gestion.</h1>
              <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/80">Une plateforme centralisée pour suivre les membres, les logements, les chambres et les attributions de l'association.</p>
            </div>
            <p className="login-brand-footer relative z-10 mt-6 w-full text-center">AESNA FIANARANTSOA · Administration</p>
          </section>

          <section className="login-form-panel flex items-center justify-center p-7 sm:p-10 lg:p-14">
            <div className="w-full max-w-sm">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary)]">Connexion sécurisée</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--navy)] sm:text-3xl">Se connecter</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Accédez à votre espace de gestion avec votre compte Google autorisé.</p>
                {invitationToken && <p className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">Vous avez reçu une invitation AESNA. Connectez-vous avec le compte Google correspondant à votre invitation.</p>}
              </div>
              {loginError && <p role="alert" className="mb-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">{loginError}</p>}
              <button type="button" onClick={async () => {
                setLoginError('')
                if (invitationToken) {
                  try {
                    const prepared = await fetch('/api/auth/preparer?token=' + encodeURIComponent(invitationToken), { credentials: 'include' })
                    if (!prepared.ok) throw new Error('Ce lien d’invitation est invalide, expiré ou déjà utilisé.')
                  } catch (error) { setLoginError(error.message); return }
                }
                window.location.href = '/oauth2/authorization/google'
              }} className="login-google-button flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-semibold transition hover:bg-slate-50" aria-label="Se connecter avec Google">
                <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.28 5.65c4.25-3.92 7.52-9.72 7.52-17.3Z" />
                  <path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.28-3.12.79-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.98-6.19Z" />
                  <path fill="#34A853" d="M24 48c6.47 0 11.9-2.13 15.86-5.8l-7.28-5.65c-2.02 1.36-4.6 2.17-8.58 2.17-6.26 0-11.57-4.22-13.46-9.99l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                </svg>
                Se connecter avec Google
              </button>
              <p className="mt-5 text-center text-xs leading-5 text-slate-400">Google vérifie votre identité. Aucun mot de passe Gmail ne sera demandé directement dans cette application.</p>
              <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                <img src={securityIcon} alt="" aria-hidden="true" className="h-4 w-4 shrink-0 object-contain" /> Accès réservé aux responsables autorisés.
              </div>
            </div>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-[var(--bg-page)] text-slate-800 ${theme === 'dark' ? 'theme-dark' : ''}`} data-theme={theme}>
      <div className="group fixed bottom-6 right-6 z-40 flex items-center gap-2">
        {assistantAlert && <span role="status" className="absolute bottom-14 right-0 whitespace-nowrap rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-lg shadow-emerald-900/10">Des chambres sont disponibles</span>}
        <span className="assistant-label pointer-events-none rounded-full border border-blue-300/80 bg-gradient-to-r from-blue-50 to-sky-100 px-3 py-1.5 text-[11px] font-bold tracking-wide text-blue-800 opacity-0 shadow-lg shadow-blue-900/10 ring-1 ring-white/80 backdrop-blur-sm group-hover:translate-x-0 group-hover:opacity-100">ASSISTANT AESNA</span>
        <button type="button" onClick={() => { setAssistantView('home'); setAssistantClosing(false); setShowDisponibilites(true) }} aria-label="Ouvrir Assistant AESNA et voir les chambres disponibles" title="Assistant AESNA" className="grid h-12 w-12 place-items-center rounded-full !border-0 !bg-transparent !shadow-none transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2" style={{ backgroundColor: 'transparent', border: 'none', boxShadow: 'none' }}><img src={botIcon} alt="" className={`h-11 w-11 bg-transparent object-contain ${assistantPulse ? 'assistant-bot-pulse' : ''}`} /></button>
      </div>
      {showDisponibilites && (
        <div className={`assistant-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#101D33]/55 p-3 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6 ${assistantClosing ? 'assistant-overlay-out' : ''}`} onAnimationEnd={(event) => { if (event.target === event.currentTarget && assistantClosing) { setShowDisponibilites(false); setAssistantClosing(false) } }} role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="disponibilites-title" className={`assistant-dialog flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[26px] border border-[#DCE6F2] bg-white shadow-[0_30px_90px_-28px_rgba(22,41,74,0.42)] ${assistantClosing ? 'assistant-dialog-out' : ''}`}>
            <div className="flex items-start justify-between gap-4 shrink-0 border-b border-[#DCE6F2] bg-gradient-to-r from-[#16294A] via-[#203D68] to-[#2F5D93] px-5 py-4 text-white sm:px-6 sm:py-5">
              <div className="flex items-start gap-3"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10 shadow-inner"><img src={botIcon} alt="" className="h-11 w-11 bg-transparent object-contain" /></span><div className="pt-0.5"><span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-blue-50">ASSISTANT AESNA</span><h2 id="disponibilites-title" className="mt-1 text-lg font-bold tracking-tight text-white">{assistantView === 'availability' ? 'Chambres disponibles' : assistantView === 'improvement' ? 'Amélioration de la gestion' : assistantView === 'report' ? 'Rapport de vos activités' : assistantView === 'propositions' ? 'Propositions du bot AESNA' : assistantView === 'diagnostic' ? 'Surveillance et diagnostic' : assistantView === 'conversation' ? 'Discuter avec l’agent AESNA' : 'Bonjour !'}</h2><p className="mt-1 text-sm text-blue-100">{assistantView === 'availability' ? 'Voici les chambres qui peuvent encore accueillir des membres.' : assistantView === 'improvement' ? 'Réfléchissons ensemble aux améliorations possibles.' : assistantView === 'report' ? 'Historique des opérations réalisées par les responsables.' : assistantView === 'propositions' ? 'Les membres suggérés selon l’ordre de priorité des promotions.' : assistantView === 'diagnostic' ? 'Analyse globale des données et points nécessitant votre attention.' : assistantView === 'conversation' ? 'Posez vos questions sur les données réelles de l’application.' : 'Je peux vous aider aujourd’hui. Que souhaitez-vous faire ?'}</p></div></div>
              <button type="button" onClick={() => setAssistantClosing(true)} aria-label="Fermer l’alerte" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/10 text-xl text-white/80 shadow-sm transition hover:bg-white/20 hover:text-white">×</button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto bg-[#F4F7FB] px-4 py-5 sm:px-6 sm:py-6">
              {assistantView === 'home' && <div className="space-y-3"><p className="mb-4 text-sm leading-6 text-slate-600">Bienvenue dans votre assistant de gestion des logements AESNA. Choisissez un sujet pour commencer :</p><button type="button" onClick={() => setAssistantView('availability')} className="group flex w-full items-center gap-4 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-blue-100 bg-gradient-to-br from-[#E6EEF8] to-[#D7E4F3] shadow-sm transition-transform duration-200 group-hover:scale-105"><img src={homeAssistantIcon} alt="" className="h-8 w-8 object-contain" /></span><span><span className="block text-sm font-semibold text-slate-800">Gérer les disponibilités des chambres</span><span className="mt-1 block text-xs text-slate-500">Consulter les chambres et les places encore libres.</span></span><span className="ml-auto text-lg text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-600">›</span></button><button type="button" onClick={() => setAssistantView('improvement')} className="flex w-full items-center gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#DCE6F2] bg-gradient-to-br from-[#E6EEF8] to-[#D7E4F3] shadow-sm transition-transform duration-200 group-hover:scale-105"><img src={ideeAssistantIcon} alt="" className="h-8 w-8 object-contain" /></span><span><span className="block text-sm font-semibold text-slate-800">Discuter de l’amélioration de la gestion</span><span className="mt-1 block text-xs text-slate-500">Proposer des idées pour faire évoluer l’application.</span></span><span className="ml-auto text-slate-400">›</span></button>{auth && <button type="button" onClick={ouvrirPropositions} className="flex w-full items-center gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-100 shadow-sm"><span className="text-2xl">🤖</span></span><span><span className="block text-sm font-semibold text-slate-800">Consulter les propositions du bot</span><span className="mt-1 block text-xs text-slate-500">Voir les membres prioritaires et décider de leur attribution.</span></span><span className="ml-auto text-slate-400">›</span></button>}{auth && <button type="button" onClick={() => setAssistantView('conversation')} className="flex w-full items-center gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-blue-100 shadow-sm"><span className="text-2xl">💬</span></span><span><span className="block text-sm font-semibold text-slate-800">Poser une question à l’agent</span><span className="mt-1 block text-xs text-slate-500">Interroger les données réelles de l’application.</span></span><span className="ml-auto text-slate-400">›</span></button>}{auth && <button type="button" onClick={ouvrirDiagnostic} className="flex w-full items-center gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-orange-100 shadow-sm"><span className="text-2xl">🛡️</span></span><span><span className="block text-sm font-semibold text-slate-800">Surveiller toute l’application</span><span className="mt-1 block text-xs text-slate-500">Consulter les indicateurs, anomalies et recommandations de l’agent.</span></span><span className="ml-auto text-slate-400">›</span></button>}{auth && <button type="button" onClick={async () => { setAssistantView('report'); setAssistantReportLoading(true); setAssistantReportError(''); try { setAssistantReport(await api('/api/assistant/rapport?jours=14')) } catch (error) { setAssistantReportError(error.message) } finally { setAssistantReportLoading(false) } }} className="flex w-full items-center gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left shadow-sm transition hover:border-[#2F5D93] hover:bg-[#F0F5FB] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-100 shadow-sm"><img src={rapportAssistantIcon} alt="" className="h-8 w-8 object-contain" /></span><span><span className="block text-sm font-semibold text-slate-800">Consulter mon rapport d’activités</span><span className="mt-1 block text-xs text-slate-500">Voir le résumé de vos opérations des 14 derniers jours.</span></span><span className="ml-auto text-slate-400">›</span></button>}</div>}
              {assistantView === 'conversation' && <div className="space-y-4">
                <div className="rounded-2xl border border-[#DCE6F2] bg-white p-4"><p className="text-sm font-semibold text-slate-800">Bonjour ! Je peux consulter les indicateurs de votre application.</p><p className="mt-1 text-xs leading-5 text-slate-500">Essayez : « Combien de places sont libres ? », « Quels membres ne sont pas encore hébergés ? » ou « Quels problèmes as-tu détectés ? »</p></div>
                {assistantMessages.length > 0 && <div className="space-y-3">{assistantMessages.map((message,index) => <div key={index} className={'flex '+(message.role === 'user' ? 'justify-end' : 'justify-start')}><div className={'max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 '+(message.role === 'user' ? 'bg-[#203D68] text-white' : 'border border-[#DCE6F2] bg-white text-slate-700')}>{message.text}</div></div>)}</div>}
                {assistantChatLoading && <p className="text-xs text-slate-500">L’agent analyse votre question…</p>}
                <form onSubmit={envoyerQuestionAgent} className="flex items-end gap-2 rounded-2xl border border-[#DCE6F2] bg-white p-2"><textarea value={assistantQuestion} onChange={(e) => setAssistantQuestion(e.target.value)} rows={2} placeholder="Écrivez votre question…" className="min-h-[48px] flex-1 resize-y rounded-xl border-0 bg-white px-3 py-2 text-sm font-medium text-slate-900 caret-[#203D68] placeholder:text-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-[#2F5D93] selection:bg-[#DCE6F2] selection:text-[#16294A]" /><button type="submit" disabled={!assistantQuestion.trim() || assistantChatLoading} className="rounded-xl bg-[#203D68] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2F5D93] disabled:cursor-not-allowed disabled:opacity-50">Envoyer</button></form>
                <p className="text-[11px] leading-5 text-slate-400">Les réponses sont générées à partir des données enregistrées et des règles métier de l’application. L’agent ne modifie aucune donnée à travers cette conversation.</p>
              </div>}
              {assistantView === 'diagnostic' && <div className="space-y-4">
                <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-slate-800">État général de l’application</p><p className="mt-1 text-xs text-slate-500">{assistantDiagnostic?.dateAnalyse ? 'Dernière analyse : ' + new Date(assistantDiagnostic.dateAnalyse).toLocaleString('fr-FR') : 'Analyse des données enregistrées.'}</p></div><button type="button" disabled={assistantDiagnosticLoading} onClick={chargerDiagnostic} className="shrink-0 rounded-xl border border-[#C9D8EA] bg-white px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-sky-50 disabled:opacity-50">{assistantDiagnosticLoading ? 'Analyse…' : 'Actualiser'}</button></div>
                {assistantDiagnosticError && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{assistantDiagnosticError}<button type="button" onClick={chargerDiagnostic} className="ml-2 font-semibold underline">Réessayer</button></div>}
                {assistantDiagnosticLoading && !assistantDiagnostic ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center text-sm text-slate-500">L’agent examine les données de l’application…</div> : assistantDiagnostic && <>
                  <div className="rounded-2xl border border-[#DCE6F2] bg-white p-4"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-[#2F5D93]">Diagnostic de l’agent</p><p className="mt-1 text-sm font-semibold text-slate-800">{assistantDiagnostic.resume}</p></div><span className="rounded-full bg-[#E6EEF8] px-3 py-1 text-[11px] font-bold text-[#203D68]">Actif</span></div></div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      ['Membres actifs', 'membresActifs'], ['Membres non hébergés', 'membresNonHeberges'],
                      ['Logements', 'logementsTotal'], ['Chambres', 'chambresTotal'],
                      ['Places libres', 'placesLibres'], ['Propositions en attente', 'propositionsEnAttente'],
                      ['Campagnes actives', 'campagnesActives'], ['Chambres en maintenance', 'chambresMaintenance'],
                      ['Membres archivés', 'membresArchives'],
                    ].map(([label, key]) => <div key={key} className="rounded-xl border border-[#DCE6F2] bg-white p-3"><p className="text-[11px] font-medium text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold text-[#16294A]">{assistantDiagnostic.statistiques[key] ?? 0}</p></div>)}
                  </div>
                  <div><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-800">Points détectés</h3><span className="rounded-full bg-[#E6EEF8] px-2.5 py-1 text-xs font-bold text-[#203D68]">{assistantDiagnostic.nombreAlertes}</span></div>
                    {assistantDiagnostic.alertes.length === 0 ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">Aucun problème détecté avec les règles de contrôle actuelles.</div> : <div className="space-y-2">{assistantDiagnostic.alertes.map((alerte,index) => <article key={index} className="rounded-xl border border-[#DCE6F2] bg-white p-4"><div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold text-slate-800">{alerte.titre}</p><span className={'shrink-0 rounded-full px-2 py-1 text-[10px] font-bold '+(alerte.niveau === 'HAUTE' ? 'bg-rose-50 text-rose-700' : alerte.niveau === 'MOYENNE' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700')}>{alerte.niveau}</span></div><p className="mt-2 text-xs leading-5 text-slate-600">{alerte.detail}</p><p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#2F5D93]">Module : {alerte.module}</p></article>)}</div>}
                  </div>
                  <p className="text-[11px] leading-5 text-slate-400">L’agent effectue une analyse en lecture seule. Les alertes sont des recommandations : aucune donnée métier n’est modifiée automatiquement.</p>
                </>}
              </div>}
              {assistantView === 'report' && <div className="space-y-4">{assistantReportLoading ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center text-sm text-slate-500">Préparation de votre rapport…</div> : assistantReportError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">{assistantReportError}<button type="button" onClick={async () => { setAssistantReportLoading(true); setAssistantReportError(''); try { setAssistantReport(await api('/api/assistant/rapport?jours=14')) } catch (error) { setAssistantReportError(error.message) } finally { setAssistantReportLoading(false) } }} className="ml-3 font-semibold underline">Réessayer</button></div> : assistantReport && <><div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#E6EEF8] p-4"><p className="text-xs font-medium text-[#2F5D93]">Opérations effectuées</p><p className="mt-1 text-2xl font-bold text-[#16294A]">{assistantReport.nombreActions}</p></div><div className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-medium text-sky-700">Période</p><p className="mt-1 text-2xl font-bold text-sky-950">{assistantReport.periodeJours} jours</p></div></div><p className="text-xs text-slate-500">Activités partagées entre les responsables de l’application.</p>{assistantReport.actions.length === 0 ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-7 text-center"><p className="font-semibold text-slate-800">Aucune activité enregistrée</p><p className="mt-1 text-sm text-slate-500">Les nouvelles opérations réalisées dans l’application apparaîtront ici.</p></div> : <div className="space-y-2">{assistantReport.actions.map((action, index) => <article key={index} className="rounded-xl border border-[#DCE6F2] bg-white p-3"><div className="flex items-center justify-between gap-3"><p className="text-sm font-semibold text-slate-800">{descriptionAction(action)}</p><time className="shrink-0 text-xs text-slate-500">{new Date(action.date).toLocaleString('fr-FR')}</time></div></article>)}</div>}</>}</div>}
              {assistantView === 'propositions' && <div className="space-y-4">
                <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-slate-800">Membres proposés en attente</p><p className="mt-1 text-xs text-slate-500">Le bot respecte l’ancienneté des promotions et l’historique d’hébergement.</p></div><button type="button" disabled={assistantPropositionsLoading} onClick={() => chargerPropositions(true)} className="shrink-0 rounded-xl border border-[#C9D8EA] bg-white px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-sky-50 disabled:opacity-50">{assistantPropositionsLoading ? 'Actualisation…' : 'Actualiser'}</button></div>
                {assistantPropositionsError && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{assistantPropositionsError}<button type="button" onClick={() => chargerPropositions(true)} className="ml-2 font-semibold underline">Réessayer</button></div>}
                {assistantPropositionsLoading ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center text-sm text-slate-500">Recherche des membres prioritaires…</div> : assistantPropositions.length === 0 ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center"><div className="mb-2 text-3xl">🤖</div><p className="font-semibold text-slate-800">Aucune proposition en attente</p><p className="mt-1 text-sm leading-6 text-slate-500">Aucune place éligible n’est actuellement disponible, ou tous les membres prioritaires ont déjà été proposés ou hébergés.</p></div> : <div className="space-y-3">{assistantPropositions.map((proposition, index) => <article key={proposition.id} className="rounded-2xl border border-[#DCE6F2] bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#2F5D93]">Proposition {index + 1}</span><h3 className="mt-2 font-bold text-slate-900">{proposition.membre}</h3><p className="mt-1 text-sm text-slate-600">Promotion : <strong>{proposition.promotion || 'Non renseignée'}</strong>{proposition.anneePromotion ? ' · ' + proposition.anneePromotion : ''}</p></div><span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">En attente</span></div><div className="mt-3 rounded-xl bg-slate-50 px-3 py-3 text-sm"><p className="font-semibold text-slate-800">{proposition.logement} · Chambre {proposition.chambre}</p><p className="mt-1 text-xs text-slate-500">Campagne : {proposition.campagne}</p></div><div className="mt-4 flex flex-wrap justify-end gap-2"><button type="button" disabled={assistantDecisionLoading === proposition.id} onClick={() => traiterProposition(proposition, 'refuser')} className="rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50">Refuser</button><button type="button" disabled={assistantDecisionLoading === proposition.id} onClick={() => traiterProposition(proposition, 'accepter')} className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50">{assistantDecisionLoading === proposition.id ? 'Traitement…' : 'Accepter et attribuer'}</button></div></article>)}</div>}
                <p className="text-[11px] leading-5 text-slate-400">L’acceptation crée une attribution réelle après vérification des règles habituelles. Le refus libère la place pour une nouvelle proposition.</p>
              </div>}
              {assistantView === 'improvement' && <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-3 text-2xl">💬</div><p className="text-sm font-semibold text-slate-800">Parlons de votre application !</p><p className="mt-2 text-sm leading-6 text-slate-600">Vous pouvez réfléchir à des améliorations concernant les attributions, les membres, les logements, les rapports ou l’expérience des responsables. Décrivez votre idée dans notre conversation pour que nous puissions l’étudier ensemble.</p><p className="mt-3 text-xs text-slate-500">Cette rubrique sert actuellement de point de départ à la discussion ; l’assistant ne génère pas encore de réponses automatiques dans l’application.</p></div>}
              {assistantView === 'availability' && <><div className="mb-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#E6EEF8] p-4"><p className="text-xs font-medium text-[#2F5D93]">Chambres disponibles</p><p className="mt-1 text-2xl font-bold text-[#16294A]">{chambresDisponibles.length}</p></div>
                <div className="rounded-2xl bg-emerald-50 p-4"><p className="text-xs font-medium text-emerald-700">Places libres au total</p><p className="mt-1 text-2xl font-bold text-emerald-950">{totalPlacesDisponibles}</p></div>
              </div>
              {chambresDisponibles.length === 0 ? <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center"><p className="font-semibold text-slate-800">Aucune chambre disponible</p><p className="mt-1 text-sm text-slate-500">Toutes les chambres sont occupées ou actuellement indisponibles.</p></div> : <div className="space-y-3">{chambresDisponibles.map((chambre) => <article key={chambre.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#DCE6F2] bg-white p-4"><div className="min-w-0"><p className="font-semibold text-slate-900">{chambre.logementNom} <span className="font-normal text-slate-500">({chambre.logementCode})</span></p><p className="mt-1 text-sm text-slate-500">{nomTypeChambre(chambre.typeChambre)}</p></div><span className="shrink-0 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">{chambre.placesDisponibles} place(s) libre(s)</span></article>)}</div>}
              </>}
            </div>
            <div className="flex items-center justify-between shrink-0 border-t border-[#DCE6F2] bg-white px-4 py-3 sm:px-6">{assistantView !== 'home' ? <button type="button" onClick={() => setAssistantView('home')} className="rounded-xl border border-[#C9D8EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#203D68] shadow-sm transition hover:border-[#2F5D93] hover:bg-[#EAF1F9]">← Retour</button> : <span /> }</div>
          </section>
        </div>
      )}
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r border-slate-200 bg-white pt-4 lg:flex">
        <div className="flex h-20 items-center gap-3 px-6">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white"><img src="/image_aesna.jpg" alt="Logo AESNA" className="h-full w-full rounded-full object-cover" /></div>
          <div><p className="font-bold tracking-tight">AESNA FIANARANTSOA</p><p className="text-xs text-slate-400">Gestion des logements</p></div>
        </div>
        <div className="px-4 pt-7"><p className="px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Espace de gestion</p>
          <nav className="mt-3 flex flex-col gap-1">
            {navigation.map((item) => (
              <button key={item.label} aria-current={active === item.label ? 'page' : undefined} onClick={() => { setActive(item.label); setModuleError(''); if (item.label === 'Accueil') refreshDashboard(); if (item.label === 'Logements') loadLogements(); if (item.label === 'Chambres') { loadChambres(); loadLogements(); } if (item.label === 'Campagnes') loadCampagnes(); if (item.label === 'Attributions' || item.label === 'Rapports') loadAttributions(); }} className={`sidebar-nav-link flex w-full items-center gap-3 rounded-[10px] px-3 text-left text-sm transition ${active === item.label ? 'is-active' : ''}`}>
                <span className="grid h-5 w-5 shrink-0 place-items-center">{item.icon === 'home' ? <img src={accueilIcon} alt="" className="sidebar-home-icon h-5 w-5 object-contain" /> : item.icon === 'partitution' ? <span aria-hidden="true" className="sidebar-partitution-icon h-[18px] w-[18px] shrink-0" style={{ maskImage: `url(${partitutionIcon})`, WebkitMaskImage: `url(${partitutionIcon})` }} /> : <NavigationIcon name={item.icon} />}</span><span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-subtle)] p-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">{googleProfile?.name || 'Administrateur'}</p>
              <p className="text-xs text-slate-500">{googleProfile?.email || 'Gestionnaire principal'}</p>
            </div>
            <button type="button" onClick={async () => { if (auth === 'google') { try { await api('/api/auth/logout', { method: 'POST' }) } catch { /* La session locale est fermée même si le serveur est indisponible. */ } } setAuth(''); setGoogleProfile(null); setActive('Accueil'); sessionStorage.removeItem('longement_active_page'); }} aria-label="Se déconnecter" title="Se déconnecter" className="sidebar-logout-button grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]">
              <img src={logoutIcon} alt="" className="sidebar-logout-icon h-5 w-5 object-contain opacity-85 transition duration-150 hover:scale-105 hover:opacity-100" />
            </button>
          </div>
        </div>
      </aside>

      <button type="button" onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} className="theme-toggle fixed right-5 top-5 z-30 grid h-11 w-11 place-items-center rounded-full border shadow-md" aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'} title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}>
        <img src={theme === 'dark' ? sunIcon : moonIcon} alt="" className="h-5 w-5 object-contain" />
      </button>
      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-9">
          {notice && <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-200 bg-[var(--bg-subtle)] px-4 py-3 text-sm text-slate-700"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Fermer" className="text-slate-500 hover:text-slate-800">×</button></div>}
          {active === 'Responsables' ? (
            <>
              <PageHero breadcrumb="Administration / Responsables" title="Gestion des responsables" subtitle="Invitez de nouveaux responsables à accéder à l’application AESNA." />
              <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div><h3 className="font-bold text-slate-900">Inviter un responsable</h3><p className="mt-1 max-w-2xl text-sm text-slate-500">Générez un lien sécurisé sans saisir d’adresse e-mail. Le lien est valable 24 heures et ne peut être utilisé qu’une seule fois.</p></div>
                  <button type="button" disabled={invitationLoading} onClick={creerInvitation} className="rounded-xl bg-[var(--navy)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50">{invitationLoading ? 'Génération…' : '+ Générer un lien'}</button>
                </div>
                {invitationError && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{invitationError}</p>}
                {invitationUrl && <div className="invitation-result mt-5 rounded-xl border border-blue-100 bg-transparent p-4">
                  <p style={theme === 'dark' ? { color: '#FFFFFF' } : undefined} className="text-sm font-semibold text-blue-900">Lien d’invitation créé</p>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row"><input readOnly value={invitationUrl} className="min-w-0 flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm text-slate-700" /><button type="button" onClick={() => navigator.clipboard.writeText(invitationUrl).then(() => setNotice('Lien d’invitation copié.')).catch(() => setInvitationError('Impossible de copier le lien.'))} className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-800">Copier le lien</button></div>
                  <p style={theme === 'dark' ? { color: '#FFFFFF' } : undefined} className="mt-2 text-xs text-blue-800">Expiration : {new Date(invitationExpiry).toLocaleString('fr-FR')}</p>
                  <p style={theme === 'dark' ? { color: '#FFFFFF' } : undefined} className="mt-1 text-xs text-blue-800">Transmettez ce lien uniquement au responsable concerné. Il sera inutilisable après sa première inscription.</p>
                </div>}
              </section>
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                  <div><h3 className="font-bold text-slate-900">Responsables autorisés</h3><p className="mt-1 text-xs text-slate-500">{responsables.length} compte(s) ayant accès à l’application.</p></div>
                  <button type="button" onClick={chargerResponsables} disabled={responsablesLoading} className="action-icon-button disabled:opacity-50" title="Actualiser" aria-label="Actualiser">{responsablesLoading ? 'Chargement…' : <img src={actualiserIcon} alt="" className="action-icon" />}</button>
                </div>
                {responsablesError && <p role="alert" className="m-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{responsablesError}</p>}
                {responsablesLoading ? <p className="p-8 text-center text-sm text-slate-500">Chargement des responsables…</p> : responsables.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucun responsable enregistré pour le moment.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Nom</th><th className="px-5 py-3">Adresse e-mail</th><th className="px-5 py-3">Date d’ajout</th><th className="px-5 py-3">Statut</th></tr></thead><tbody className="divide-y divide-slate-100">{responsables.map((r) => <tr key={r.id}><td className="px-5 py-4 font-semibold text-slate-800">{r.nom || 'Nom non renseigné'}</td><td className="px-5 py-4 text-slate-600">{r.email}</td><td className="px-5 py-4 text-slate-500">{r.dateAjout ? new Date(r.dateAjout).toLocaleDateString('fr-FR') : '—'}</td><td className="px-5 py-4"><span className={`status-badge ${r.actif ? 'status-success' : 'status-muted'}`}>{r.actif ? 'Actif' : 'Désactivé'}</span></td></tr>)}</tbody></table></div>}
              </section>
            </>
          ) : active === 'Membres' ? (
            <>
              <PageHero breadcrumb="Administration / Membres" title="Gestion des membres" subtitle="Gérez les membres de l'association et leur statut." action={<button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm); setFormError(''); }} className="page-hero-button">{showForm ? 'Fermer le formulaire' : '+ Ajouter un membre'}</button>} />
              {showForm && <form onSubmit={handleSave} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-900">{editingId ? 'Modifier le membre' : 'Nouvelle inscription'}</h3>
                <p className="mt-1 text-xs text-slate-500">Renseignez les informations personnelles et le numéro d’étudiant.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">Nom<input required maxLength="80" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Prénom<input required maxLength="100" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Téléphone<input required maxLength="25" value={form.numeroTelephone} onChange={(e) => setForm({ ...form, numeroTelephone: e.target.value })} placeholder="+261..." className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Numéro CIN (12 chiffres)<input required maxLength="12" inputMode="numeric" pattern="[0-9]{12}" value={form.numeroCin} onChange={(e) => setForm({ ...form, numeroCin: e.target.value.replace(/\D/g, '').slice(0, 12) })} placeholder="123456789012" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Numéro d’étudiant<input required maxLength="40" value={form.numeroEtudiant} onChange={(e) => setForm({ ...form, numeroEtudiant: e.target.value })} placeholder="Ex. ETU-2026-001" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Filière<input required maxLength="120" value={form.filiere} onChange={(e) => setForm({ ...form, filiere: e.target.value })} placeholder="Ex. DASI" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>
                  <label className="text-sm font-medium text-slate-700">Promotion<select required value={form.promotion} onChange={(e) => { const promotion = e.target.value; setForm({ ...form, promotion, promotionAutre: promotion === 'Autre' ? form.promotionAutre : '', anneePromotion: promotion === 'Autre' ? '' : (promotionAnnees[promotion] || members.find((m) => m.promotion === promotion)?.anneePromotion || '') }) }} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]"><option value="">Choisir une promotion</option>{[...new Set([...promotions, ...members.map((m) => m.promotion).filter((p) => p && !promotionAnnees[p])])].map((promotion) => <option key={promotion} value={promotion} translate="no" className="notranslate">{promotion}</option>)}<option value="Autre">Autre</option></select></label>
                  {form.promotion === 'Autre' && <label className="text-sm font-medium text-slate-700">Nom de la nouvelle promotion<input required maxLength="80" value={form.promotionAutre} onChange={(e) => setForm({ ...form, promotionAutre: e.target.value })} placeholder="Ex. Aigle" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]" /></label>}
                  <label className="text-sm font-medium text-slate-700">Année de promotion<input required maxLength="9" pattern="[0-9]{4}-[0-9]{4}" title="Format attendu : 2024-2025" value={form.anneePromotion} readOnly={form.promotion !== 'Autre' && !!(promotionAnnees[form.promotion] || members.find((m) => m.promotion === form.promotion)?.anneePromotion)} onChange={(e) => setForm({ ...form, anneePromotion: e.target.value.replace(/[^0-9-]/g, '').slice(0, 9) })} placeholder="Ex. 2024-2025" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] read-only:bg-slate-50" /></label>
                </div>
                {formError && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{formError}</p>}
                <div className="mt-5 flex justify-end"><button className="rounded-xl bg-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--navy)]">{editingId ? 'Enregistrer les modifications' : 'Enregistrer le membre'}</button></div>
              </form>}
              {documentMember && <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-slate-900">Signature de {documentMember.nom} {documentMember.prenom}</h3><p className="mt-1 text-xs text-slate-500">Image JPG ou PNG, 2 Mo maximum. Le numéro d’étudiant est saisi dans le formulaire du membre.</p></div><button onClick={() => { setDocumentMember(null); setSignatureFile(null); }} className="rounded-lg px-3 py-1 text-sm text-slate-500 hover:bg-slate-100">Fermer</button></div>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">Dessiner la signature</p>
                    <p className="mt-1 text-xs text-slate-500">Signez dans la zone avec la souris ou votre doigt.</p>
                    <canvas ref={signatureCanvasRef} width="900" height="260" onPointerDown={signaturePointerDown} onPointerMove={signaturePointerMove} onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)} onPointerCancel={(e) => e.currentTarget.releasePointerCapture(e.pointerId)} className="mt-3 block h-40 w-full touch-none rounded-lg border border-dashed border-slate-300 bg-white" aria-label="Zone de dessin de la signature" />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button type="button" onClick={clearSignatureCanvas} className="signature-clear-button rounded-lg border px-3 py-2 text-xs font-semibold">Effacer</button>
                      <button type="button" disabled={!signatureDessinee || documentLoading} onClick={saveDrawnSignature} className="rounded-lg bg-[var(--navy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--navy)] disabled:opacity-40">{documentLoading ? 'Enregistrement...' : 'Enregistrer la signature'}</button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">Importer une signature</p>
                    <p className="mt-1 text-xs text-slate-500">Formats JPG ou PNG, 2 Mo maximum.</p>
                    <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" onChange={(e) => setSignatureFile(e.target.files?.[0] || null)} className="mt-3 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-50 file:px-3 file:py-2 file:font-semibold file:text-slate-700" />
                    <button disabled={!signatureFile || documentLoading} onClick={uploadSignature} className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40">{documentLoading ? 'Envoi...' : 'Envoyer la signature'}</button>
                  </div>
                </div>
              </section>}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"><div><h3 className="font-bold text-slate-900">Liste des membres</h3><p className="mt-1 text-xs text-slate-400">{members.length} membre(s) enregistré(s)</p></div><button onClick={loadMembers} className="action-icon-button" title="Actualiser" aria-label="Actualiser"><img src={actualiserIcon} alt="" className="action-icon" /></button></div>
                {loading ? <p className="p-8 text-center text-sm text-slate-500">Chargement...</p> : members.length === 0 ? <div className="px-5 py-14 text-center"><p className="font-semibold text-slate-700">Aucun membre enregistré</p><p className="mt-1 text-sm text-slate-400">Utilisez « Ajouter un membre » pour commencer.</p></div> : <div className="campaign-table-scroll" role="region" aria-label="Liste des membres, tableau défilant horizontalement" tabIndex={0}><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Membre</th><th className="px-5 py-3">Téléphone</th><th className="px-5 py-3">CIN</th><th className="px-5 py-3">N° étudiant</th><th className="px-5 py-3">Filière</th><th className="px-5 py-3">Promotion</th><th className="px-5 py-3">Année de promotion</th><th className="px-5 py-3">Inscription</th><th className="px-5 py-3">Statut</th><th className="px-5 py-3">Documents</th><th className="action-column px-5 py-3">Action</th></tr></thead><tbody className="divide-y divide-slate-100">{membresParPromotion.flatMap((g) => [<tr key={'promo-'+g.key} className="bg-slate-50/80"><td colSpan={11} className="px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-700"><span translate="no" className={'promotion-badge notranslate ' + promotionBadgeClass(g.promotion)}>{g.promotion}</span><span className="ml-2 font-semibold text-slate-600">{g.anneePromotion}</span><span className="ml-2 text-slate-500">{g.liste.length} membre(s)</span></td></tr>, ...g.liste.map((member) => <tr key={member.id} className="hover:bg-slate-50/80"><td className="px-5 py-4 font-semibold text-slate-800">{member.nom} {member.prenom}</td><td className="px-5 py-4 text-slate-600">{member.numeroTelephone}</td><td className="px-5 py-4 font-mono text-xs text-slate-600">{member.numeroCin}</td><td className="px-5 py-4 font-mono text-xs text-slate-600">{member.numeroEtudiant || '—'}</td><td className="px-5 py-4 text-slate-600">{member.filiere || '—'}</td><td className="px-5 py-4"><span translate="no" className={'promotion-badge notranslate ' + promotionBadgeClass(member.promotion)}>{member.promotion || 'À renseigner'}</span></td><td className="px-5 py-4 text-slate-600">{member.anneePromotion || '—'}</td><td className="px-5 py-4 text-slate-500">{member.dateInscription}</td><td className="px-5 py-4"><span className={`status-badge ${member.statut === 'ACTIF' ? 'status-success' : 'status-muted'}`}>{member.statut}</span></td><td className="px-5 py-4 text-xs"><span className={member.signatureFournie ? 'text-slate-700' : 'text-slate-400'}>Signature {member.signatureFournie ? '✓' : '—'}</span></td><td className="action-column px-5 py-4"><div className="member-actions"><button type="button" onClick={() => { setDocumentMember(member); setSignatureFile(null); }} className="member-action-button" title="Documents" aria-label="Documents"><span aria-hidden="true" className="member-document-icon" style={{ maskImage: `url(${documentIcon})`, WebkitMaskImage: `url(${documentIcon})` }} /></button><button type="button" onClick={() => { setEditingId(member.id); setForm({ nom: member.nom, prenom: member.prenom, numeroTelephone: member.numeroTelephone, numeroCin: member.numeroCin, numeroEtudiant: member.numeroEtudiant || '', filiere: member.filiere || '', promotion: (promotions.includes(member.promotion) || (member.promotion && promotionAnnees[member.promotion])) ? member.promotion : 'Autre', promotionAutre: promotionAnnees[member.promotion] ? '' : (member.promotion || ''), anneePromotion: promotionAnnees[member.promotion] || member.anneePromotion || '' }); setShowForm(true); setFormError(''); }} className="member-action-button"><img src={modifierIcon} alt="Modifier" title="Modifier" className="action-icon" /></button>{member.statut === 'ACTIF' ? <button type="button" onClick={() => archiveMember(member.id)} className="member-action-button member-action-archive" title="Archiver" aria-label="Archiver"><img src={archivesIcon} alt="" className="action-icon" /></button> : <button type="button" onClick={() => desarchiverMember(member)} className="member-action-button" title="Désarchiver" aria-label="Désarchiver"><img src={reactiverIcon} alt="Désarchiver" className="action-icon" /></button>}</div></td></tr>)])}</tbody></table></div>}
              </section>
            </>
          ) : active === 'Accueil' ? (
            <>
              <section className="dashboard-hero mb-7 flex min-h-[210px] items-center justify-between gap-6 rounded-[24px] border-0 p-6 text-white shadow-[0_10px_30px_rgba(22,41,74,0.16)] sm:p-10">
                <div className="dashboard-hero-content relative z-10 min-w-0 flex-1">
                  <p className="text-sm font-semibold tracking-wide text-white/80">{todayLabel}</p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">Bonjour, {googleProfile?.name?.trim().split(/\s+/)[0] || nomResponsable}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85">Bienvenue sur votre espace de pilotage. Retrouvez ici la situation globale des membres, des logements, des chambres et des attributions de l'association.</p>
                </div>
                <div className="dashboard-hero-image-wrap" aria-hidden="true">
                  <img src={vanilleImage} alt="" className="dashboard-hero-image" />
                </div>
              </section>

              {moduleError && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}

              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div><h3 className="text-lg font-bold text-slate-900">Vue d'ensemble</h3><p className="mt-1 text-sm text-slate-500">Indicateurs clés de la plateforme</p></div>
                <p className="text-xs text-slate-400">Données actualisées à l'ouverture de l'accueil</p>
              </div>
              <section className="dashboard-stats-grid">
                <StatCard
                  label="Membres inscrits"
                  value={members.length}
                  icon="users"
                  hint={`${activeMembers} membres actifs`}
                />
                <StatCard
                  label="Membres hébergés"
                  value={rapportOccupation.heberges.length}
                  icon="user-check"
                  badge={members.length > 0 ? `${Math.round((rapportOccupation.heberges.length / members.length) * 100)} %` : null}
                  badgeTone={members.length > 0 && (rapportOccupation.heberges.length / members.length) * 100 < 50 ? 'attention' : 'positive'}
                  hint="avec attribution active"
                />
                <StatCard
                  label="Membres non hébergés"
                  value={rapportOccupation.nonHeberges.length}
                  icon="users"
                  hint="membres actifs sans attribution"
                />
                <StatCard
                  label="Logements"
                  value={logements.length}
                  icon="home"
                  hint={`${logements.filter((l) => l.statut === 'ACTIF').length} logements actifs`}
                />
                <StatCard
                  label="Chambres"
                  value={chambres.length}
                  icon="door"
                  badge={rapportOccupation.aClassifier}
                  badgeTone={rapportOccupation.aClassifier > 0 ? 'attention' : 'neutral'}
                  hint="à classifier"
                />
                <StatCard
                  label="Places disponibles"
                  value={rapportOccupation.placesLibres}
                  icon="home"
                  hint={`${rapportOccupation.placesOccupees} place(s) occupée(s)`}
                />
              </section>

              <section className="mt-6 grid gap-5 xl:grid-cols-2">
                <article className="dashboard-overview-card">
                  <div className="flex items-start justify-between gap-3">
                    <div><h3 className="font-bold text-slate-900">Répartition des logements</h3><p className="mt-1 text-xs text-slate-500">Capacité et occupation par type</p></div>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-white">⌂</span>
                  </div>
                  <div className="mt-5 space-y-5">
                    {statistiquesLogements.map((row) => (
                      <div key={row.type}>
                        <div className="flex items-center justify-between gap-3">
                          <div><p className="text-sm font-semibold text-slate-800">{row.type}</p><p className="mt-0.5 text-xs text-slate-500">{row.logements} logement(s) · {row.chambres} chambre(s)</p></div>
                          <div className="text-right"><p className="text-lg font-bold tabular-nums text-slate-900">{row.taux}%</p><p className="text-[11px] text-slate-500">occupation</p></div>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[var(--primary)]" style={{width: row.taux + '%'}} /></div>
                        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-500"><span>{row.occupes} place(s) occupée(s) / {row.capacite}</span><span>{row.libres} disponible(s)</span></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                    <div><p className="text-[11px] text-slate-500">Logements</p><p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{logements.length}</p></div>
                    <div><p className="text-[11px] text-slate-500">Capacité</p><p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{rapportOccupation.capaciteTotale}</p></div>
                    <div><p className="text-[11px] text-slate-500">Disponibles</p><p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{rapportOccupation.placesLibres}</p></div>
                  </div>
                </article>

                <article className="dashboard-overview-card">
                  <div className="flex items-start justify-between gap-3">
                    <div><h3 className="font-bold text-slate-900">Membres par promotion</h3><p className="mt-1 text-xs text-slate-500">Effectif et situation d'hébergement</p></div>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-white">♙</span>
                  </div>
                  {statistiquesPromotions.length === 0 ? <p className="mt-6 text-sm text-slate-500">Aucun membre enregistré.</p> : <div className="mt-5 space-y-4">
                    {statistiquesPromotions.map((row) => {
                      const part = row.total ? Math.round(row.heberges / row.total * 100) : 0
                      return <div key={row.key}>
                        <div className="flex items-center justify-between gap-3"><p className="min-w-0 truncate text-sm font-semibold text-slate-800">{row.promotion} <span className="font-normal text-slate-500">({row.anneePromotion})</span></p><p className="shrink-0 text-sm font-bold tabular-nums text-slate-900">{row.total} <span className="text-xs font-normal text-slate-500">membre(s)</span></p></div>
                        <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-500" style={{width: part + '%'}} /><div className="bg-rose-300" style={{width: (row.total ? row.nonHeberges / row.total * 100 : 0) + '%'}} /></div>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs"><span className="text-emerald-700">{row.heberges} hébergé(s)</span><span className="text-rose-700">{row.nonHeberges} non hébergé(s)</span><span className="text-slate-500">{row.actifs} actif(s)</span></div>
                      </div>
                    })}
                  </div>}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                    <div><p className="text-[11px] text-slate-500">Inscrits</p><p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{members.length}</p></div>
                    <div><p className="text-[11px] text-slate-500">Hébergés</p><p className="mt-1 text-lg font-bold text-emerald-700 tabular-nums">{rapportOccupation.heberges.length}</p></div>
                    <div><p className="text-[11px] text-slate-500">Non hébergés</p><p className="mt-1 text-lg font-bold text-rose-700 tabular-nums">{rapportOccupation.nonHeberges.length}</p></div>
                  </div>
                </article>
              </section>

              <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
                <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-bold text-slate-900">Occupation des logements</h3><p className="mt-1 text-xs text-slate-500">Capacité des chambres classifiées pour AESNA</p></div><p className="text-2xl font-bold text-[var(--primary)]">{rapportOccupation.taux}%</p></div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--blue-accent)] transition-[width] duration-700" style={{ width: rapportOccupation.taux + '%' }} /></div>
                  <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500"><span>{rapportOccupation.placesOccupees} place(s) occupée(s)</span><span>{rapportOccupation.placesLibres} place(s) libre(s)</span></div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Chambres occupées</p><p className="mt-1 text-xl font-bold text-slate-800">{rapportOccupation.chambresOccupees}</p></div>
                    <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Chambres sans occupant</p><p className="mt-1 text-xl font-bold text-slate-800">{rapportOccupation.chambresLibres}</p></div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <h3 className="font-bold text-slate-900">Campagnes</h3><p className="mt-1 text-xs text-slate-500">État des campagnes de logement</p>
                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3"><span className="text-sm text-emerald-800">En cours</span><strong className="text-lg text-emerald-800">{campagnes.filter((c) => c.statut === 'EN_COURS').length}</strong></div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="text-sm text-slate-600">En préparation</span><strong className="text-lg text-slate-800">{campagnes.filter((c) => c.statut === 'BROUILLON').length}</strong></div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="text-sm text-slate-600">Clôturées</span><strong className="text-lg text-slate-800">{campagnes.filter((c) => c.statut === 'CLOTUREE').length}</strong></div>
                  </div>
                  <button onClick={() => { setActive('Campagnes'); loadCampagnes(); }} className="mt-4 text-sm font-semibold text-[var(--primary)] hover:underline">Consulter les campagnes →</button>
                </article>
              </section>

              <section className="mt-6 grid gap-5 xl:grid-cols-2">
                <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-100 px-5 py-4"><h3 className="font-bold text-slate-900">Dernières attributions</h3><p className="mt-1 text-xs text-slate-500">Les cinq dernières opérations enregistrées</p></div>
                  {attributions.length === 0 ? <p className="p-6 text-sm text-slate-500">Aucune attribution enregistrée pour le moment.</p> : <div className="divide-y divide-slate-100">{[...attributions].sort((a, b) => new Date(b.dateAttribution || 0) - new Date(a.dateAttribution || 0)).slice(0, 5).map((a) => <div key={a.id} className="flex items-center justify-between gap-3 px-5 py-3.5"><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{a.membre}</p><p className="mt-1 truncate text-xs text-slate-500">{a.logement} ({a.codeLogement}) · Chambre {a.chambre}</p></div><div className="shrink-0 text-right"><span className={'rounded-full px-2 py-1 text-[10px] font-semibold ' + (a.statut === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500')}>{a.statut === 'ACTIVE' ? 'Active' : a.statut === 'ANNULEE' ? 'Annulée' : 'Terminée'}</span><p className="mt-1 text-[11px] text-slate-400">{a.dateAttribution || 'Date non renseignée'}</p></div></div>)}</div>}
                  <div className="border-t border-slate-100 px-5 py-3"><button onClick={() => { setActive('Attributions'); loadAttributions(); }} className="dashboard-attributions-link text-sm font-semibold text-[var(--primary)] hover:underline">Voir toutes les attributions →</button></div>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-900">Points à surveiller</h3><p className="mt-1 text-xs text-slate-500">Éléments nécessitant éventuellement une action</p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3"><span className="text-sm text-rose-800">Membres actifs non hébergés</span><strong className="text-lg text-rose-800">{rapportOccupation.nonHeberges.length}</strong></div>
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3"><span className="text-sm text-amber-800">Chambres à classifier</span><strong className="text-lg text-amber-800">{rapportOccupation.aClassifier}</strong></div>
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"><span className="text-sm text-slate-700">Logements sans chambre</span><strong className="text-lg text-slate-800">{logements.filter((l) => !chambres.some((c) => Number(c.logementId) === Number(l.id))).length}</strong></div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-400">Les alertes sont calculées automatiquement à partir des informations enregistrées.</p>
                </article>
              </section>


            </>
          ) : active === 'Logements' ? (
            <>
              <PageHero breadcrumb="Administration / Logements" title="Gestion des logements" subtitle="Enregistrez vos bâtiments et suivez leurs codes." action={<button onClick={() => { setShowLogementForm(!showLogementForm); setEditingLogementId(null); setLogementForm(emptyLogement); setModuleError(''); }} className="page-hero-button">+ Ajouter un logement</button>} />
              {moduleError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}
              {showLogementForm && <form onSubmit={saveLogement} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold">{editingLogementId ? 'Modifier le logement' : 'Nouveau logement'}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">Nom du logement<input required maxLength="255" value={logementForm.adresse} onChange={(e) => setLogementForm({ ...logementForm, adresse: e.target.value })} placeholder="Ex. Préfat ou Bâtiment A" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="text-sm font-medium">Code du logement<input required maxLength="30" pattern="[A-Za-z]+-[0-9]+" title="Format attendu : O-10, J-05 ou G-03" value={logementForm.code} onChange={(e) => setLogementForm({ ...logementForm, code: e.target.value.toUpperCase() })} placeholder="Ex. O-10" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="text-sm font-medium sm:col-span-2">Description<textarea maxLength="1000" rows="3" value={logementForm.description} onChange={(e) => setLogementForm({ ...logementForm, description: e.target.value })} placeholder="Informations complémentaires..." className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                </div>
                <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setShowLogementForm(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Annuler</button><button className="rounded-xl bg-[var(--navy)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--navy)]">Enregistrer</button></div>
              </form>}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b px-5 py-4"><div><h3 className="font-bold">Liste des logements</h3><p className="mt-1 text-xs text-slate-400">{logements.length} logement(s)</p></div><button onClick={loadLogements} className="action-icon-button" title="Actualiser" aria-label="Actualiser"><img src={actualiserIcon} alt="" className="action-icon" /></button></div>
                {logements.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucun logement enregistré. Ajoutez votre premier logement.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Nom du logement</th><th className="px-5 py-3">Code</th><th className="px-5 py-3">Chambres</th><th className="px-5 py-3">Statut</th><th className="action-column px-5 py-3">Actions</th></tr></thead><tbody className="divide-y">{logements.map((l) => <tr key={l.id}><td className="px-5 py-4 font-semibold">{l.adresse}</td><td className="px-5 py-4 text-slate-600">{l.code}</td><td className="px-5 py-4">{l.nombreChambres}</td><td className="px-5 py-4"><span className={`status-badge ${l.statut === 'ACTIF' ? 'status-success' : 'status-muted'}`}>{l.statut}</span></td><td className="action-column px-5 py-4"><div className="flex items-center justify-center gap-8"><button onClick={() => { setEditingLogementId(l.id); setLogementForm({ code: l.code, adresse: l.adresse, description: l.description || '' }); setShowLogementForm(true); }} className="text-xs font-semibold text-slate-700 hover:text-slate-950 action-icon-button"><img src={modifierIcon} alt="Modifier" title="Modifier" className="action-icon" /></button><button type="button" onClick={() => toggleLogement(l)} aria-label={l.statut === 'ACTIF' ? 'Désactiver' : 'Activer'} title={l.statut === 'ACTIF' ? 'Désactiver' : 'Activer'} className={l.statut === 'ACTIF' ? 'action-icon-button' : 'text-xs font-semibold text-slate-600 hover:text-slate-900'}>{l.statut === 'ACTIF' ? <img src={desactiverIcon} alt="Désactiver" title="Désactiver" className="action-icon" /> : 'Activer'}</button></div></td></tr>)}</tbody></table></div>}
              </section>
            </>
          ) : active === 'Chambres' ? (
            <>
              <PageHero breadcrumb="Administration / Chambres" title="Gestion des chambres" subtitle="Définissez les chambres et suivez leurs capacités d'accueil." action={<button disabled={!logements.some((l) => l.statut === 'ACTIF')} onClick={() => { setShowChambreForm(!showChambreForm); setEditingChambreId(null); setChambreForm(emptyChambre); setChambreLogementType(''); setChambreCodes([]); setCodesError(''); setCodeSearch(''); setCodeMenuOpen(false); setModuleError(''); }} className="page-hero-button disabled:cursor-not-allowed disabled:opacity-50">+ Ajouter une chambre</button>} />
              {moduleError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}
              {showChambreForm && <form onSubmit={saveChambre} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold">{editingChambreId ? 'Modifier la chambre' : 'Nouvelle chambre'}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">Logement (type)
                    <select required value={chambreLogementType} onChange={(e) => choisirTypeLogement(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5">
                      <option value="">Choisir un type de logement</option>
                      {[...new Set(logements.filter((l) => l.statut === 'ACTIF').map((l) => l.adresse.toLowerCase().includes('préfat') || l.adresse.toLowerCase().includes('prefat') ? 'Préfat' : 'Bâtiment'))].sort((a, b) => a.localeCompare(b, 'fr')).map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </label>
                  <div className="relative text-sm font-medium">
                    <label htmlFor="chambre-code-search">Numéro de chambre</label>
                    <input id="chambre-code-search" type="text" autoComplete="off" role="combobox" aria-expanded={codeMenuOpen} aria-controls="chambre-code-options"
                      disabled={!chambreLogementType || codesLoading || chambreCodes.length === 0}
                      value={codeSearch}
                      onChange={(e) => { setCodeSearch(e.target.value.toUpperCase()); setCodeMenuOpen(true); if (chambreForm.numero !== e.target.value.toUpperCase()) setChambreForm((current) => ({ ...current, numero: '', logementId: '' })); }}
                      onFocus={() => { setCodeMenuOpen(true); setCodeSearch('') }}
                      onBlur={() => window.setTimeout(() => { setCodeMenuOpen(false); setCodeSearch(chambreForm.numero) }, 120)}
                      placeholder={!chambreLogementType ? "Choisissez d'abord un type de logement" : codesLoading ? 'Chargement des codes...' : 'Rechercher un code (ex. D-01)'}
                      className="chambre-code-input mt-2 w-full rounded-xl border px-3 py-2.5" />
                    {codeMenuOpen && chambreLogementType && !codesLoading && chambreCodes.length > 0 && <div id="chambre-code-options" role="listbox" className="chambre-code-menu absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border shadow-xl">
                      {chambreCodes.filter((item) => item.code.toUpperCase().includes(codeSearch.toUpperCase())).map((item) => <button type="button" role="option" aria-selected={String(item.id) === String(chambreForm.logementId)} key={item.id} onMouseDown={(event) => event.preventDefault()} onClick={() => choisirCodeLogement(item)} className="chambre-code-option flex w-full items-center justify-between px-3 py-2.5 text-left">
                        <span>{item.code}</span>
                      </button>)}
                      {chambreCodes.filter((item) => item.code.toUpperCase().includes(codeSearch.toUpperCase())).length === 0 && <p className="px-3 py-2.5 text-xs opacity-70">Aucun code correspondant.</p>}
                    </div>}
                    {codesLoading && <p className="mt-1 text-xs font-normal text-slate-400">Chargement des codes...</p>}
                    {codesError && <p role="alert" className="mt-1 text-xs font-normal text-red-500">{codesError} <button type="button" className="underline" onClick={() => loadCodesLogement(chambreLogementType)}>Réessayer</button></p>}
                    {chambreLogementType && !codesLoading && !codesError && chambreCodes.length === 0 && <p className="mt-1 text-xs font-normal text-slate-500">Aucun logement de ce type. Créez-en un dans le module Logements.</p>}
                    {chambreForm.logementId && chambreForm.numero && <p className="mt-1 text-xs font-normal text-slate-500">Logement : {chambreLogementType} {chambreForm.numero}</p>}
                  </div>
                  <label className="text-sm font-medium">Type / partie AESNA<select required value={chambreForm.typeChambre || ''} onChange={(e) => setChambreForm({ ...chambreForm, typeChambre: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5"><option value="">Choisir une partie</option>{(chambreLogementType === 'Préfat' || logements.find((l) => String(l.id) === String(chambreForm.logementId))?.adresse?.toLowerCase().includes('préfat') || logements.find((l) => String(l.id) === String(chambreForm.logementId))?.adresse?.toLowerCase().includes('prefat') ? ((chambreForm.numero || '').toUpperCase() === 'H-09' ? [['PREFAT_PORT1','Préfat — Port 1 (4 personnes)']] : (chambreForm.numero || '').toUpperCase() === 'G-02' ? [['PREFAT_PORT1','Préfat — Port 1 (4 personnes)'],['AIGLE_PORT4','Préfat — Aigle Port 4 (2 personnes)']] : (chambreForm.numero || '').toUpperCase() === 'F-06' ? [['AIGLE_PORT4','Préfat — Aigle Port 4 (2 personnes)']] : (chambreForm.numero || '').toUpperCase() === 'F-012' ? [['PREFAT_PORT3','Préfat — Port 3 (4 personnes)'],['AIGLE_PORT4','Préfat — Aigle Port 4 (2 personnes)'],['AIGLE_PORT5','Préfat — Aigle Port 5 (2 personnes)']] : [['PREFAT_PORT1','Préfat — Port 1 (4 personnes)'],['PREFAT_PORT2','Préfat — Port 2 (4 personnes)'],['PREFAT_PORT3','Préfat — Port 3 (4 personnes)'],['AIGLE_PORT4','Préfat — Aigle Port 4 (2 personnes)'],['AIGLE_PORT5','Préfat — Aigle Port 5 (2 personnes)'],['PIGEON','Préfat — Pigeon (1 personne)']]) : [['BATIMENT_DEMI','Bâtiment — Demi-chambre AESNA (4 personnes)'],['BATIMENT_COMPLETE','Bâtiment — Chambre complète (8 personnes)']]).map(([value,label]) => <option key={value} value={value}>{label}</option>)}{chambreForm.typeChambre === 'PREFAT_BAS' && <option value="PREFAT_BAS" disabled>Ancienne répartition (historique)</option>}{chambreForm.typeChambre === 'AIGLE' && <option value="AIGLE" disabled>Ancienne chambre Aigle (historique)</option>}</select></label>
                  <label className="text-sm font-medium">État<select value={chambreForm.statut} onChange={(e) => setChambreForm({ ...chambreForm, statut: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5"><option value="DISPONIBLE">Disponible</option><option value="INDISPONIBLE">Indisponible</option><option value="MAINTENANCE">En maintenance</option></select></label>
                  <label className="text-sm font-medium sm:col-span-2">Description<textarea rows="2" maxLength="500" value={chambreForm.description} onChange={(e) => setChambreForm({ ...chambreForm, description: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                </div>
                <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setShowChambreForm(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Annuler</button><button disabled={!chambreLogementType || !chambreForm.logementId || !chambreForm.numero || codesLoading} className="rounded-xl bg-[var(--navy)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--navy)] disabled:cursor-not-allowed disabled:opacity-50">Enregistrer</button></div>
              </form>}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b px-5 py-4"><div><h3 className="font-bold">Liste des chambres</h3><p className="mt-1 text-xs text-slate-400">{chambres.length} chambre(s)</p></div><button onClick={loadChambres} className="action-icon-button" title="Actualiser" aria-label="Actualiser"><img src={actualiserIcon} alt="" className="action-icon" /></button></div>
                {chambres.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucune chambre enregistrée. Ajoutez d'abord un logement, puis ses chambres.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Nom du logement</th><th className="px-5 py-3">Code</th><th className="px-5 py-3">Partie AESNA</th><th className="px-5 py-3">Places disponibles</th><th className="px-5 py-3">État</th><th className="action-column px-5 py-3">Actions</th></tr></thead><tbody className="divide-y">{chambres.map((c) => <tr key={c.id}><td className="px-5 py-4">{c.logementNom}</td><td className="px-5 py-4 text-slate-600">{c.logementCode}</td><td className="px-5 py-4 font-semibold">{({ BATIMENT_DEMI: 'Demi-chambre', BATIMENT_COMPLETE: 'Chambre complète', PREFAT_PORT1: 'Préfat — Port 1', PREFAT_PORT2: 'Préfat — Port 2', PREFAT_PORT3: 'Préfat — Port 3', AIGLE_PORT4: 'Aigle — Port 4', AIGLE_PORT5: 'Aigle — Port 5', PIGEON: 'Pigeon', PREFAT_BAS: 'Ancienne répartition (historique)', AIGLE: 'Ancienne chambre Aigle (historique)' })[c.typeChambre] || 'À définir'}</td><td className="px-5 py-4"><span className={c.typeChambre ? "font-semibold text-slate-700" : "font-medium text-slate-500"}>{c.typeChambre ? c.placesDisponibles + ' / ' + c.capacite : 'À définir'}</span>{c.typeChambre && <span className="ml-1 text-xs text-slate-400">libres</span>}</td><td className="px-5 py-4"><span className={`status-badge ${c.statut === 'DISPONIBLE' ? 'status-success' : c.statut === 'MAINTENANCE' ? 'status-warning' : 'status-error'}`}>{c.statut === 'DISPONIBLE' ? 'Disponible' : c.statut === 'MAINTENANCE' ? 'Maintenance' : 'Indisponible'}</span></td><td className="action-column px-5 py-4"><div className="flex items-center justify-center"><button onClick={() => { const logement = logements.find((l) => String(l.id) === String(c.logementId)); const type = logement?.adresse?.toLowerCase().includes('préfat') || logement?.adresse?.toLowerCase().includes('prefat') ? 'Préfat' : 'Bâtiment'; setEditingChambreId(c.id); setChambreForm({ numero: c.numero, typeChambre: c.typeChambre || '', description: c.description || '', logementId: String(c.logementId), statut: c.statut }); setChambreLogementType(type); setChambreCodes([]); setCodeSearch(c.numero); setCodesError(''); setShowChambreForm(true); loadCodesLogement(type, c.logementId); }} className="text-xs font-semibold text-slate-700 hover:text-slate-950 action-icon-button"><img src={modifierIcon} alt="Modifier" title="Modifier" className="action-icon" /></button></div></td></tr>)}</tbody></table></div>}
                <p className="border-t px-5 py-3 text-xs text-slate-400">* Les places occupées sont calculées à partir des attributions actives de la campagne en cours.</p>
              </section>
            </>
          ) : active === 'Attributions' ? (
            <>
              <PageHero breadcrumb="Administration / Attributions" title="Attribution des logements" subtitle="Suivez les attributions de chambres aux membres." action={<button onClick={() => { setShowAttributionForm(!showAttributionForm); setEditingAttributionId(null); setAttributionForm({ ...emptyAttribution, campagneId: campagnes.find((c) => c.statut === 'EN_COURS')?.id || '' }); setModuleError(''); }} disabled={!campagnes.some((c) => c.statut === 'EN_COURS')} className="page-hero-button disabled:cursor-not-allowed disabled:opacity-50">+ Nouvelle attribution</button>} />
              {moduleError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}
              {!campagnes.some((c) => c.statut === 'EN_COURS') && <p className="mb-4 rounded-xl bg-[var(--bg-subtle)] border border-slate-200 p-4 text-sm text-slate-700">Aucune campagne n'est en cours. Activez d'abord une campagne dans le module Campagnes.</p>}
              {showAttributionForm && <form onSubmit={saveAttribution} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-900">{editingAttributionId ? 'Modifier l’attribution' : 'Nouvelle attribution'}</h3>
                <p className="mt-1 text-sm text-slate-500">Choisissez la campagne, le membre et une chambre ayant encore des places libres.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">Campagne en cours<select required value={attributionForm.campagneId} onChange={(e) => setAttributionForm({ ...attributionForm, campagneId: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5"><option value="">Choisir une campagne</option>{campagnes.filter((c) => c.statut === 'EN_COURS').map((c) => <option key={c.id} value={c.id}>{c.libelle}</option>)}</select></label>
                  <label className="text-sm font-medium">Membre<select required value={attributionForm.membreId} onChange={(e) => setAttributionForm({ ...attributionForm, membreId: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5"><option value="">Choisir un membre actif</option>{members.filter((m) => m.statut === 'ACTIF').map((m) => <option key={m.id} value={m.id}>{m.nom} {m.prenom} — {m.numeroEtudiant || m.numeroCin}</option>)}</select></label>
                  <label className="text-sm font-medium sm:col-span-2">Chambre disponible<select required value={attributionForm.chambreId} onChange={(e) => setAttributionForm({ ...attributionForm, chambreId: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5"><option value="">Choisir une chambre</option>{chambres.filter((c) => ((c.statut === 'DISPONIBLE' && c.typeChambre && c.placesDisponibles > 0) || (editingAttributionId && String(c.id) === String(attributionForm.chambreId))) && logements.find((l) => String(l.id) === String(c.logementId))?.statut === 'ACTIF').map((c) => <option key={c.id} value={c.id}>{c.logementNom} ({c.logementCode}) — {({ PREFAT_PORT1: 'Préfat — Port 1', PREFAT_PORT2: 'Préfat — Port 2', PREFAT_PORT3: 'Préfat — Port 3', AIGLE_PORT4: 'Aigle — Port 4', AIGLE_PORT5: 'Aigle — Port 5', PIGEON: 'Pigeon', BATIMENT_DEMI: 'Demi-chambre', BATIMENT_COMPLETE: 'Chambre complète', PREFAT_BAS: 'Ancienne répartition (historique)', AIGLE: 'Ancienne chambre Aigle (historique)' })[c.typeChambre] || c.numero} · {c.placesDisponibles} place(s) libre(s)</option>)}</select></label>
                  
                  <label className="text-sm font-medium sm:col-span-2">Motif / observation<textarea rows="2" maxLength="1000" value={attributionForm.motif} onChange={(e) => setAttributionForm({ ...attributionForm, motif: e.target.value })} placeholder="Observation facultative..." className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="flex items-start gap-2 rounded-xl bg-[var(--bg-subtle)] border border-slate-200 p-3 text-sm text-slate-700 sm:col-span-2"><input required type="checkbox" checked={attributionForm.conditionsVerifiees} onChange={(e) => setAttributionForm({ ...attributionForm, conditionsVerifiees: e.target.checked })} className="mt-1" /><span>Je confirme avoir vérifié les conditions d'éligibilité de ce membre selon la campagne sélectionnée.</span></label>
                </div>
                <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => { setShowAttributionForm(false); setEditingAttributionId(null); setAttributionForm(emptyAttribution); }} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Annuler</button><button disabled={!attributionForm.conditionsVerifiees} className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">{editingAttributionId ? 'Enregistrer les modifications' : 'Valider l’attribution'}</button></div>
              </form>}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b px-5 py-4"><div><h3 className="font-bold">Historique des attributions</h3><p className="mt-1 text-xs text-slate-400">{attributions.length} attribution(s) enregistrée(s)</p></div><button onClick={loadAttributions} className="action-icon-button" title="Actualiser" aria-label="Actualiser"><img src={actualiserIcon} alt="" className="action-icon" /></button></div>
                {attributions.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucune attribution pour le moment. Cliquez sur « Nouvelle attribution » pour commencer.</p> : <div className="history-attributions-scroll" role="region" aria-label="Historique des attributions, tableau défilant horizontalement" tabindex="0"><table className="text-left text-sm history-attributions-table"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Date</th><th className="px-5 py-3">Membre</th><th className="px-5 py-3">Campagne</th><th className="px-5 py-3">Logement</th><th className="px-5 py-3">Chambre</th><th className="px-5 py-3">Occupation</th><th className="px-5 py-3">Statut</th><th className="action-column px-5 py-3">Action</th></tr></thead><tbody className="divide-y">{attributions.map((a) => <tr key={a.id}><td className="px-5 py-4">{a.dateAttribution}</td><td className="px-5 py-4 font-semibold">{a.membre}</td><td className="px-5 py-4">{a.campagne}</td><td className="px-5 py-4">{a.logement} ({a.codeLogement})</td><td className="px-5 py-4">{({ PREFAT_PORT1: 'Préfat — Port 1', PREFAT_PORT2: 'Préfat — Port 2', PREFAT_PORT3: 'Préfat — Port 3', AIGLE_PORT4: 'Aigle — Port 4', AIGLE_PORT5: 'Aigle — Port 5', PIGEON: 'Pigeon', BATIMENT_DEMI: 'Demi-chambre', BATIMENT_COMPLETE: 'Chambre complète', PREFAT_BAS: 'Ancienne répartition (historique)', AIGLE: 'Ancienne chambre Aigle (historique)' })[a.typeChambre] || '—'}</td><td className="px-5 py-4">{a.placesOccupees} / {a.capacite} personne(s)</td><td className="px-5 py-4"><span className={`status-badge ${a.statut === 'ACTIVE' ? 'status-success' : a.statut === 'ANNULEE' ? 'status-error' : 'status-muted'}`}>{a.statut === 'ACTIVE' ? 'Active' : a.statut === 'ANNULEE' ? 'Annulée' : 'Terminée'}</span></td><td className="px-5 py-4"><div className="flex items-center gap-3">{a.statut === 'ACTIVE' && <><button onClick={() => { setEditingAttributionId(a.id); setAttributionForm({ campagneId: String(a.campagneId), membreId: String(a.membreId), chambreId: String(a.chambreId), motif: a.motif || '', conditionsVerifiees: true }); setShowAttributionForm(true); setModuleError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-xs font-semibold text-blue-700 hover:text-blue-900 action-icon-button"><img src={modifierIcon} alt="Modifier" title="Modifier" className="action-icon" /></button><button onClick={() => annulerAttribution(a)} className="text-xs font-semibold text-slate-500 hover:text-slate-800 action-icon-button"><img src={annulerIcon} alt="Annuler" title="Annuler" className="action-icon" /></button><button type="button" onClick={() => terminerAttribution(a)} className="action-icon-button" title="Marquer comme terminée" aria-label="Marquer comme terminée"><img src={terminerIcon} alt="Terminer" title="Terminer" className="action-icon" /></button></>}{a.statut === 'ANNULEE' && <button type="button" onClick={() => reactiverAttribution(a)} className="action-icon-button" title="Réactiver cette attribution" aria-label="Réactiver cette attribution"><img src={reactiverIcon} alt="Réactiver" title="Réactiver" className="action-icon" style={{ width: '30px', height: '30px' }} /></button>}</div></td></tr>)}</tbody></table></div>}
              </section>
            </>
          ) : active === 'Rapports' ? (
            <>
              <PageHero breadcrumb="Administration / Rapports" title="Rapport d'occupation des logements" subtitle="Consultez les statistiques et exportez vos rapports." />
              {moduleError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[{label:'Logements enregistrés',value:logements.length,note:'Bâtiments et Préfats',tone:'navy'},{label:'Chambres occupées',value:rapportOccupation.chambresOccupees,note:'Au moins un membre attribué',tone:'blue'},{label:'Places occupées',value:rapportOccupation.placesOccupees,note:'Sur '+rapportOccupation.capaciteTotale+' places classifiées',tone:'amber'},{label:'Places disponibles',value:rapportOccupation.placesLibres,note:'Capacité restante',tone:'green'},{label:'Membres hébergés',value:rapportOccupation.heberges.length,note:'Avec attribution active',tone:'teal'},{label:'Membres non hébergés',value:rapportOccupation.nonHeberges.length,note:'Membres actifs sans attribution',tone:'rose'}].map((stat) => <article key={stat.label} className="report-stat-card rounded-2xl border border-slate-200 bg-white p-5" data-tone={stat.tone}><p className="text-sm font-medium text-slate-500">{stat.label}</p><p className="report-stat-value mt-4 text-3xl font-bold">{stat.value}</p><p className="mt-1 text-xs text-slate-400">{stat.note}</p></article>)}
              </section>
              <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-bold text-slate-900">Taux d'occupation</h3><p className="mt-1 text-xs text-slate-500">Basé sur les capacités des chambres dont la partie AESNA est définie.</p></div><p className="report-occupation-rate text-2xl font-bold">{rapportOccupation.taux}%</p></div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-50"><div className="report-occupation-progress h-full rounded-full" style={{width: rapportOccupation.taux+'%'}} /></div>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500"><span>{rapportOccupation.chambresLibres} chambre(s) sans occupant</span><span>{rapportOccupation.aClassifier} chambre(s) à classifier</span></div>
              </section>
              <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="border-b px-5 py-4"><h3 className="font-bold text-slate-900">Détail de l'occupation par chambre</h3><p className="mt-1 text-xs text-slate-400">{rapportOccupation.rooms.length} chambre(s) enregistrée(s)</p></div>
                {rapportOccupation.rooms.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucune chambre enregistrée.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Logement</th><th className="px-5 py-3">Chambre</th><th className="px-5 py-3">Type / partie AESNA</th><th className="px-5 py-3">Membres hébergés</th><th className="px-5 py-3">Occupation</th><th className="px-5 py-3">Places libres</th><th className="px-5 py-3">État</th></tr></thead><tbody className="divide-y">{rapportOccupation.rooms.map((room) => <tr key={room.id}><td className="px-5 py-4"><p className="font-semibold">{room.logementNom || room.logement?.nom || '—'}</p><p className="text-xs text-slate-400">{room.logementCode || room.logement?.code || ''}</p></td><td className="px-5 py-4 font-semibold">{room.numero}</td><td className="px-5 py-4 text-slate-600">{({BATIMENT_DEMI:'Demi-chambre',BATIMENT_COMPLETE:'Chambre complète',PREFAT_PORT1:'Préfat — Port 1',PREFAT_PORT2:'Préfat — Port 2',PREFAT_PORT3:'Préfat — Port 3',AIGLE_PORT4:'Aigle — Port 4',AIGLE_PORT5:'Aigle — Port 5',PIGEON:'Pigeon',PREFAT_BAS:'Ancienne répartition (historique)',AIGLE:'Ancienne chambre Aigle (historique)'})[room.typeChambre] || 'À définir'}</td><td className="px-5 py-4">{room.occupants.length ? <div className="space-y-1">{room.occupants.map((person) => <p key={person.id} className="font-medium text-slate-700">{person.membre}</p>)}</div> : <span className="text-slate-400">Aucun</span>}</td><td className="px-5 py-4">{room.typeChambre ? room.occupees+' / '+room.capacite : '—'}</td><td className="px-5 py-4">{room.typeChambre ? room.libres : '—'}</td><td className="px-5 py-4"><span className={`status-badge ${!room.typeChambre ? 'status-muted' : room.occupees >= room.capacite ? 'status-error' : room.occupees ? 'status-warning' : 'status-success'}`}>{!room.typeChambre ? 'À classifier' : room.occupees >= room.capacite ? 'Complète' : room.occupees ? 'Partiellement occupée' : 'Libre'}</span></td></tr>)}</tbody></table></div>}
              </section>
              <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="border-b px-5 py-4"><h3 className="font-bold text-slate-900">Suivi des membres non hébergés</h3><p className="mt-1 text-xs text-slate-400">{rapportOccupation.nonHeberges.length} membre(s) actif(s) sans attribution active, regroupés par promotion.</p></div>
                {rapportOccupation.nonHeberges.length === 0 ? <p className="p-8 text-center text-sm text-slate-600">Tous les membres actifs disposent d'une attribution active.</p> : <div className="divide-y">{Object.entries(rapportOccupation.nonHeberges.reduce((groups, member) => { const key = `${member.promotion?.trim() || 'Promotion à renseigner'}||${member.anneePromotion?.trim() || 'Année à renseigner'}`; (groups[key] ||= []).push(member); return groups }, {})).sort(([a],[b]) => a.localeCompare(b,'fr')).map(([groupe, liste]) => { const [promotion, anneePromotion] = groupe.split('||'); return <div key={groupe} className="p-5"><div className="mb-3 flex items-center justify-between"><h4><span translate="no" className={'promotion-badge report-nonhosted-promotion-badge notranslate ' + promotionBadgeClass(promotion)}>{promotion}</span><span className="ml-2 text-sm text-slate-500">{anneePromotion}</span></h4><span className="rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">{liste.length} non hébergé(s)</span></div><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="text-xs text-slate-400"><tr><th className="py-2">Nom et prénom</th><th className="py-2">N° étudiant</th><th className="py-2">Filière</th><th className="py-2">Téléphone</th></tr></thead><tbody className="divide-y">{liste.map((m) => <tr key={m.id}><td className="py-3 font-medium">{m.nom} {m.prenom}</td><td className="py-3">{m.numeroEtudiant || '—'}</td><td className="py-3">{m.filiere || '—'}</td><td className="py-3">{m.numeroTelephone}</td></tr>)}</tbody></table></div></div>})}</div>}
              </section>
              <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="border-b px-5 py-4"><h3 className="font-bold text-slate-900">Membres déjà hébergés</h3><p className="mt-1 text-xs text-slate-400">{rapportOccupation.heberges.length} membre(s) avec attribution active.</p></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Membre</th><th className="px-5 py-3">Promotion</th><th className="px-5 py-3">Logement</th><th className="px-5 py-3">Chambre</th><th className="px-5 py-3">Campagne</th></tr></thead><tbody className="divide-y">{Object.entries(rapportOccupation.heberges.reduce((groups, m) => { const key = `${m.promotion?.trim() || 'Promotion à renseigner'}||${m.anneePromotion?.trim() || 'Année à renseigner'}`; (groups[key] ||= []).push(m); return groups }, {})).sort(([a],[b]) => a.localeCompare(b,'fr')).flatMap(([groupe, liste]) => { const [promotion, anneePromotion] = groupe.split('||'); return [<tr key={'heberge-'+groupe} className="bg-slate-50/80"><td colSpan={5} className="px-5 py-2.5 text-xs font-bold uppercase text-slate-700"><span translate="no" className={'promotion-badge notranslate ' + promotionBadgeClass(promotion)}>{promotion}</span><span className="ml-2 font-semibold text-slate-600">{anneePromotion}</span><span className="ml-2 text-slate-500">{liste.length} membre(s)</span></td></tr>, ...liste.map((m) => { const a = attributions.find((x) => Number(x.membreId) === Number(m.id) && x.statut === 'ACTIVE'); return <tr key={m.id}><td className="px-5 py-4 font-medium">{m.nom} {m.prenom}</td><td className="px-5 py-4">{m.promotion || 'À renseigner'}</td><td className="px-5 py-4">{a?.logement} ({a?.codeLogement})</td><td className="px-5 py-4">{a?.chambre || '—'}</td><td className="px-5 py-4">{a?.campagne}</td></tr>})]})}</tbody></table></div></section>
              <p className="mt-3 text-xs text-slate-400">Le rapport compte les attributions au statut « Active ». Les chambres non classifiées sont affichées, mais exclues du calcul de capacité et du taux d'occupation.</p>
            </>
          ) : active === 'Campagnes' ? (
            <>
              <PageHero breadcrumb="Administration / Campagnes" title="Gestion des campagnes" subtitle="Préparez et suivez les campagnes d'attribution." action={<button onClick={() => { setShowCampagneForm(!showCampagneForm); setEditingCampagneId(null); setCampagneForm(emptyCampagne); setModuleError(''); }} className="page-hero-button">+ Nouvelle campagne</button>} />
              {moduleError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{moduleError}</p>}
              {showCampagneForm && <form onSubmit={saveCampagne} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-900">{editingCampagneId ? 'Modifier la campagne' : 'Nouvelle campagne'}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium sm:col-span-2">Nom de la campagne<input required maxLength="120" value={campagneForm.libelle} onChange={(e) => setCampagneForm({ ...campagneForm, libelle: e.target.value })} placeholder="Ex. Année universitaire 2027" className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="text-sm font-medium">Date de début<input required type="date" value={campagneForm.dateDebut} onChange={(e) => setCampagneForm({ ...campagneForm, dateDebut: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="text-sm font-medium">Date de fin<input required type="date" min={campagneForm.dateDebut || undefined} value={campagneForm.dateFin} onChange={(e) => setCampagneForm({ ...campagneForm, dateFin: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                  <label className="text-sm font-medium sm:col-span-2">Description<textarea rows="2" maxLength="1000" value={campagneForm.description} onChange={(e) => setCampagneForm({ ...campagneForm, description: e.target.value })} placeholder="Informations sur cette campagne..." className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" /></label>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3"><div><h4 className="font-semibold text-slate-900">Conditions d'éligibilité</h4><p className="mt-1 text-xs text-slate-500">Ajoutez les critères à vérifier pour cette campagne.</p></div><button type="button" onClick={() => setCampagneForm({ ...campagneForm, conditions: [...campagneForm.conditions, { libelle: '', description: '', obligatoire: true }] })} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700">+ Ajouter une condition</button></div>
                  {campagneForm.conditions.length === 0 && <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">Aucune condition ajoutée pour le moment.</p>}
                  <div className="mt-3 space-y-3">{campagneForm.conditions.map((condition, index) => <div key={index} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-start gap-3"><div className="grid flex-1 gap-3 sm:grid-cols-2">
                      <label className="text-xs font-semibold text-slate-600 sm:col-span-2">Intitulé<input required value={condition.libelle} onChange={(e) => setCampagneForm({ ...campagneForm, conditions: campagneForm.conditions.map((c, i) => i === index ? { ...c, libelle: e.target.value } : c) })} placeholder="Ex. Être membre actif de l'association" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" /></label>
                      <label className="text-xs font-semibold text-slate-600 sm:col-span-2">Précisions<textarea rows="2" value={condition.description} onChange={(e) => setCampagneForm({ ...campagneForm, conditions: campagneForm.conditions.map((c, i) => i === index ? { ...c, description: e.target.value } : c) })} placeholder="Détails ou justificatifs attendus..." className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" /></label>
                      <label className="flex items-center gap-2 text-xs text-slate-600"><input type="checkbox" checked={condition.obligatoire} onChange={(e) => setCampagneForm({ ...campagneForm, conditions: campagneForm.conditions.map((c, i) => i === index ? { ...c, obligatoire: e.target.checked } : c) })} /> Condition obligatoire</label>
                    </div><button type="button" onClick={() => setCampagneForm({ ...campagneForm, conditions: campagneForm.conditions.filter((_, i) => i !== index) })} className="rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50">Supprimer</button></div>
                  </div>)}</div>
                </div>
                <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => { setShowCampagneForm(false); setEditingCampagneId(null); }} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 action-icon-button"><img src={annulerIcon} alt="Annuler" title="Annuler" className="action-icon" /></button><button className="rounded-xl bg-[var(--navy)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--navy)]">Enregistrer le brouillon</button></div>
              </form>}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b px-5 py-4"><div><h3 className="font-bold">Liste des campagnes</h3><p className="mt-1 text-xs text-slate-400">{campagnes.length} campagne(s) enregistrée(s)</p></div><button onClick={loadCampagnes} className="action-icon-button" title="Actualiser" aria-label="Actualiser"><img src={actualiserIcon} alt="" className="action-icon" /></button></div>
                {campagnes.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">Aucune campagne enregistrée. Créez la première campagne pour commencer.</p> : <div className="campaign-table-scroll" role="region" aria-label="Liste des campagnes, tableau défilant horizontalement" tabIndex={0}><table className="text-left text-sm campaign-history-table"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th>Campagne</th><th>Période</th><th>Conditions</th><th>Statut</th><th>Actions</th></tr></thead><tbody>{campagnes.map((c) => <tr key={c.id}><td><p className="font-semibold text-slate-800">{c.libelle}</p>{c.description && <p className="mt-1 text-xs text-slate-400">{c.description}</p>}</td><td className="text-slate-600"><span>{c.dateDebut}</span><span className="mx-2 text-slate-300">→</span><span>{c.dateFin}</span></td><td>{c.conditions?.length || 0} critère(s)</td><td><span className={`status-badge ${c.statut === 'EN_COURS' ? 'status-success' : c.statut === 'CLOTUREE' ? 'status-muted' : 'status-warning'}`}>{c.statut === 'EN_COURS' ? 'En cours' : c.statut === 'CLOTUREE' ? 'Clôturée' : 'Brouillon'}</span></td><td><div className="flex gap-3">{c.statut === 'BROUILLON' && <><button onClick={() => { setEditingCampagneId(c.id); setCampagneForm({ libelle: c.libelle, dateDebut: c.dateDebut, dateFin: c.dateFin, description: c.description || '', conditions: (c.conditions || []).map(({ libelle, description, obligatoire }) => ({ libelle, description: description || '', obligatoire })) }); setShowCampagneForm(true); setModuleError(''); }} className="text-xs font-semibold text-slate-700 hover:text-slate-950 action-icon-button"><img src={modifierIcon} alt="Modifier" title="Modifier" className="action-icon" /></button><button onClick={() => changerStatutCampagne(c, 'EN_COURS')} className="text-xs font-semibold text-slate-700 hover:text-slate-950">Activer</button></>}{c.statut === 'EN_COURS' && <button onClick={() => changerStatutCampagne(c, 'CLOTUREE')} className="campaign-close-action text-xs font-semibold text-slate-500">Clôturer</button>}{c.statut === 'CLOTUREE' && <span className="text-xs text-slate-400">Historique conservé</span>}</div></td></tr>)}</tbody></table></div>}
              </section>
              <p className="mt-3 text-xs text-slate-400">Une seule campagne peut être active à la fois. Les campagnes clôturées restent consultables dans l'historique.</p>
            </>
          ) : (
            <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center"><h2 className="text-xl font-bold text-slate-900">{active}</h2><p className="mt-2 text-sm text-slate-500">Ce module sera développé après la validation des logements et des chambres.</p></section>
          )}
          <p className="mt-8 text-center text-xs text-slate-400">AESNA FIANARANTSOA · Version de développement</p>
        </div>
      </main>
      <div className="mobile-more-backdrop" aria-hidden={!mobileMoreOpen} onClick={() => setMobileMoreOpen(false)} />
      {mobileMoreOpen && <div className="mobile-more-panel" role="menu" aria-label="Autres modules">
        {navigation.filter((item) => ['Chambres', 'Campagnes', 'Rapports', 'Responsables'].includes(item.label)).map((item) => (
          <button key={item.label} role="menuitem" onClick={() => { setActive(item.label); setMobileMoreOpen(false); setModuleError(''); if (item.label === 'Chambres') { loadChambres(); loadLogements(); } if (item.label === 'Campagnes') loadCampagnes(); if (item.label === 'Rapports') loadAttributions(); }} className={active === item.label ? 'mobile-more-item is-active' : 'mobile-more-item'}>
            <span className="mobile-nav-icon">{item.icon === 'partitution' ? <img src={partitutionIcon} alt="" /> : <NavigationIcon name={item.icon} />}</span><span>{item.label}</span>
          </button>
        ))}
      </div>}
      <nav className="mobile-bottom-nav" aria-label="Navigation principale">
        {[
          { label: 'Accueil', icon: 'home' },
          { label: 'Membres', icon: 'users' },
          { label: 'Logements', icon: 'building' },
          { label: 'Attributions', icon: 'partitution' },
        ].map((item) => (
          <button key={item.label} type="button" aria-current={active === item.label ? 'page' : undefined} onClick={() => { setActive(item.label); setMobileMoreOpen(false); setModuleError(''); if (item.label === 'Accueil') refreshDashboard(); if (item.label === 'Attributions') loadAttributions(); }} className={active === item.label ? 'mobile-nav-item is-active' : 'mobile-nav-item'}>
            <span className="mobile-nav-icon">{item.icon === 'home' ? <img src={accueilIcon} alt="" className="mobile-home-icon" /> : item.icon === 'partitution' ? <img src={partitutionIcon} alt="" /> : <NavigationIcon name={item.icon} />}</span><span>{item.label}</span>
          </button>
        ))}
        <button type="button" aria-expanded={mobileMoreOpen} onClick={() => setMobileMoreOpen((v) => !v)} className={mobileMoreOpen || ['Chambres','Campagnes','Rapports','Responsables'].includes(active) ? 'mobile-nav-item is-active' : 'mobile-nav-item'}>
          <span className="mobile-nav-icon"><span className="mobile-more-dots">•••</span></span><span>Plus</span>
        </button>
      </nav>
    </div>
  )
}

export default App


