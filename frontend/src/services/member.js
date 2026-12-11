import api from './api.js'

export const memberService = {
  async getMe() {
    const res = await api.get('/members/me')
    return res.data
  },

  async updateMe(data) {
    const res = await api.put('/members/me', data)
    return res.data
  },
}
