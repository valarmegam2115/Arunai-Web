// Central API configuration for production readiness
// In production, Vite environment variables (VITE_API_URL) can be set via Vercel / hosting provider.
// If not specified, it falls back to localhost:5000 for local development.

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
