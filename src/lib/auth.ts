import { User } from '~/interfaces'

const TOKEN_KEY = 'med_token'
const REFRESH_TOKEN_KEY = 'med_refresh_token'
const USER_KEY = 'med_user'

export const auth = {
  login: (token: string, refreshToken: string, user: User) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY)
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  },

  getUser: (): User | null => {
    const userStr = localStorage.getItem(USER_KEY)
    return userStr ? JSON.parse(userStr) : null
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY)
  },

  refreshToken: async (): Promise<boolean> => {
    const refreshToken = auth.getRefreshToken()
    if (!refreshToken) return false

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, you would call your refresh token endpoint
      const newToken = 'new_dummy_token_' + Date.now()
      localStorage.setItem(TOKEN_KEY, newToken)
      return true
    } catch (error) {
      auth.logout()
      return false
    }
  }
}