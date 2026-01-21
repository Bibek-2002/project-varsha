'use client'

import { useState } from 'react'
import { Clock, CloudRain, Plane, BarChart3, RefreshCw } from 'lucide-react'

interface Activity {
  time: string
  message: string
  icon: 'cloud' | 'drone' | 'chart' | 'refresh'
  type: 'success' | 'info' | 'warning'
}

export default function ActivityFeed() {
  const [activities] = useState<Activity[]>([
    {
      time: '10:45 AM',
      message: 'Drone Fleet #3 deployed to Zone A2 | 12 drones airborne, ETA 2 hours',
      icon: 'drone',
      type: 'info'
    },
    {
      time: '09:30 AM',
      message: 'Rainfall confirmed at Zone B1 | Measured: 38mm | Expected: 35mm | Success rate: 108%',
      icon: 'cloud',
      type: 'success'
    },
    {
      time: '08:15 AM',
      message: 'AI Model updated with new satellite data (INSAT-3D) | Prediction accuracy: 84% (↑2%)',
      icon: 'refresh',
      type: 'info'
    },
    {
      time: '07:00 AM',
      message: 'Daily report generated | Operations: 2 | Success: 2 | Rate: 100%',
      icon: 'chart',
      type: 'success'
    },
  ])

  const getIcon = (iconType: Activity['icon']) => {
    switch(iconType) {
      case 'cloud': return <CloudRain className="w-5 h-5" />
      case 'drone': return <Plane className="w-5 h-5" />
      case 'chart': return <BarChart3 className="w-5 h-5" />
      case 'refresh': return <RefreshCw className="w-5 h-5" />
      default: return <Clock className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: Activity['type']) => {
    switch(type) {
      case 'success': return 'text-green-400'
      case 'warning': return 'text-yellow-400'
      default: return 'text-blue-400'
    }
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Recent Activity</h2>
        <button className="text-sm text-blue-400 hover:text-blue-300">View Full Log →</button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-slate-700/30 transition">
            <div className={`${getTypeColor(activity.type)} flex-shrink-0 mt-0.5`}>
              {getIcon(activity.icon)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Clock className="w-3 h-3 text-slate-500" />
                <span className="text-sm text-slate-400">{activity.time}</span>
              </div>
              <div className="text-sm text-slate-200">{activity.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}