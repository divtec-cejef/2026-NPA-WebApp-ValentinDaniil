// Données d'exemple à vérifier, en attendant l'API
export const characters = [
  { id: 1, name: 'David Martinez', affiliation: 'Equipe de Maine', seasons: [1], description: 'Ancien élève de l\'académie Arasaka devenu edgerunner.', weaponIds: [], cyberwareIds: [1] },
  { id: 2, name: 'Lucy', affiliation: 'Equipe de Maine', seasons: [1], description: 'Netrunneuse qui rêve d\'aller sur la Lune.', weaponIds: [], cyberwareIds: [2] },
  { id: 3, name: 'Rebecca', affiliation: 'Equipe de Maine', seasons: [1], description: 'Tireuse impulsive et loyale.', weaponIds: [1], cyberwareIds: [] },
  { id: 4, name: 'Maine', affiliation: 'Equipe de Maine', seasons: [1], description: 'Chef de l\'équipe.', weaponIds: [], cyberwareIds: [3] },
]

export const weapons = [
  { id: 1, name: 'Guts', type: 'Fusil à pompe', seasons: [1], description: 'L\'arme fétiche de Rebecca.' },
]

export const cyberware = [
  { id: 1, name: 'Sandevistan', type: 'Système nerveux', seasons: [1], description: 'Accélère les réflexes de son porteur.' },
  { id: 2, name: 'Monofilament', type: 'Mains', seasons: [1], description: 'Fil tranchant rétractable.' },
  { id: 3, name: 'Bras à projectiles', type: 'Bras', seasons: [1], description: 'Lance-projectiles intégré au bras.' },
]
