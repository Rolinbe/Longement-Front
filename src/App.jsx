

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import useApi from './hooks/useApi.js'
import AppContext from './context/AppContext.jsx'
import ResponsablesPage from './pages/ResponsablesPage.jsx'
import MembresPage from './pages/MembresPage.jsx'
import AccueilPage from './pages/AccueilPage.jsx'
import LogementsPage from './pages/LogementsPage.jsx'
import ChambresPage from './pages/ChambresPage.jsx'
import AttributionsPage from './pages/AttributionsPage.jsx'
import RapportsPage from './pages/RapportsPage.jsx'
import CampagnesPage from './pages/CampagnesPage.jsx'
import AuthentificationPage from './pages/AuthentificationPage.jsx'
import NavigationIcon from './components/layout/NavigationIcon.jsx'
import PageHero from './components/layout/PageHero.jsx'
import StatCard from './components/dashboard/StatCard.jsx'
import { navigation, nomResponsable, promotionAnnees, promotions, promotionBadgeClass, emptyForm, emptyLogement, emptyChambre, emptyCampagne, emptyAttribution } from './constants/appConstants.js'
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
import vanilleImage from './assets/images/vanille2.png'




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

  const api = useApi(auth)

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

  const appContext = { useCallback, useEffect, useMemo, useRef, useState, useApi, NavigationIcon, PageHero, StatCard, navigation, nomResponsable, promotionAnnees, promotions, promotionBadgeClass, emptyForm, emptyLogement, emptyChambre, emptyCampagne, emptyAttribution, sunIcon, moonIcon, accueilIcon, logoutIcon, modifierIcon, annulerIcon, reactiverIcon, terminerIcon, actualiserIcon, desactiverIcon, documentIcon, archivesIcon, partitutionIcon, botIcon, homeAssistantIcon, ideeAssistantIcon, rapportAssistantIcon, securityIcon, vanilleImage, theme, setTheme, active, setActive, currentDate, setCurrentDate, mobileMoreOpen, setMobileMoreOpen, auth, setAuth, googleProfile, setGoogleProfile, invitationToken, invitationUrl, setInvitationUrl, invitationExpiry, setInvitationExpiry, invitationLoading, setInvitationLoading, invitationError, setInvitationError, responsables, setResponsables, responsablesLoading, setResponsablesLoading, responsablesError, setResponsablesError, loginError, setLoginError, members, setMembers, loading, setLoading, showForm, setShowForm, editingId, setEditingId, form, setForm, formError, setFormError, notice, setNotice, documentMember, setDocumentMember, signatureFile, setSignatureFile, documentLoading, setDocumentLoading, signatureCanvasRef, signatureDessinee, setSignatureDessinee, logements, setLogements, chambres, setChambres, logementForm, setLogementForm, chambreForm, setChambreForm, chambreLogementType, setChambreLogementType, chambreCodes, setChambreCodes, codesLoading, setCodesLoading, codesError, setCodesError, codeSearch, setCodeSearch, codeMenuOpen, setCodeMenuOpen, editingLogementId, setEditingLogementId, editingChambreId, setEditingChambreId, showLogementForm, setShowLogementForm, showChambreForm, setShowChambreForm, moduleError, setModuleError, showDisponibilites, setShowDisponibilites, assistantClosing, setAssistantClosing, assistantView, setAssistantView, assistantPulse, setAssistantPulse, assistantAlert, setAssistantAlert, assistantReport, setAssistantReport, assistantReportLoading, setAssistantReportLoading, assistantReportError, setAssistantReportError, assistantDiagnostic, setAssistantDiagnostic, assistantDiagnosticLoading, setAssistantDiagnosticLoading, assistantDiagnosticError, setAssistantDiagnosticError, assistantQuestion, setAssistantQuestion, assistantMessages, setAssistantMessages, assistantChatLoading, setAssistantChatLoading, assistantPropositions, setAssistantPropositions, assistantPropositionsLoading, setAssistantPropositionsLoading, assistantPropositionsError, setAssistantPropositionsError, assistantDecisionLoading, setAssistantDecisionLoading, campagnes, setCampagnes, campagneForm, setCampagneForm, editingCampagneId, setEditingCampagneId, showCampagneForm, setShowCampagneForm, attributions, setAttributions, attributionForm, setAttributionForm, showAttributionForm, setShowAttributionForm, editingAttributionId, setEditingAttributionId, api, envoyerQuestionAgent, chargerDiagnostic, ouvrirDiagnostic, chargerPropositions, ouvrirPropositions, traiterProposition, loadMembers, chargerResponsables, creerInvitation, loadLogements, loadChambres, loadCampagnes, loadAttributions, refreshDashboard, saveAttribution, annulerAttribution, terminerAttribution, reactiverAttribution, saveCampagne, changerStatutCampagne, saveLogement, loadCodesLogement, choisirTypeLogement, choisirCodeLogement, saveChambre, toggleLogement, handleSave, archiveMember, desarchiverMember, sendSignatureFile, uploadSignature, clearSignatureCanvas, signaturePointerDown, signaturePointerMove, saveDrawnSignature, activeMembers, membresParPromotion, rapportOccupation, chambresDisponibles, totalPlacesDisponibles, nomTypeChambre, statistiquesLogements, statistiquesPromotions, descriptionAction, todayLabel }

  if (!auth) {
    return (
      <AppContext.Provider value={appContext}>
        <AuthentificationPage />
      </AppContext.Provider>
    )
  }


  return (
    <AppContext.Provider value={appContext}>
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
          {{
            Responsables: <ResponsablesPage />,
            Membres: <MembresPage />,
            Accueil: <AccueilPage />,
            Logements: <LogementsPage />,
            Chambres: <ChambresPage />,
            Attributions: <AttributionsPage />,
            Rapports: <RapportsPage />,
            Campagnes: <CampagnesPage />,
          }[active] || <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center"><h2 className="text-xl font-bold text-slate-900">{active}</h2><p className="mt-2 text-sm text-slate-500">Ce module sera développé après la validation des logements et des chambres.</p></section>}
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
    </AppContext.Provider>
  )
}

export default App


