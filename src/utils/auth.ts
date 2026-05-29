const USER_ID_KEY = ''

export function getCurrentUserId(): string | null {
  return localStorage.getItem(USER_ID_KEY)
}

export function isAuthenticated(): boolean {
  const id = getCurrentUserId()
  return !!id && id.trim().length > 0
}

export function login(userId: string): void {
  localStorage.setItem(USER_ID_KEY, userId)
}

export function logout(): void {
  localStorage.removeItem(USER_ID_KEY)
}
