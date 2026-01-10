// T011 - Environment variable validation with build-time checks

const requiredEnvVars = [
  'NEXT_PUBLIC_API_BASE_URL',
  'NEXT_PUBLIC_BETTER_AUTH_URL',
  'BETTER_AUTH_SECRET',
  'DATABASE_URL',
] as const;

function validateEnv() {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables:\n${missing.map((k) => `  - ${k}`).join('\n')}\n\n` +
        `Please check .env.example and create .env.local with required values.`
    );
  }
}

// Run validation at build time (skip in test environment)
if (process.env.NODE_ENV !== 'test') {
  validateEnv();
}

export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL!,
  betterAuthUrl: process.env.NEXT_PUBLIC_BETTER_AUTH_URL!,
  betterAuthSecret: process.env.BETTER_AUTH_SECRET!,
  databaseUrl: process.env.DATABASE_URL!,
} as const;
