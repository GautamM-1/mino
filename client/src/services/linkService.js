import { apiClient } from './apiClient'

export const linkService = {
  async getLinks({ page = 1, limit = 20, search = '', status = 'all' } = {}) {
    const params = { page, limit }
    if (status && status !== 'all') params.status = status
    if (search.trim()) params.search = search.trim()

    const { data } = await apiClient.get('/links', { params })
    return {
      links: data?.data?.links || [],
      pagination: data?.data?.pagination || {
        page,
        limit,
        total: 0,
        totalPages: 1,
      },
    }
  },

  async getLinkById(id) {
    const { data } = await apiClient.get(`/links/${id}`)
    return data?.data
  },

  async createLink({ originalUrl, customAlias, title, expiresAt }) {
    const body = { originalUrl: originalUrl.trim() }
    if (customAlias && customAlias.trim()) body.customAlias = customAlias.trim()
    if (title && title.trim()) body.title = title.trim()
    if (expiresAt) body.expiresAt = expiresAt

    const { data } = await apiClient.post('/links', body)
    return data?.data
  },

  async updateLink(id, updates) {
    const { data } = await apiClient.patch(`/links/${id}`, updates)
    return data?.data
  },

  async deleteLink(id) {
    await apiClient.delete(`/links/${id}`)
    return true
  },
}
