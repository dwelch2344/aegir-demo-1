/**
 * Environment variable helpers.
 * Use these instead of accessing process.env directly for consistent
 * error messages and default value handling.
 */

export function getEnv(key: string, fallback?: string): string | undefined {
  return process.env[key] ?? fallback
}

export function requireEnv(key: string): string {
  const value = process.env[key]
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value
}
