import { useAppContext } from '../context/AppContext.jsx'

export default function AccueilPage() {
  const { useCallback, useEffect, useMemo, useRef, useState, useApi, NavigationIcon, PageHero, StatCard, navigation, nomResponsable, promotionAnnees, promotions, promotionBadgeClass, emptyForm, emptyLogement, emptyChambre, emptyCampagne, emptyAttribution, sunIcon, moonIcon, accueilIcon, logoutIcon, modifierIcon, annulerIcon, reactiverIcon, terminerIcon, actualiserIcon, desactiverIcon, documentIcon, archivesIcon, partitutionIcon, botIcon, homeAssistantIcon, ideeAssistantIcon, rapportAssistantIcon, securityIcon, vanilleImage, theme, setTheme, active, setActive, currentDate, setCurrentDate, mobileMoreOpen, setMobileMoreOpen, auth, setAuth, googleProfile, setGoogleProfile, invitationToken, invitationUrl, setInvitationUrl, invitationExpiry, setInvitationExpiry, invitationLoading, setInvitationLoading, invitationError, setInvitationError, responsables, setResponsables, responsablesLoading, setResponsablesLoading, responsablesError, setResponsablesError, loginError, setLoginError, members, setMembers, loading, setLoading, showForm, setShowForm, editingId, setEditingId, form, setForm, formError, setFormError, notice, setNotice, documentMember, setDocumentMember, signatureFile, setSignatureFile, documentLoading, setDocumentLoading, signatureCanvasRef, signatureDessinee, setSignatureDessinee, logements, setLogements, chambres, setChambres, logementForm, setLogementForm, chambreForm, setChambreForm, chambreLogementType, setChambreLogementType, chambreCodes, setChambreCodes, codesLoading, setCodesLoading, codesError, setCodesError, codeSearch, setCodeSearch, codeMenuOpen, setCodeMenuOpen, editingLogementId, setEditingLogementId, editingChambreId, setEditingChambreId, showLogementForm, setShowLogementForm, showChambreForm, setShowChambreForm, moduleError, setModuleError, showDisponibilites, setShowDisponibilites, assistantClosing, setAssistantClosing, assistantView, setAssistantView, assistantPulse, setAssistantPulse, assistantAlert, setAssistantAlert, assistantReport, setAssistantReport, assistantReportLoading, setAssistantReportLoading, assistantReportError, setAssistantReportError, assistantDiagnostic, setAssistantDiagnostic, assistantDiagnosticLoading, setAssistantDiagnosticLoading, assistantDiagnosticError, setAssistantDiagnosticError, assistantQuestion, setAssistantQuestion, assistantMessages, setAssistantMessages, assistantChatLoading, setAssistantChatLoading, assistantPropositions, setAssistantPropositions, assistantPropositionsLoading, setAssistantPropositionsLoading, assistantPropositionsError, setAssistantPropositionsError, assistantDecisionLoading, setAssistantDecisionLoading, campagnes, setCampagnes, campagneForm, setCampagneForm, editingCampagneId, setEditingCampagneId, showCampagneForm, setShowCampagneForm, attributions, setAttributions, attributionForm, setAttributionForm, showAttributionForm, setShowAttributionForm, editingAttributionId, setEditingAttributionId, api, envoyerQuestionAgent, chargerDiagnostic, ouvrirDiagnostic, chargerPropositions, ouvrirPropositions, traiterProposition, loadMembers, chargerResponsables, creerInvitation, loadLogements, loadChambres, loadCampagnes, loadAttributions, refreshDashboard, saveAttribution, annulerAttribution, terminerAttribution, reactiverAttribution, saveCampagne, changerStatutCampagne, saveLogement, loadCodesLogement, choisirTypeLogement, choisirCodeLogement, saveChambre, toggleLogement, handleSave, archiveMember, desarchiverMember, sendSignatureFile, uploadSignature, clearSignatureCanvas, signaturePointerDown, signaturePointerMove, saveDrawnSignature, activeMembers, membresParPromotion, rapportOccupation, chambresDisponibles, totalPlacesDisponibles, nomTypeChambre, statistiquesLogements, statistiquesPromotions, descriptionAction, todayLabel } = useAppContext()
  return (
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
  )
}
