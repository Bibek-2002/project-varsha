'use client'

import { Plane, Battery, MapPin, Settings } from 'lucide-react'

export default function FleetPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <Plane className="w-16 h-16 text-blue-400 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-white mb-2">Fleet Management</h1>
        <p className="text-slate-400">Monitor and control drone operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Plane className="w-8 h-8 text-blue-400" />
            <div>
              <div className="text-white font-medium">Total Drones</div>
              <div className="text-2xl font-bold text-white">50</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Battery className="w-8 h-8 text-green-400" />
            <div>
              <div className="text-white font-medium">Operational</div>
              <div className="text-2xl font-bold text-green-400">48</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <MapPin className="w-8 h-8 text-yellow-400" />
            <div>
              <div className="text-white font-medium">In Mission</div>
              <div className="text-2xl font-bold text-yellow-400">12</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Settings className="w-8 h-8 text-slate-400" />
            <div>
              <div className="text-white font-medium">Maintenance</div>
              <div className="text-2xl font-bold text-slate-400">2</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Active Missions</h2>
        <div className="space-y-4">
          {[
            { id: 'OP-247', location: 'Karnataka K12', drones: 12, status: 'Seeding', progress: 65 },
            { id: 'OP-246', location: 'West Bengal W05', drones: 8, status: 'Transit', progress: 30 },
            { id: 'OP-245', location: 'Uttar Pradesh U12', drones: 6, status: 'Monitoring', progress: 100 },
          ].map((mission, index) => (
            <div key={index} className="bg-slate-900/50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-white font-medium">Mission {mission.id}</div>
                <div className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded text-sm">{mission.status}</div>
              </div>
              <div className="text-sm text-slate-400 mb-2">{mission.location} • {mission.drones} drones</div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${mission.progress}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}