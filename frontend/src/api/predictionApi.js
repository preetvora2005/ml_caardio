import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL || '/api'

export async function submitPrediction(patientData) {
  try {
    const resp = await axios.post(`${BASE}/predict`, patientData, { timeout: 5000 })
    return resp.data
  } catch (err) {
    if (err.response) {
      // server responded with a status
      throw new Error(err.response.data?.message || 'Server error')
    } else if (err.request) {
      // no response
      throw new Error('Backend is unavailable. Make sure the Flask API is running on port 5000.')
    } else {
      throw new Error(err.message)
    }
  }
}
