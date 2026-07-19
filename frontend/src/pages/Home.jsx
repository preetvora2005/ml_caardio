import React, { useState } from 'react'
import { Typography, Paper } from '@mui/material'
import PredictionForm from '../components/PredictionForm'
import PredictionResult from '../components/PredictionResult'
import RiskMeter from '../components/RiskMeter'

export default function Home() {
  const [result, setResult] = useState(null)
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-900 px-6 py-8 md:px-10 md:py-12 text-white shadow-[0_20px_60px_rgba(15,23,42,0.2)]">
        <div className="max-w-3xl space-y-4">
          <Typography variant="overline" className="!text-cyan-200 tracking-[0.2em]">
            CardioML dashboard
          </Typography>
          <Typography variant="h3" className="!font-black leading-tight">
            Fast cardiovascular risk screening with a cleaner, calmer workflow.
          </Typography>
          <Typography variant="body1" className="!text-slate-200 max-w-2xl">
            Use the form to generate a prediction, inspect the gauge, and review the model metrics. Demo and reset actions are wired so the interface stays interactive.
          </Typography>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
          <PredictionForm
            onResult={setResult}
            onReset={() => setResult(null)}
          />
        </div>

        <div className="xl:col-span-2 space-y-4">
          <RiskMeter riskPercentage={result ? result.risk_percentage : 0} />
          <PredictionResult result={result} onReset={() => setResult(null)} />

          <Paper className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-5">
            <Typography variant="subtitle2" className="!font-semibold text-slate-900 mb-2">
              Live workflow
            </Typography>
            <div className="space-y-2 text-sm text-slate-600">
              <p>1. Fill the form or use demo data.</p>
              <p>2. Submit to call the Flask API.</p>
              <p>3. Review the gauge and explanation.</p>
            </div>
          </Paper>
        </div>
      </div>
    </div>
  )
}
