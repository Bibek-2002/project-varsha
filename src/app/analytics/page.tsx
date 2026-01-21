'use client'

import { BarChart3, TrendingUp, Calendar, Target } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <BarChart3 className="w-16 h-16 text-blue-400 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-slate-400">Historical data and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="w-8 h-8 text-green-400" />
            <div>
              <div className="text-white font-medium">Success Rate</div>
              <div className="text-2xl font-bold text-green-400">94.2%</div>
            </div>
          </div>
          <div className="text-sm text-slate-400">Last 30 days</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-8 h-8 text-blue-400" />
            <div>
              <div className="text-white font-medium">Avg Rainfall</div>
              <div className="text-2xl font-bold text-blue-400">42mm</div>
            </div>
          </div>
          <div className="text-sm text-slate-400">Per operation</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Calendar className="w-8 h-8 text-purple-400" />
            <div>
              <div className="text-white font-medium">Operations</div>
              <div className="text-2xl font-bold text-purple-400">127</div>
            </div>
          </div>
          <div className="text-sm text-slate-400">This year</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <BarChart3 className="w-8 h-8 text-yellow-400" />
            <div>
              <div className="text-white font-medium">Farms Protected</div>
              <div className="text-2xl font-bold text-yellow-400">45.2K</div>
            </div>
          </div>
          <div className="text-sm text-slate-400">Total impact</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Monthly Performance</h2>
          <div className="space-y-4">
            {[
              { month: 'January', operations: 12, success: 92 },
              { month: 'February', operations: 15, success: 95 },
              { month: 'March', operations: 18, success: 96 },
              { month: 'April', operations: 22, success: 94 },
            ].map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="text-white font-medium">{data.month}</div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-slate-400">{data.operations} ops</div>
                  <div className="text-sm text-green-400">{data.success}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Regional Impact</h2>
          <div className="space-y-4">
            {[
              { region: 'Karnataka', operations: 45, impact: 'High' },
              { region: 'West Bengal', operations: 32, impact: 'Medium' },
              { region: 'Uttar Pradesh', operations: 28, impact: 'High' },
              { region: 'Maharashtra', operations: 22, impact: 'Low' },
            ].map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="text-white font-medium">{data.region}</div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-slate-400">{data.operations} ops</div>
                  <div className={`text-sm px-2 py-1 rounded ${data.impact === 'High' ? 'bg-green-500/20 text-green-300' : data.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-slate-500/20 text-slate-300'}`}>
                    {data.impact}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}