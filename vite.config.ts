import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const environment = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> }
}).process?.env ?? {}
const repositoryName = environment.GITHUB_REPOSITORY?.split('/')[1]

export default defineConfig({
  base: environment.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/',
  plugins: [react()],
})