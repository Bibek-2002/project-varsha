'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, CloudRain, Users, Plane, Brain } from 'lucide-react'
import MetricCard from '@/components/MetricCard'
import PredictionCard from '@/components/PredictionCard'
import ActivityFeed from '@/components/ActivityFeed'

export default function Dashboard() {
  const [activeOps, setActiveOps] = useState(3)

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOps(() => Math.floor(Math.random() * 2) + 2)
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

      {/* Alert Banner */}
      <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="font-semibold text-yellow-200">HIGH PRIORITY PREDICTION</div>
            <div className="text-sm text-yellow-100 mt-1">
              Rain cloud formation predicted in 4 hours | Location: Karnataka (15.5°N, 75.2°E) | Confidence: 87%
            </div>
            <div className="mt-3 flex space-x-3">
              <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-400 transition">
                View Details
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-500 transition">
                Deploy Drones
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Operations"
          value={activeOps}
          change="+2 today"
          icon={CloudRain}
          status="live"
        />
        <MetricCard
          title="Predictions Today"
          value="7"
          change="85% avg confidence"
          icon={Brain}
        />
        <MetricCard
          title="Drone Fleet"
          value="24/50"
          change="48% active"
          icon={Plane}
        />
        <MetricCard
          title="Farmers Protected"
          value="12,450"
          change="+120 today"
          icon={Users}
          trend="up"
        />
      </div>

      {/* Main Content - 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column - Map (2/3 width) */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Prediction Map - Live</h2>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded text-sm">
                  Satellite
                </button>
                <button className="px-3 py-1 bg-slate-700 text-slate-300 rounded text-sm">
                  Tactical
                </button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-96 bg-slate-900 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🗺️</div>
                  <div className="text-slate-400 text-sm">Interactive map would load here</div>
                  <div className="text-slate-500 text-xs mt-1">(Leaflet.js integration)</div>
                </div>
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-slate-800/90 backdrop-blur p-3 rounded-lg text-sm space-y-2">
                <div className="font-semibold text-white mb-2">Legend</div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-slate-300">High Priority (4-6h)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-slate-300">Medium Priority (6-12h)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-slate-300">Monitoring (12-24h)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Plane className="w-3 h-3 text-blue-400" />
                  <span className="text-slate-300">Active Drone Swarm</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Predictions (1/3 width) */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Upcoming Predictions</h2>

            <div className="space-y-4">
              <PredictionCard
                priority={1}
                location="Karnataka, Zone K12"
                time="4 hours"
                confidence={87}
                farms={450}
                rainfall="35-45mm"
                status="deploy"
              />

              <PredictionCard
                priority={2}
                location="West Bengal, Zone W05"
                time="8 hours"
                confidence={73}
                farms={320}
                rainfall="25-35mm"
                status="scheduled"
              />

              <PredictionCard
                priority={3}
                location="Uttar Pradesh, Zone U12"
                time="18 hours"
                confidence={65}
                farms={280}
                rainfall="20-30mm"
                status="monitoring"
              />
            </div>

            <button className="w-full mt-4 py-2 bg-blue-600/20 text-blue-300 rounded-lg hover:bg-blue-600/30 transition text-sm">
              View All Predictions →
            </button>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <ActivityFeed />

      {/* Quick Stats Bar */}
      <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-slate-400">System Status</div>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">All Systems Operational</span>
            </div>
          </div>
          <div>
            <div className="text-slate-400">Fleet Health</div>
            <div className="text-white font-medium mt-1">50/50 Operational</div>
          </div>
          <div>
            <div className="text-slate-400">Next Prediction Cycle</div>
            <div className="text-white font-medium mt-1">18 minutes</div>
          </div>
        </div>
      </div>

    </div>
  )
}
