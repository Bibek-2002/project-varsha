import { MapPin, Clock, BarChart3, Sprout, CloudRain } from 'lucide-react'

interface PredictionCardProps {
  priority: number
  location: string
  time: string
  confidence: number
  farms: number
  rainfall: string
  status: 'deploy' | 'scheduled' | 'monitoring'
}

export default function PredictionCard({
  priority,
  location,
  time,
  confidence,
  farms,
  rainfall,
  status
}: PredictionCardProps) {
  
  const getBorderColor = () => {
    if (status === 'deploy') return 'border-red-500'
    if (status === 'scheduled') return 'border-yellow-500'
    return 'border-green-500'
  }

  const getStatusColor = () => {
    if (status === 'deploy') return 'bg-red-500/20 text-red-300'
    if (status === 'scheduled') return 'bg-yellow-500/20 text-yellow-300'
    return 'bg-green-500/20 text-green-300'
  }

  return (
    <div className={`bg-slate-900/50 border-l-4 ${getBorderColor()} rounded-lg p-4 space-y-3`}>
      <div className="flex items-start justify-between">
        <div className="font-semibold text-white">Priority #{priority}</div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor()}`}>
          {status.toUpperCase()}
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center space-x-2 text-slate-300">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-slate-300">
          <Clock className="w-4 h-4" />
          <span>{time} ahead</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-4 h-4 text-slate-300" />
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400">Confidence</span>
              <span className="text-white font-medium">{confidence}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-slate-300">
          <Sprout className="w-4 h-4" />
          <span>{farms} farms affected</span>
        </div>

        <div className="flex items-center space-x-2 text-slate-300">
          <CloudRain className="w-4 h-4" />
          <span>Expected: {rainfall}</span>
        </div>
      </div>

      <div className="flex space-x-2 pt-2">
        {status === 'deploy' && (
          <>
            <button className="flex-1 bg-blue-600 text-white py-2 rounded text-sm font-medium hover:bg-blue-500 transition">
              Deploy Now
            </button>
            <button className="px-4 bg-slate-700 text-slate-300 py-2 rounded text-sm hover:bg-slate-600 transition">
              Details
            </button>
          </>
        )}
        {status === 'scheduled' && (
          <>
            <button className="flex-1 bg-yellow-600/20 text-yellow-300 py-2 rounded text-sm font-medium border border-yellow-600/30">
              Scheduled
            </button>
            <button className="px-4 bg-slate-700 text-slate-300 py-2 rounded text-sm hover:bg-slate-600 transition">
              Details
            </button>
          </>
        )}
        {status === 'monitoring' && (
          <>
            <button className="flex-1 bg-slate-700 text-slate-300 py-2 rounded text-sm hover:bg-slate-600 transition">
              Monitor
            </button>
            <button className="px-4 bg-blue-600/20 text-blue-300 py-2 rounded text-sm border border-blue-600/30">
              Partner Fleet
            </button>
          </>
        )}
      </div>
    </div>
  )
}
