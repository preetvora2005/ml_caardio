import React from 'react'

export default function RiskMeter({ riskPercentage = 0 }) {
  const clamped = Math.max(0, Math.min(100, Number(riskPercentage) || 0))
  const angle = (clamped / 100) * 180
  const band = clamped > 66 ? 'high' : clamped > 33 ? 'moderate' : 'low'
  const accent = band === 'high' ? 'from-rose-500 to-red-600' : band === 'moderate' ? 'from-amber-400 to-yellow-500' : 'from-emerald-400 to-green-500'
  const textColor = band === 'high' ? 'text-rose-600' : band === 'moderate' ? 'text-amber-600' : 'text-emerald-600'

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Risk meter</p>
          <h3 className="text-lg font-semibold text-slate-900">Current prediction</h3>
        </div>
        <span className={`rounded-full bg-gradient-to-r ${accent} px-3 py-1 text-xs font-semibold text-white`}>
          {band.toUpperCase()}
        </span>
      </div>

      <div className="relative mx-auto h-44 max-w-sm">
        <svg viewBox="0 0 100 50" className="h-full w-full">
          <path d="M5,45 A45,45 0 0,1 95,45" stroke="#e2e8f0" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path
            d="M5,45 A45,45 0 0,1 95,45"
            stroke="url(#meterGradient)"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${angle}, 180`}
          />
          <defs>
            <linearGradient id="meterGradient" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor={clamped > 66 ? '#f43f5e' : clamped > 33 ? '#f59e0b' : '#34d399'} />
              <stop offset="100%" stopColor={clamped > 66 ? '#dc2626' : clamped > 33 ? '#eab308' : '#16a34a'} />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-x-0 bottom-6 flex flex-col items-center">
          <div className={`text-5xl font-black leading-none ${textColor}`}>{clamped.toFixed(0)}%</div>
          <p className="mt-2 text-sm text-slate-500">Estimated cardiovascular risk</p>
        </div>
      </div>
    </div>
  )
}
