class PortfolioService {
  async getPersonalDetails() {
    const response = await fetch('/api/portfolio/personal')
    if (!response.ok) throw new Error('Failed to fetch personal details')
    return response.json()
  }

  async savePersonalDetails(data) {
    const response = await fetch('/api/portfolio/personal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) throw new Error('Failed to save personal details')
    return response.json()
  }

  async getEducation() {
    const response = await fetch('/api/portfolio/education')
    if (!response.ok) throw new Error('Failed to fetch education')
    return response.json()
  }

  async addEducation(data) {
    const response = await fetch('/api/portfolio/education', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) throw new Error('Failed to add education')
    return response.json()
  }

  async getProjects() {
    const response = await fetch('/api/portfolio/projects')
    if (!response.ok) throw new Error('Failed to fetch projects')
    return response.json()
  }

  async addProject(data) {
    const response = await fetch('/api/portfolio/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) throw new Error('Failed to add project')
    return response.json()
  }

  async getExperience() {
    const response = await fetch('/api/portfolio/experience')
    if (!response.ok) throw new Error('Failed to fetch experience')
    return response.json()
  }

  async addExperience(data) {
    const response = await fetch('/api/portfolio/experience', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) throw new Error('Failed to add experience')
    return response.json()
  }

  async getFullPortfolio() {
    const response = await fetch('/api/portfolio')
    if (!response.ok) throw new Error('Failed to fetch portfolio')
    return response.json()
  }
}
//   async getDashboardStats() {
//    const response = await fetch('/api/portfolio/stats')
//   if (!response.ok) throw new Error('Failed to fetch dashboard stats')
//   return response.json()
// }

export const portfolioService = new PortfolioService()
