export const navigation = [
  { label: 'Accueil', icon: 'home' },
  { label: 'Membres', icon: 'users' },
  { label: 'Logements', icon: 'building' },
  { label: 'Chambres', icon: 'bed' },
  { label: 'Attributions', icon: 'partitution' },
  { label: 'Campagnes', icon: 'calendar' },
  { label: 'Rapports', icon: 'chart' },
  { label: 'Responsables', icon: 'users' },
]






export const nomResponsable = 'Responsable' // À remplacer lorsque le nom du responsable sera défini.
export const promotionAnnees = {
  Hirondelle: '2024-2025', Wolf: '2023-2024', Cygne: '2022-2023',
  Narval: '2021-2022', Nepénthèse: '2018-2020', Doré: '2017-2018',
  Vanille: '2015-2017', Cristal: '2014-2015', Miray: '2013-2014',
}
export const promotions = Object.keys(promotionAnnees)
export const promotionBadgeClass = (promotion) => ({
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
export const emptyForm = { nom: '', prenom: '', numeroTelephone: '', numeroCin: '', numeroEtudiant: '', filiere: '', promotion: '', promotionAutre: '', anneePromotion: '' }
export const emptyLogement = { code: '', adresse: 'Préfat', description: '' }
export const emptyChambre = { numero: '', typeChambre: 'BATIMENT_DEMI', description: '', logementId: '', statut: 'DISPONIBLE' }
export const emptyCampagne = { libelle: '', dateDebut: '', dateFin: '', description: '', conditions: [] }
export const emptyAttribution = { campagneId: '', membreId: '', chambreId: '', conditionsVerifiees: false, motif: '' }


