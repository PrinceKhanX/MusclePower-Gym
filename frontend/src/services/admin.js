import api from './api.js'

export const adminService = {
  async getMembers() {
    const res = await api.get('/members')
    return res.data
  },

  async getMember(id) {
    const res = await api.get(`/members/${id}`)
    return res.data
  },

  async createMember(data) {
    const res = await api.post('/members', data)
    return res.data
  },

  async updateMember(id, data) {
    const res = await api.put(`/members/${id}`, data)
    return res.data
  },

  async deleteMember(id) {
    const res = await api.delete(`/members/${id}`)
    return res.data
  },

  async getPrograms() {
    const res = await api.get('/programs')
    return res.data
  },

  async getProgram(id) {
    const res = await api.get(`/programs/${id}`)
    return res.data
  },

  async createProgram(data) {
    const res = await api.post('/programs', data)
    return res.data
  },

  async updateProgram(id, data) {
    const res = await api.put(`/programs/${id}`, data)
    return res.data
  },

  async deleteProgram(id) {
    const res = await api.delete(`/programs/${id}`)
    return res.data
  },

  async getPlans() {
    const res = await api.get('/plans')
    return res.data
  },

  async getPlan(id) {
    const res = await api.get(`/plans/${id}`)
    return res.data
  },

  async createPlan(data) {
    const res = await api.post('/plans', data)
    return res.data
  },

  async updatePlan(id, data) {
    const res = await api.put(`/plans/${id}`, data)
    return res.data
  },

  async deletePlan(id) {
    const res = await api.delete(`/plans/${id}`)
    return res.data
  },

  async getMemberships() {
    const res = await api.get('/memberships')
    return res.data
  },

  async getMembership(id) {
    const res = await api.get(`/memberships/${id}`)
    return res.data
  },

  async createMembership(data) {
    const res = await api.post('/memberships', data)
    return res.data
  },

  async updateMembership(id, data) {
    const res = await api.put(`/memberships/${id}`, data)
    return res.data
  },

  async deleteMembership(id) {
    const res = await api.delete(`/memberships/${id}`)
    return res.data
  },

  async getStats() {
    const res = await api.get('/dashboard/stats')
    return res.data
  },
}
