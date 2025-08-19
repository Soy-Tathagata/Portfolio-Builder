import { auth, currentUser } from '@clerk/nextjs/server'

class AuthService {
  async getCurrentUser() {
    try {
      const user = await currentUser()
      return user
    } catch (error) {
      console.error('Error getting current user:', error)
      return null
    }
  }

  async getUserId() {
    try {
      const { userId } = auth()
      return userId
    } catch (error) {
      console.error('Error getting user ID:', error)
      return null
    }
  }

  async isAuthenticated() {
    try {
      const { userId } = auth()
      return !!userId
    } catch (error) {
      console.error('Error checking authentication:', error)
      return false
    }
  }

  async getUserEmail() {
    try {
      const user = await this.getCurrentUser()
      return user?.emailAddresses?.[0]?.emailAddress || null
    } catch (error) {
      console.error('Error getting user email:', error)
      return null
    }
  }
}

export const authService = new AuthService()
