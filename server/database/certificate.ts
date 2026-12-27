// Nitro returns .crt assets as text in development and Uint8Array in builds.
export function decodeDatabaseCertificate(value: unknown): string {
  const certificate = typeof value === 'string'
    ? value
    : value instanceof Uint8Array ? new TextDecoder().decode(value) : ''
  if (!certificate.includes('-----BEGIN CERTIFICATE-----')) {
    throw new Error('DATABASE_CERTIFICATE_MISSING')
  }
  return certificate
}
