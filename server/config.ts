import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { loadEnvFile } from 'node:process'

// Existing environment variables always take precedence over local settings.
if (existsSync(resolve('.env'))) loadEnvFile('.env')
