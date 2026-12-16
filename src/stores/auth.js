// Authentification factice, à remplacer (Valentin)
import { reactive } from 'vue'

export const ROLES = ['visiteur', 'utilisateur', 'admin']

export const auth = reactive({ role: 'visiteur' })

export function hasRole (minimum) {
  return ROLES.indexOf(auth.role) >= ROLES.indexOf(minimum)
}
