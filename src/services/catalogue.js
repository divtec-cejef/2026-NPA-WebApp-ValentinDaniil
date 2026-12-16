// Seul point d'accès aux données : remplacer le contenu par des appels
// à `${import.meta.env.VITE_API_URL}/...` quand l'API sera prête.
import { characters, weapons, cyberware } from '@/data/mock'

const resources = { characters, weapons, cyberware }
const linkKeys = { weapons: 'weaponIds', cyberware: 'cyberwareIds' }

export async function getAll (resource) {
  return resources[resource]
}

export async function getOne (resource, id) {
  return resources[resource].find(item => item.id === Number(id))
}

// Armes ou implants d'un personnage
export async function getEquipment (character, resource) {
  return resources[resource].filter(item => character[linkKeys[resource]].includes(item.id))
}

// Personnages qui utilisent une arme ou un implant
export async function getUsers (resource, id) {
  return characters.filter(c => c[linkKeys[resource]].includes(Number(id)))
}
