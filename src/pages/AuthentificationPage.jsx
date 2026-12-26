import { useAppContext } from '../context/AppContext.jsx'

export default function AuthentificationPage() {
  const { useCallback, useEffect, useMemo, useRef, useState, useApi, NavigationIcon, PageHero, StatCard, navigation, nomResponsable, promotionAnnees, promotions, promotionBadgeClass, emptyForm, emptyLogement, emptyChambre, emptyCampagne, emptyAttribution, sunIcon, moonIcon, accueilIcon, logoutIcon, modifierIcon, annulerIcon, reactiverIcon, terminerIcon, actualiserIcon, desactiverIcon, documentIcon, archivesIcon, partitutionIcon, botIcon, homeAssistantIcon, ideeAssistantIcon, rapportAssistantIcon, securityIcon, vanilleImage, theme, setTheme, active, setActive, currentDate, setCurrentDate, mobileMoreOpen, setMobileMoreOpen, auth, setAuth, googleProfile, setGoogleProfile, invitationToken, invitationUrl, setInvitationUrl, invitationExpiry, setInvitationExpiry, invitationLoading, setInvitationLoading, invitationError, setInvitationError, responsables, setResponsables, responsablesLoading, setResponsablesLoading, responsablesError, setResponsablesError, loginError, setLoginError, members, setMembers, loading, setLoading, showForm, setShowForm, editingId, setEditingId, form, setForm, formError, setFormError, notice, setNotice, documentMember, setDocumentMember, signatureFile, setSignatureFile, documentLoading, setDocumentLoading, signatureCanvasRef, signatureDessinee, setSignatureDessinee, logements, setLogements, chambres, setChambres, logementForm, setLogementForm, chambreForm, setChambreForm, chambreLogementType, setChambreLogementType, chambreCodes, setChambreCodes, codesLoading, setCodesLoading, codesError, setCodesError, codeSearch, setCodeSearch, codeMenuOpen, setCodeMenuOpen, editingLogementId, setEditingLogementId, editingChambreId, setEditingChambreId, showLogementForm, setShowLogementForm, showChambreForm, setShowChambreForm, moduleError, setModuleError, showDisponibilites, setShowDisponibilites, assistantClosing, setAssistantClosing, assistantView, setAssistantView, assistantPulse, setAssistantPulse, assistantAlert, setAssistantAlert, assistantReport, setAssistantReport, assistantReportLoading, setAssistantReportLoading, assistantReportError, setAssistantReportError, assistantDiagnostic, setAssistantDiagnostic, assistantDiagnosticLoading, setAssistantDiagnosticLoading, assistantDiagnosticError, setAssistantDiagnosticError, assistantQuestion, setAssistantQuestion, assistantMessages, setAssistantMessages, assistantChatLoading, setAssistantChatLoading, assistantPropositions, setAssistantPropositions, assistantPropositionsLoading, setAssistantPropositionsLoading, assistantPropositionsError, setAssistantPropositionsError, assistantDecisionLoading, setAssistantDecisionLoading, campagnes, setCampagnes, campagneForm, setCampagneForm, editingCampagneId, setEditingCampagneId, showCampagneForm, setShowCampagneForm, attributions, setAttributions, attributionForm, setAttributionForm, showAttributionForm, setShowAttributionForm, editingAttributionId, setEditingAttributionId, api, envoyerQuestionAgent, chargerDiagnostic, ouvrirDiagnostic, chargerPropositions, ouvrirPropositions, traiterProposition, loadMembers, chargerResponsables, creerInvitation, loadLogements, loadChambres, loadCampagnes, loadAttributions, refreshDashboard, saveAttribution, annulerAttribution, terminerAttribution, reactiverAttribution, saveCampagne, changerStatutCampagne, saveLogement, loadCodesLogement, choisirTypeLogement, choisirCodeLogement, saveChambre, toggleLogement, handleSave, archiveMember, desarchiverMember, sendSignatureFile, uploadSignature, clearSignatureCanvas, signaturePointerDown, signaturePointerMove, saveDrawnSignature, activeMembers, membresParPromotion, rapportOccupation, chambresDisponibles, totalPlacesDisponibles, nomTypeChambre, statistiquesLogements, statistiquesPromotions, descriptionAction, todayLabel } = useAppContext()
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
