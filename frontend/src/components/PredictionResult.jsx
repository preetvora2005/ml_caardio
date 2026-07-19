import React from 'react'
import { Typography, Paper, Button, Chip, Stack } from '@mui/material'

export default function PredictionResult({ result, onReset }) {
  if (!result) {
    return (
      <Paper className="rounded-3xl border border-dashed border-slate-300 bg-white/70 backdrop-blur p-6 shadow-none">
        <Stack spacing={1.2}>
          <Typography variant="h6" className="!font-semibold text-slate-900">
            No prediction yet
          </Typography>
          <Typography variant="body2" className="text-slate-500">
            Fill in the form and hit Predict risk to generate a result. Demo data is available if you want a quick preview.
          </Typography>
        </Stack>
      </Paper>
    )
  }

  const band = result.risk_percentage > 66 ? 'High' : result.risk_percentage > 33 ? 'Moderate' : 'Low'
  return (
    <Paper className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <Stack spacing={2}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <Typography variant="overline" className="text-slate-500 tracking-[0.2em]">
              Prediction result
            </Typography>
            <Typography variant="h5" className="!font-semibold text-slate-900">
              {band} risk profile
            </Typography>
          </div>
          <Chip label={`${result.risk_percentage.toFixed(1)}%`} color={result.risk_percentage > 66 ? 'error' : result.risk_percentage > 33 ? 'warning' : 'success'} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <Typography variant="body2" className="text-slate-500">Risk probability</Typography>
            <Typography variant="h4" className="!font-bold text-slate-900">{result.risk_percentage.toFixed(2)}%</Typography>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <Typography variant="body2" className="text-slate-500">Confidence</Typography>
            <Typography variant="h4" className="!font-bold text-slate-900">{Math.round(result.confidence * 100)}%</Typography>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Predictions are for research/educational use. Consult healthcare professionals for medical decisions.
        </div>

        {onReset && (
          <Button variant="outlined" onClick={onReset} className="!rounded-full !self-start">
            Clear prediction
          </Button>
        )}
      </Stack>
    </Paper>
  )
}
