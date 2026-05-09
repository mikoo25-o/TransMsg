import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Campaigns
export const getCampaigns   = ()             => api.get('/campaigns/')
export const getCampaign    = (id)           => api.get(`/campaigns/${id}`)
export const createCampaign = (data)         => api.post('/campaigns/', data)
export const updateStatus   = (id, status)   => api.patch(`/campaigns/${id}/status?status=${status}`)
export const scheduleCampaign = (id)         => api.post(`/campaigns/${id}/schedule`)
export const deleteCampaign = (id)           => api.delete(`/campaigns/${id}`)

// Accounts
export const getAccounts    = ()             => api.get('/accounts/')
export const createAccount  = (data)         => api.post('/accounts/', data)
export const toggleAccount  = (id)           => api.patch(`/accounts/${id}/toggle`)
export const deleteAccount  = (id)           => api.delete(`/accounts/${id}`)

// Translation
export const getLanguages   = ()             => api.get('/translate/languages')
export const translateText  = (data)         => api.post('/translate/', data)
export const translateBulk  = (data)         => api.post('/translate/bulk', data)

// Analytics
export const getOverview    = ()             => api.get('/analytics/overview')
export const getDeliveryLogs = (limit = 20) => api.get(`/analytics/delivery-logs?limit=${limit}`)
export const getCampaignsSummary = ()        => api.get('/analytics/campaigns-summary')

export default api
