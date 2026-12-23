// Authentification factice (en dur), à remplacer par l'API quand le back-end sera prêt (Valentin)
import { reactive } from 'vue'

export const ROLES = ['visiteur', 'utilisateur', 'admin']

// Comptes de test codés en dur
const comptes = [
  { id: 1, pseudo: 'Admin', email: 'admin@edgerunners.ch', password: 'admin', role: 'admin' },
  { id: 2, pseudo: 'David', email: 'david@edgerunners.ch', password: 'david', role: 'utilisateur' },
]

const STORAGE_KEY = 'edgerunners-user'

// role reste la référence utilisée par hasRole() (et par le sélecteur de rôle en dev)
export const auth = reactive({ role: 'visiteur', user: null })

function ouvrirSession (compte) {
  const { password, ...user } = compte
  auth.user = user
  auth.role = user.role
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function hasRole (minimum) {
  return ROLES.indexOf(auth.role) >= ROLES.indexOf(minimum)
}

export function login (email, password) {
  const compte = comptes.find(c => c.email === email.trim().toLowerCase() && c.password === password)
  if (!compte) return { success: false, message: 'E-mail ou mot de passe incorrect.' }
  ouvrirSession(compte)
  return { success: true, message: `Bienvenue ${compte.pseudo} !` }
}

// Inscription en mémoire : le compte disparaît au rechargement de la page tant qu'il n'y a pas d'API
export function register (pseudo, email, password) {
  const mail = email.trim().toLowerCase()
  if (comptes.some(c => c.email === mail)) return { success: false, message: 'Cet e-mail est déjà utilisé.' }
  const compte = { id: comptes.length + 1, pseudo: pseudo.trim(), email: mail, password, role: 'utilisateur' }
  comptes.push(compte)
  ouvrirSession(compte)
  return { success: true, message: `Compte créé, bienvenue ${compte.pseudo} !` }
}

export function logout () {
  auth.user = null
  auth.role = 'visiteur'
  localStorage.removeItem(STORAGE_KEY)
}

// Restaure la session après un rechargement de page
export function loadSession () {
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (user && ROLES.includes(user.role)) {
      auth.user = user
      auth.role = user.role
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
}