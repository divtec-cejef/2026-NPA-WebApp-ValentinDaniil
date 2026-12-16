import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'edgerunners',
    themes: {
      edgerunners: {
        dark: true,
        colors: {
          background: '#0b0b12',
          surface: '#15151f',
          primary: '#fcee0a',
          secondary: '#00f0ff',
          error: '#ff2a6d',
        },
      },
    },
  },
})
