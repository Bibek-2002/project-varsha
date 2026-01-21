import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  change?: string
  icon: LucideIcon
  status?: 'live' | 'normal'
  trend?: 'up' | 'down'
}

export default function MetricCard({ title, value, change, icon: Icon, status, trend }: MetricCardProps) {
  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:bg-slate-800/70 transition">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-slate-400 text-sm font-medium">{title}</div>
          <div className="text-3xl font-bold text-white mt-2">{value}</div>
          {change && (
            <div className="flex items-center space-x-1 mt-2">
              {trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
              {trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
              <span className="text-sm text-slate-400">{change}</span>
            </div>
          )}
          {status === 'live' && (
            <div className="flex items-center space-x-1 mt-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-400">Live</span>
            </div>
          )}
        </div>
        <div className="bg-blue-600/20 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-blue-400" />
        </div>
      </div>
    </div>
  )
}
