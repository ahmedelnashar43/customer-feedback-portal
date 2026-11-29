const ONLINE_THRESHOLD_MINUTES = 5;
const STORAGE_KEY = 'customer-feedback-user-activity';

export function normalizeUserActivityEntries(entries = {}, now = Date.now()) {
  const normalized = {};

  Object.entries(entries || {}).forEach(([key, entry]) => {
    if (!entry || typeof entry !== 'object') return;

    const lastActivityTime = entry.lastActivityTime
      ? new Date(entry.lastActivityTime).getTime()
      : 0;
    const isOnline = Boolean(entry.lastActivityTime) && now - lastActivityTime < ONLINE_THRESHOLD_MINUTES * 60 * 1000;

    normalized[key] = {
      ...entry,
      status: isOnline ? 'online' : 'offline',
    };
  });

  return normalized;
}

export function buildUserActivityEntries(entries = {}, user, now = Date.now()) {
  if (!user?.email) {
    return normalizeUserActivityEntries(entries, now);
  }

  const nextEntries = {
    ...normalizeUserActivityEntries(entries, now),
    [user.email]: {
      email: user.email,
      name: user.displayName || user.email,
      lastActivityTime: new Date(now).toISOString(),
      role: user.role || 'unknown',
      status: 'online',
      userId: user.uid || user.email,
    },
  };

  return normalizeUserActivityEntries(nextEntries, now);
}

export function loadPersistedUserActivity(workspaceId, now = Date.now()) {
  if (typeof window === 'undefined' || !workspaceId) {
    return normalizeUserActivityEntries({}, now);
  }

  try {
    const stored = window.localStorage.getItem(`${STORAGE_KEY}:${workspaceId}`);
    if (!stored) {
      return normalizeUserActivityEntries({}, now);
    }

    const parsed = JSON.parse(stored);
    return normalizeUserActivityEntries(parsed, now);
  } catch (error) {
    return normalizeUserActivityEntries({}, now);
  }
}

export function persistUserActivity(workspaceId, entries = {}) {
  if (typeof window === 'undefined' || !workspaceId) {
    return;
  }

  window.localStorage.setItem(`${STORAGE_KEY}:${workspaceId}`, JSON.stringify(entries));
}

export function sortUserActivityEntries(entries = []) {
  return [...entries].sort((a, b) => {
    const aTime = a?.lastActivityTime ? new Date(a.lastActivityTime).getTime() : 0;
    const bTime = b?.lastActivityTime ? new Date(b.lastActivityTime).getTime() : 0;
    return bTime - aTime;
  });
}
