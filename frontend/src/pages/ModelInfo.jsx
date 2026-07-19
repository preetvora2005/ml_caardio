import React from 'react'
import { Paper, Typography, Button, Chip } from '@mui/material'
import { Link } from 'react-router-dom'

export default function ModelInfo() {
  return (
    <Paper className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-6 md:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <Typography variant="overline" className="text-cyan-700 tracking-[0.2em] font-semibold">
            Model overview
          </Typography>
          <Typography variant="h4" className="!font-semibold text-slate-900">
            GradientBoostingClassifier
          </Typography>
          <Typography variant="body2" className="text-slate-500 max-w-2xl mt-2">
            This page summarizes the current benchmarked model and its target metrics for the CardioML prediction workflow.
          </Typography>
        </div>

        <Button component={Link} to="/" variant="contained" className="!rounded-full !px-5 !py-3 !font-semibold !bg-slate-900">
          Back to dashboard
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-50 p-5">
          <Typography variant="body2" className="text-slate-500">Accuracy</Typography>
          <Typography variant="h4" className="!font-bold text-slate-900">73.1%</Typography>
          <Chip label="Target met" color="success" size="small" className="mt-3" />
        </div>
        <div className="rounded-2xl bg-slate-50 p-5">
          <Typography variant="body2" className="text-slate-500">F1 Score</Typography>
          <Typography variant="h4" className="!font-bold text-slate-900">71.7%</Typography>
          <Chip label="Balanced performance" color="warning" size="small" className="mt-3" />
        </div>
        <div className="rounded-2xl bg-slate-50 p-5">
          <Typography variant="body2" className="text-slate-500">ROC AUC</Typography>
          <Typography variant="h4" className="!font-bold text-slate-900">79.7%</Typography>
          <Chip label="Strong ranking" color="info" size="small" className="mt-3" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-cyan-100 bg-cyan-50/80 p-5 text-sm text-cyan-950">
        The current model is a gradient boosting baseline intended for research and demo use. The backend serves the saved model from <code>ml-service/models/model.joblib</code>.
      </div>
    </Paper>
  )
}
