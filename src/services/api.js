// ─────────────────────────────────────────
//  FinControl — src/services/api.js
//  Central API service file
//  All HTTP communication with the backend
//  Built for degree defense — Cameroon 🇨🇲
// ─────────────────────────────────────────

// ── Base URL ──────────────────────────────
// During development: http://localhost:5000
// After deployment: replace with your live server URL
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// ── Get token from localStorage ───────────
function getToken() {
  return localStorage.getItem('fc-token')
}

// ── Central fetch helper ──────────────────
// Every API call goes through this function.
// It automatically attaches the JWT token
// and handles errors in one place.
async function request(endpoint, options = {}) {
  const token = getToken()

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config)

  // Parse the JSON body
  const data = await response.json()

  // If the server returned an error status, throw it
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`)
  }

  return data
}

// ─────────────────────────────────────────
//  AUTH API
//  Endpoints: /api/auth/...
// ─────────────────────────────────────────
export const authAPI = {

  // POST /api/auth/register
  // Register a new user account
  // Body: { firstName, lastName, email, password, currency }
  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  // POST /api/auth/login
  // Log in with email and password
  // Body: { email, password }
  // Returns: { token, user }
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  // GET /api/auth/me
  // Get the currently authenticated user's profile
  // Requires: JWT token
  getMe: () =>
    request('/auth/me'),

  // PUT /api/auth/profile
  // Update the authenticated user's profile
  // Body: { firstName, lastName, phone, city, currency }
  updateProfile: (profileData) =>
    request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  // PUT /api/auth/password
  // Change the authenticated user's password
  // Body: { currentPassword, newPassword }
  changePassword: (currentPassword, newPassword) =>
    request('/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // DELETE /api/auth/account
  // Permanently delete the authenticated user's account
  // and all associated data
  deleteAccount: () =>
    request('/auth/account', {
      method: 'DELETE',
    }),
}

// ─────────────────────────────────────────
//  TRANSACTIONS API
//  Endpoints: /api/transactions/...
// ─────────────────────────────────────────
export const transactionsAPI = {

  // GET /api/transactions
  // Get all transactions for the authenticated user
  // Optional query params:
  //   type=income|expense
  //   category=Food|Transport|...
  //   search=text
  //   sort=date-desc|date-asc|amount-desc|amount-asc
  //   page=1&limit=8
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString()
    return request(`/transactions${query ? `?${query}` : ''}`)
  },

  // GET /api/transactions/:id
  // Get a single transaction by its ID
  getById: (id) =>
    request(`/transactions/${id}`),

  // POST /api/transactions
  // Create a new transaction
  // Body: { description, amount, type, category, date }
  create: (transactionData) =>
    request('/transactions', {
      method: 'POST',
      body: JSON.stringify(transactionData),
    }),

  // PUT /api/transactions/:id
  // Update an existing transaction
  // Body: { description, amount, type, category, date }
  update: (id, transactionData) =>
    request(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(transactionData),
    }),

  // DELETE /api/transactions/:id
  // Delete a transaction by its ID
  delete: (id) =>
    request(`/transactions/${id}`, {
      method: 'DELETE',
    }),

  // GET /api/transactions/summary
  // Get summary statistics for the authenticated user:
  // total income, total expenses, net balance, count
  // Optional query param: month=2025-06
  getSummary: (month) =>
    request(`/transactions/summary${month ? `?month=${month}` : ''}`),

  // GET /api/transactions/export
  // Download all transactions as a CSV file
  exportCSV: async () => {
    const token = getToken()
    const response = await fetch(`${BASE_URL}/transactions/export`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!response.ok) throw new Error('Export failed')
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fincontrol-transactions-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  },
}

// ─────────────────────────────────────────
//  BUDGETS API
//  Endpoints: /api/budgets/...
// ─────────────────────────────────────────
export const budgetsAPI = {

  // GET /api/budgets
  // Get all budget categories for the authenticated user
  // Optional query param: month=2025-06
  // Returns budgets with real-time spent amounts
  // calculated from transaction records
  getAll: (month) =>
    request(`/budgets${month ? `?month=${month}` : ''}`),

  // POST /api/budgets
  // Create a new budget category limit
  // Body: { category, limit, month }
  create: (budgetData) =>
    request('/budgets', {
      method: 'POST',
      body: JSON.stringify(budgetData),
    }),

  // PUT /api/budgets/:id
  // Update an existing budget limit
  // Body: { limit }
  update: (id, budgetData) =>
    request(`/budgets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(budgetData),
    }),

  // DELETE /api/budgets/:id
  // Remove a budget category
  delete: (id) =>
    request(`/budgets/${id}`, {
      method: 'DELETE',
    }),

  // GET /api/budgets/alerts
  // Get all categories where spending is at 80%+ of limit
  // Used by Dashboard to show budget warnings
  getAlerts: () =>
    request('/budgets/alerts'),
}

