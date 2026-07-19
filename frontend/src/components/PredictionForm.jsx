import React, { useState } from 'react'
import { TextField, Button, MenuItem, Paper, Typography, Stack, Divider } from '@mui/material'
import { submitPrediction } from '../api/predictionApi'

const defaultForm = { age: '', weight: '', height: '', gender: 'M' }

export default function PredictionForm({ onResult, onReset }) {
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const fillDemo = () => {
    setError(null)
    setForm({
      age: '54',
      weight: '82',
      height: '168',
      gender: 'M',
    })
  }

  const resetForm = () => {
    setError(null)
    setForm(defaultForm)
    if (onReset) onReset()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const data = {
        age: Number(form.age),
        weight: Number(form.weight),
        height: Number(form.height),
        gender: form.gender,
      }
      const res = await submitPrediction(data)
      onResult(res)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Paper elevation={0} className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-6 md:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <Stack spacing={1.5} className="mb-6">
        <Typography variant="overline" className="text-cyan-700 font-semibold tracking-[0.2em]">
          Cardio risk intake
        </Typography>
        <Typography variant="h4" className="!font-semibold text-slate-900">
          Predict cardiac risk in seconds
        </Typography>
        <Typography variant="body2" className="text-slate-500 max-w-xl">
          Enter the core clinical inputs and generate a research-only prediction from the trained model.
        </Typography>
      </Stack>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField fullWidth label="Age" value={form.age} onChange={handleChange('age')} type="number" InputLabelProps={{ shrink: true }} />
          <TextField fullWidth label="Weight (kg)" value={form.weight} onChange={handleChange('weight')} type="number" InputLabelProps={{ shrink: true }} />
          <TextField fullWidth label="Height (cm)" value={form.height} onChange={handleChange('height')} type="number" InputLabelProps={{ shrink: true }} />
          <TextField select fullWidth label="Gender" value={form.gender} onChange={handleChange('gender')}>
            <MenuItem value={'M'}>Male</MenuItem>
            <MenuItem value={'F'}>Female</MenuItem>
          </TextField>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <Divider />

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="contained"
            type="submit"
            disabled={loading}
            className="!rounded-full !px-6 !py-3 !font-semibold !bg-gradient-to-r !from-cyan-600 !to-blue-600"
          >
            {loading ? 'Predicting...' : 'Predict risk'}
          </Button>
          <Button variant="outlined" type="button" onClick={fillDemo} className="!rounded-full !px-6 !py-3 !font-semibold">
            Demo data
          </Button>
          <Button variant="text" type="button" onClick={resetForm} className="!rounded-full !px-6 !py-3 !font-semibold">
            Clear form
          </Button>
        </div>
      </form>
    </Paper>
  )
}
