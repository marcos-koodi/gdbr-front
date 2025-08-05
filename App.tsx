import { CircularProgress } from './components/CircularProgress';
import { HorizontalProgressBar } from './components/HorizontalProgressBar';
import { DonutChart } from './components/DonutChart';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';

// Data for charts
const eudomanData = [
  { name: 'O-063', value: 50, color: '#3b82f6' },
  { name: 'O-064', value: 70, color: '#6366f1' },
  { name: 'O-065', value: 90, color: '#8b5cf6' }
];

const cycleTimeData = [
  { time: '8:00', planejado: 280, real: 285 },
  { time: '9:00', planejado: 285, real: 290 },
  { time: '10:00', planejado: 290, real: 295 },
  { time: '11:00', planejado: 295, real: 300 },
  { time: '12:00', planejado: 300, real: 305 },
  { time: '13:00', planejado: 305, real: 310 },
  { time: '14:00', planejado: 310, real: 315 },
  { time: '15:00', planejado: 315, real: 320 }
];

const setupLossData = [
  { name: 'O-063', realizado: 60, target: 40, color1: '#ef4444', color2: '#a855f7' },
  { name: 'O-064', realizado: 45, target: 65, color1: '#ef4444', color2: '#a855f7' },
  { name: 'O-065', realizado: 55, target: 50, color1: '#ef4444', color2: '#a855f7' }
];

const setupStartData = [
  { name: 'O-063', setup: 45, start: 65, target: 70 },
  { name: 'O-064', setup: 55, start: 75, target: 80 },
  { name: 'O-065', setup: 50, start: 85, target: 85 }
];

const defeitoData = [
  { name: 'Desgabeado', value: 50, color: '#3b82f6' },
  { name: 'Bolha', value: 20, color: '#8b5cf6' },
  { name: 'Falha na solda...', value: 15, color: '#06b6d4' },
  { name: 'Rejeit', value: 10, color: '#10b981' },
  { name: 'Falha na tinta', value: 5, color: '#f59e0b' }
];

const paradaNPData = [
  { name: 'Banheirao', value: 80, color: '#3b82f6' },
  { name: 'Mattheus', value: 20, color: '#8b5cf6' },
  { name: 'Parada Manut...', value: 15, color: '#06b6d4' },
  { name: 'Queda de ene...', value: 10, color: '#10b981' },
  { name: 'Quebra do co...', value: 5, color: '#f59e0b' }
];

const tempoUtilizadoData = [
  { name: 'Produzindo', value: 50, color: '#3b82f6' },
  { name: 'Setup', value: 20, color: '#8b5cf6' },
  { name: 'Parada NP', value: 15, color: '#06b6d4' },
  { name: 'Start', value: 10, color: '#10b981' },
  { name: 'Parada Progra...', value: 5, color: '#f59e0b' }
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 p-3 sm:p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6 lg:mb-8">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg sm:text-xl">TG</span>
          </div>
          <div className="text-blue-500 font-bold text-xl sm:text-2xl">GDBR</div>
        </div>
        <div>
          <h1 className="text-white text-lg sm:text-xl lg:text-2xl font-bold">EXTRUSÃO TPV</h1>
          <p className="text-gray-400 text-sm sm:text-base">Produzindo - O-063</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        {/* Top Section - Progress Bars and Productivity */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Progress Bars and Delays */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6">
            {/* Progress Bars */}
            <div className="bg-gray-800 rounded-lg p-4 sm:p-6 space-y-4 sm:space-y-6">
              <HorizontalProgressBar
                title="Planejado"
                segments={[
                  { value: 30, color: '#fbbf24' },
                  { value: 100, color: '#fbbf24' },
                  { value: 150, color: '#8b5cf6' },
                  { value: 280, color: '#fbbf24' }
                ]}
                timeLabels={['6:00', '7:00', '8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00']}
              />
              <HorizontalProgressBar
                title="Realizado"
                segments={[
                  { value: 30, color: '#fbbf24' },
                  { value: 50, color: '#ef4444' },
                  { value: 160, color: '#8b5cf6' },
                  { value: 230, color: '#fbbf24' },
                  { value: 50, color: '#ef4444' }
                ]}
                timeLabels={['6:00', '7:00', '8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00']}
              />
            </div>

            {/* Delays */}
            <div className="bg-gray-800 rounded-lg p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium text-sm sm:text-base">ATRASOS:</span>
                <span className="text-white text-xl sm:text-2xl font-bold">0:30:00</span>
              </div>
              <div className="mt-4">
                <div className="flex h-6 sm:h-8 bg-gray-700 rounded overflow-hidden">
                  <div className="bg-red-500 flex-1 flex items-center justify-center text-white font-medium text-sm">
                    50
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-6 mt-4 text-xs sm:text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-300">Tempo produzido</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300">Parada Programada</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                  <span className="text-gray-300">Parada NP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Productivity Circle */}
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6 flex flex-col items-center justify-center">
            <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">PRODUTIVIDADE</h3>
            <CircularProgress percentage={83} />
            <div className="mt-2 sm:mt-4 text-center">
              <p className="text-gray-400 text-xs sm:text-sm">CT ATUAL</p>
              <p className="text-white font-medium text-sm sm:text-base">456/456</p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* EUDOMAR Chart */}
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6">
            <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">EUDOMAR</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={eudomanData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>50%</span>
              <span>70%</span>
              <span>90%</span>
            </div>
          </div>

          {/* Cycle Time Chart */}
          <div className="sm:col-span-2 bg-gray-800 rounded-lg p-4 sm:p-6">
            <h3 className="text-white font-medium mb-2 sm:mb-4 text-xs sm:text-sm lg:text-base">22/04/2025 TEMPO DE CICLO PLANEJADO/REALIZADO</h3>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={cycleTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Line type="monotone" dataKey="planejado" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
                <Line type="monotone" dataKey="real" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex space-x-4 sm:space-x-6 mt-2 sm:mt-4 text-xs sm:text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-300">Planejado</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-300">Real</span>
              </div>
            </div>
          </div>

          {/* Setup Loss Chart */}
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6">
            <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">PERDA POR SETUP</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={setupLossData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Bar dataKey="realizado" fill="#ef4444" />
                <Bar dataKey="target" fill="#a855f7" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex space-x-4 sm:space-x-6 mt-2 sm:mt-4 text-xs sm:text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                <span className="text-gray-300">Realizado</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-300">Target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row - Donut Charts and Setup/Start */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <DonutChart title="DEFEITO" data={defeitoData} />
          <DonutChart title="PARADA NP" data={paradaNPData} />
          <DonutChart title="TEMPO UTILIZADO" data={tempoUtilizadoData} />

          {/* Setup/Start Chart */}
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6">
            <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">TEMPO SETUP/START</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={setupStartData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Bar dataKey="setup" fill="#3b82f6" />
                <Bar dataKey="start" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex flex-col sm:flex-row sm:space-x-4 lg:space-x-6 mt-2 sm:mt-4 text-xs sm:text-sm space-y-1 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-300">Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-300">Start</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-0.5 bg-gray-400"></div>
                <span className="text-gray-300">Target</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}