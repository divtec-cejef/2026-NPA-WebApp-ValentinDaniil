<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, register } from '@/stores/auth'

const router = useRouter()

const tab = ref('connexion')
const formRef = ref()
const pseudo = ref('')
const email = ref('')
const password = ref('')
const confirmation = ref('')
const showPassword = ref(false)
const error = ref('')

const rules = {
  required: v => !!v || 'Champ obligatoire',
  email: v => /.+@.+\..+/.test(v) || 'E-mail invalide',
  min: v => (v ?? '').length >= 4 || '4 caractères minimum',
  same: v => v === password.value || 'Les mots de passe ne correspondent pas',
}

async function submit () {
  error.value = ''
  const { valid } = await formRef.value.validate()
  if (!valid) return

  const result = tab.value === 'connexion'
      ? login(email.value, password.value)
      : register(pseudo.value, email.value, password.value)

  if (result.success) router.push('/')
  else error.value = result.message
}
</script>

<template>
  <v-card class="mx-auto" max-width="460">
    <v-tabs v-model="tab" grow @update:model-value="error = ''">
      <v-tab value="connexion">Connexion</v-tab>
      <v-tab value="inscription">Inscription</v-tab>
    </v-tabs>

    <v-card-text>
      <v-form ref="formRef" @submit.prevent="submit">
        <v-text-field
            v-if="tab === 'inscription'"
            v-model="pseudo"
            class="mb-2"
            label="Pseudo"
            :rules="[rules.required]"
        />
        <v-text-field
            v-model="email"
            autocomplete="email"
            class="mb-2"
            label="E-mail"
            :rules="[rules.required, rules.email]"
            type="email"
        />
        <v-text-field
            v-model="password"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            class="mb-2"
            label="Mot de passe"
            :rules="tab === 'inscription' ? [rules.required, rules.min] : [rules.required]"
            :type="showPassword ? 'text' : 'password'"
            @click:append-inner="showPassword = !showPassword"
        />
        <v-text-field
            v-if="tab === 'inscription'"
            v-model="confirmation"
            class="mb-2"
            label="Confirmer le mot de passe"
            :rules="[rules.required, rules.same]"
            :type="showPassword ? 'text' : 'password'"
        />

        <v-alert v-if="error" class="mb-4" density="compact" type="error">{{ error }}</v-alert>

        <v-btn block color="primary" type="submit">
          {{ tab === 'connexion' ? 'Se connecter' : 'Créer mon compte' }}
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>