/**
 * Host-app mode for embedding Agent Canvas inside the Cortex AI platform.
 *
 * In this mode the host application owns authentication and backend
 * selection, so the canvas must not show its own onboarding, API-key entry,
 * or backend-management UI. A single backend is seeded from the host
 * configuration (build-time env or `window.__CORTEX_CONFIG__`).
 */
export function isCortexHostMode(): boolean {
  return import.meta.env.VITE_CORTEX_HOST_MODE === "true";
}

type CortexRuntimeConfig = {
  backendUrl?: string;
  sessionKey?: string;
};

function getRuntimeConfig(): CortexRuntimeConfig | null {
  if (typeof window === "undefined") return null;
  return (
    (window as unknown as { __CORTEX_CONFIG__?: CortexRuntimeConfig })
      .__CORTEX_CONFIG__ ?? null
  );
}

export function getCortexBackendUrl(): string | null {
  return getRuntimeConfig()?.backendUrl?.trim() || null;
}

export function getCortexSessionKey(): string | null {
  return getRuntimeConfig()?.sessionKey?.trim() || null;
}
