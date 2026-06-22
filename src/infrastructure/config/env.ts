/**
 * Centralised environment-variable access.
 * Only infrastructure is allowed to read process.env.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;
