'use client'

import { Brain, TrendingUp, AlertTriangle } from 'lucide-react'

export default function PredictionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <Brain className="w-16 h-16 text-blue-400 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-white mb-2">AI Engine</h1>
        <p className="text-slate-400">Advanced rainfall prediction and analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Prediction Models</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
              <div>
                <div className="text-white font-medium">Neural Network v2.1</div>
                <div className="text-sm text-slate-400">87% accuracy</div>
              </div>
              <div className="px-3 py-1 bg-green-500/20 text-green-300 rounded text-sm">Active</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
              <div>
                <div className="text-white font-medium">Ensemble Model</div>
                <div className="text-sm text-slate-400">82% accuracy</div>
              </div>
              <div className="px-3 py-1 bg-slate-700 text-slate-300 rounded text-sm">Standby</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Model Performance</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <div>
                <div className="text-white font-medium">Accuracy Trend</div>
                <div className="text-sm text-green-400">+2.3% this month</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-white font-medium">False Positives</div>
                <div className="text-sm text-yellow-400">12% (target: &lt;10%)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}