// ─────────────────────────────────────────
//  GOALS API
//  Endpoints: /api/goals/...
// ─────────────────────────────────────────
export const goalsAPI = {

  // GET /api/goals
  // Get all savings goals for the authenticated user
  getAll: () =>
    request('/goals'),

  // GET /api/goals/:id
  // Get a single savings goal by its ID
  getById: (id) =>
    request(`/goals/${id}`),

  // POST /api/goals
  // Create a new savings goal
  // Body: { name, icon, color, target, saved, deadline, notes }
  create: (goalData) =>
    request('/goals', {
      method: 'POST',
      body: JSON.stringify(goalData),
    }),

  // PUT /api/goals/:id
  // Update an existing savings goal
  // Body: { name, icon, color, target, saved, deadline, notes }
  update: (id, goalData) =>
    request(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    }),

  // PATCH /api/goals/:id/contribute
  // Add a contribution amount to a savings goal
  // Body: { amount }
  // This endpoint adds the amount to the current saved value
  contribute: (id, amount) =>
    request(`/goals/${id}/contribute`, {
      method: 'PATCH',
      body: JSON.stringify({ amount }),
    }),

  // DELETE /api/goals/:id
  // Delete a savings goal
  delete: (id) =>
    request(`/goals/${id}`, {
      method: 'DELETE',
    }),
}

// ─────────────────────────────────────────
//  PREDICTIONS API
//  Endpoints: /api/predictions/...
// ─────────────────────────────────────────
export const predictionsAPI = {

  // GET /api/predictions
  // Run the linear regression prediction engine
  // on the authenticated user's transaction history
  // Returns predicted spending per category for next month
  // with confidence intervals and status flags
  // Requires at least 3 months of transaction history
  getPredictions: () =>
    request('/predictions'),

  // GET /api/predictions/accuracy
  // Get the historical accuracy of the prediction model
  // by comparing past predictions to actual spending
  // Returns accuracy percentage per month
  getAccuracy: () =>
    request('/predictions/accuracy'),

  // GET /api/predictions/trend
  // Get the monthly spending trend data used
  // to build the forecast chart
  // Returns actual + predicted data points for the chart
  getTrend: () =>
    request('/predictions/trend'),
}

// ─────────────────────────────────────────
//  REPORTS API
//  Endpoints: /api/reports/...
// ─────────────────────────────────────────
export const reportsAPI = {

  // GET /api/reports/monthly?month=2025-06
  // Get a full monthly financial report
  // Returns: income, expenses, savings, savingsRate,
  //   transactions count, category breakdown, top expenses,
  //   daily spending pattern
  getMonthly: (month) =>
    request(`/reports/monthly?month=${month}`),

  // GET /api/reports/yearly?year=2025
  // Get a full yearly financial overview
  // Returns: month-by-month income and expenses,
  //   yearly totals, average savings rate
  getYearly: (year) =>
    request(`/reports/yearly?year=${year}`),

  // GET /api/reports/networth
  // Get the net worth trend over time
  // Returns: monthly net worth values
  getNetWorth: () =>
    request('/reports/networth'),

  // GET /api/reports/export?month=2025-06
  // Download a full monthly report as CSV
  exportCSV: async (month) => {
    const token = getToken()
    const response = await fetch(`${BASE_URL}/reports/export?month=${month}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!response.ok) throw new Error('Export failed')
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fincontrol-report-${month}.csv`
    a.click()
    URL.revokeObjectURL(url)
  },
}

// ─────────────────────────────────────────
//  DASHBOARD API
//  Endpoints: /api/dashboard/...
// ─────────────────────────────────────────
export const dashboardAPI = {

  // GET /api/dashboard
  // Get all data needed to render the Dashboard page
  // in a single optimized request instead of
  // making 4-5 separate API calls.
  // Returns: {
  //   kpis: { balance, income, expenses, savingsRate },
  //   monthlyChart: [...],
  //   categoryChart: [...],
  //   recentTransactions: [...],
  //   budgetAlerts: [...],
  //   prediction: { total, nextMonth }
  // }
  getData: () =>
    request('/dashboard'),
}

// ─────────────────────────────────────────
//  SETTINGS API
//  Endpoints: /api/settings/...
// ─────────────────────────────────────────
export const settingsAPI = {

  // PUT /api/settings/notifications
  // Save the user's notification preferences
  // Body: { budgetAlerts, weeklyReport, goalMilestones,
  //         emailUpdates, predictions }
  updateNotifications: (preferences) =>
    request('/settings/notifications', {
      method: 'PUT',
      body: JSON.stringify(preferences),
    }),

  // PUT /api/settings/preferences
  // Save the user's app preferences
  // Body: { currency, language, theme }
  updatePreferences: (preferences) =>
    request('/settings/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferences),
    }),
}

// ─────────────────────────────────────────
//  DEFAULT EXPORT
//  Import everything from one place:
//
//  import {
//    authAPI,
//    transactionsAPI,
//    budgetsAPI,
//    goalsAPI,
//    predictionsAPI,
//    reportsAPI,
//    dashboardAPI,
//    settingsAPI,
//  } from '../services/api'
// ─────────────────────────────────────────
export default {
  auth:         authAPI,
  transactions: transactionsAPI,
  budgets:      budgetsAPI,
  goals:        goalsAPI,
  predictions:  predictionsAPI,
  reports:      reportsAPI,
  dashboard:    dashboardAPI,
  settings:     settingsAPI,
}