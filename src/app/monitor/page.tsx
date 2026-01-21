'use client'

import { useState } from 'react'
import { Pause, Play, CheckCircle, Clock } from 'lucide-react'

export default function MonitorPage() {
  const [isActive] = useState(true)
  const [elapsedTime] = useState('2h 15m')

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">

      {/* Operation Header */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-white">OPERATION #247</h1>
              <div className="flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-300 text-sm font-medium">LIVE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 text-sm">
              <div>
                <div className="text-slate-400">Location</div>
                <div className="text-white font-medium">Karnataka, Zone K12</div>
                <div className="text-slate-500 text-xs">15.5°N, 75.2°E</div>
              </div>
              <div>
                <div className="text-slate-400">Started</div>
                <div className="text-white font-medium">{elapsedTime} ago</div>
              </div>
              <div>
                <div className="text-slate-400">Status</div>
                <div className="text-yellow-400 font-medium">CLOUD SEEDING IN PROGRESS</div>
              </div>
              <div>
                <div className="text-slate-400">Operator</div>
                <div className="text-white font-medium">AI-Auto</div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition flex items-center space-x-2">
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isActive ? 'Pause' : 'Resume'}</span>
            </button>
            <button className="px-4 py-2 bg-red-600/20 text-red-300 border border-red-600/30 rounded-lg hover:bg-red-600/30 transition">
              End Operation
            </button>
          </div>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Operation Timeline</h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-6 left-0 w-full h-0.5 bg-slate-700"></div>
          <div className="absolute top-6 left-0 w-1/2 h-0.5 bg-blue-500"></div>

          {/* Timeline Steps */}
          <div className="relative grid grid-cols-5 gap-4">
            {[
              { label: 'AI Prediction', time: 'HOUR 0', status: 'complete', detail: '87% confidence' },
              { label: 'Drones Dispatched', time: 'HOUR 1', status: 'complete', detail: '12 units' },
              { label: 'Cloud Seeding', time: 'HOUR 2', status: 'active', detail: 'In progress' },
              { label: 'Rainfall Expected', time: 'HOUR 4', status: 'pending', detail: '2 hours' },
              { label: 'Impact Measured', time: 'HOUR 6', status: 'pending', detail: '4 hours' },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 ${step.status === 'complete' ? 'bg-green-500' : ''} ${step.status === 'active' ? 'bg-blue-500 animate-pulse' : ''} ${step.status === 'pending' ? 'bg-slate-700' : ''}`}>
                  {step.status === 'complete' && <CheckCircle className="w-6 h-6 text-white" />}
                  {step.status === 'active' && <div className="w-6 h-6 rounded-full border-4 border-white"></div>}
                  {step.status === 'pending' && <Clock className="w-6 h-6 text-slate-400" />}
                </div>
                <div className="text-xs text-slate-500 mb-1">{step.time}</div>
                <div className="text-sm font-medium text-white mb-1">{step.label}</div>
                <div className="text-xs text-slate-400">{step.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Live Map */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Operation Map - Real-Time</h2>
          <div className="relative h-96 bg-slate-900 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <div className="text-slate-400 text-sm">Live drone positions</div>
                <div className="text-slate-500 text-xs mt-1">(Map with animated markers)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Drone Status */}
        <div className="space-y-6">

          {/* Environmental Conditions */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Environmental Conditions</h2>

            <div className="space-y-4">
              {[
                { label: 'Temperature', value: '-4.2°C', target: '-5°C', percent: 84, optimal: true },
                { label: 'Humidity', value: '82%', target: '80%+', percent: 82, optimal: true },
                { label: 'Wind Speed', value: '3.2 m/s', target: '2-5 m/s', percent: 64, optimal: true },
                { label: 'Cloud Thickness', value: '1,245m', target: '1000m+', percent: 100, optimal: true },
              ].map((condition, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-300">{condition.label}</span>
                      {condition.optimal && <CheckCircle className="w-4 h-4 text-green-400" />}
                    </div>
                    <div className="text-white font-medium">{condition.value}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${condition.percent}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-400 w-16 text-right">{condition.target}</div>
                  </div>
                </div>
              ))}

              <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300 font-medium">All conditions favorable for cloud seeding</span>
                </div>
                <div className="text-xs text-green-400/70 mt-1">Last update: 30 seconds ago</div>
              </div>
            </div>
          </div>

          {/* Drone Fleet Status */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Drone Fleet Status</h2>

            <div className="space-y-3">
              {[
                { id: 'D12', battery: 78, altitude: '3,480m', payload: 50 },
                { id: 'D15', battery: 82, altitude: '3,520m', payload: 45 },
                { id: 'D18', battery: 76, altitude: '3,455m', payload: 52 },
              ].map((drone, index) => (
                <div key={index} className="bg-slate-900/50 p-3 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-white">Drone #{drone.id}</div>
                    <div className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">
                      Operational
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-slate-400">Altitude</div>
                      <div className="text-white font-medium">{drone.altitude}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Battery</div>
                      <div className="text-white font-medium">{drone.battery}%</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Payload</div>
                      <div className="text-white font-medium">{drone.payload}%</div>
                    </div>
                  </div>
                </div>
              ))}

              <button className="w-full py-2 bg-slate-700 text-slate-300 rounded text-sm hover:bg-slate-600 transition">
                View All 12 Drones →
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}