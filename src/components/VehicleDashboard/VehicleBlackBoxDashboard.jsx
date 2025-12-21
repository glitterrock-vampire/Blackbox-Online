import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { 
  AlertTriangle, Activity, MapPin, Clock, Zap, 
  Wifi, Battery, HardDrive, Thermometer, Radio, Bell 
} from 'lucide-react';

const VehicleBlackBoxDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [liveData, setLiveData] = useState({
    accelX: 0,
    accelY: 9.81,
    accelZ: 0,
    gyroX: 0,
    gyroY: 0,
    gyroZ: 0,
    speed: 45,
    temperature: 38,
    battery: 87,
    gpsLat: 18.0145,
    gpsLon: -76.8026,
    crashDetected: false
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        accelX: (Math.random() - 0.5) * 2,
        accelY: 9.81 + (Math.random() - 0.5) * 0.5,
        accelZ: (Math.random() - 0.5) * 0.3,
        gyroX: (Math.random() - 0.5) * 20,
        gyroY: (Math.random() - 0.5) * 20,
        gyroZ: (Math.random() - 0.5) * 20,
        speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 5),
        temperature: 35 + Math.random() * 5,
        battery: Math.max(20, prev.battery - Math.random() * 0.1)
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Mock data for charts
  const sensorHistory = Array.from({ length: 20 }, (_, i) => ({
    time: `${i}s`,
    accelX: (Math.random() - 0.5) * 2,
    accelY: 9.8 + (Math.random() - 0.5),
    accelZ: (Math.random() - 0.5) * 0.5,
    gyroX: (Math.random() - 0.5) * 30,
    gyroY: (Math.random() - 0.5) * 30,
    gyroZ: (Math.random() - 0.5) * 30
  }));

  const crashHistory = [
    { date: '2025-07-15', time: '14:23:45', severity: 'Major', location: '18.0145,-76.8026', speed: '65 km/h', response: '8.3s' },
    { date: '2025-06-22', time: '09:12:33', severity: 'Minor', location: '18.0234,-76.7945', speed: '32 km/h', response: '11.2s' },
    { date: '2025-05-08', time: '22:45:12', severity: 'Major', location: '17.9823,-76.8156', speed: '78 km/h', response: '7.9s' }
  ];

  const deviceStats = {
    totalCrashes: 3,
    avgResponseTime: '9.4s',
    uptime: '99.2%',
    totalDistance: '2,847 km',
    drivingTime: '87.3 hrs',
    harshEvents: 12
  };

  const vehicleInfo = {
    name: 'Honda Civic 2018',
    vin: 'JH2RC50857M200001',
    licensePlate: 'JM 1234',
    owner: 'Andre Walters',
    installDate: '2025-07-01',
    deviceId: 'ESP32-001',
    firmwareVersion: 'v2.3.1'
  };

  const eventDistribution = [
    { name: 'Normal', value: 94, color: '#10b981' },
    { name: 'Hard Brake', value: 3, color: '#f59e0b' },
    { name: 'Crash', value: 2, color: '#ef4444' },
    { name: 'Pothole', value: 1, color: '#6366f1' }
  ];

  const StatCard = ({ icon: Icon, label, value, unit, color, trend }) => (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200" style={{ borderLeftColor: color, borderLeftWidth: '4px' }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wide">{label}</p>
          <p className="text-3xl font-bold mt-2 text-white" style={{ color }}>
            {value}
            {unit && <span className="text-lg ml-1">{unit}</span>}
          </p>
          {trend && <p className="text-xs text-slate-500 mt-1 font-medium">{trend}</p>}
        </div>
        <Icon className="w-12 h-12 opacity-30" style={{ color }} />
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={AlertTriangle} label="Total Crashes" value={deviceStats.totalCrashes} color="#ef4444" trend="Last 6 months" />
        <StatCard icon={Clock} label="Avg Response" value={deviceStats.avgResponseTime} color="#3b82f6" trend="↓ 1.2s improvement" />
        <StatCard icon={Zap} label="System Uptime" value={deviceStats.uptime} color="#8b5cf6" trend="Last 30 days" />
        <StatCard icon={Activity} label="Total Distance" value={deviceStats.totalDistance} color="#10b981" trend="Since installation" />
      </div>

      {/* Real-time Sensor Data */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
          <Activity className="w-5 h-5 text-cyan-400" />
          Real-Time Sensor Data - {vehicleInfo.name}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sensorHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', color: '#f1f5f9' }} />
            <Legend />
            <Line type="monotone" dataKey="accelX" stroke="#ef4444" name="Accel X (g)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="accelY" stroke="#10b981" name="Accel Y (g)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="accelZ" stroke="#3b82f6" name="Accel Z (g)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Event Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-white">Event Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={eventDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {eventDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', color: '#f1f5f9' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-white">Vehicle Information</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">Vehicle</span>
              <span className="font-bold text-white">{vehicleInfo.name}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">License Plate</span>
              <span className="font-bold font-mono text-cyan-400">{vehicleInfo.licensePlate}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">Device ID</span>
              <span className="font-bold font-mono text-sm text-cyan-400">{vehicleInfo.deviceId}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">Firmware</span>
              <span className="font-bold text-sm text-emerald-400">{vehicleInfo.firmwareVersion}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">Install Date</span>
              <span className="font-bold text-white">{vehicleInfo.installDate}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/30">
              <span className="text-slate-300 font-medium">Owner</span>
              <span className="font-bold text-white">{vehicleInfo.owner}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLiveMonitoring = () => (
    <div className="space-y-6">
      {/* Live Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-red-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Accel X</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.accelX.toFixed(2)}</p>
          <p className="text-xs text-slate-400">g-force</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Accel Y</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.accelY.toFixed(2)}</p>
          <p className="text-xs text-slate-400">g-force</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Accel Z</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.accelZ.toFixed(2)}</p>
          <p className="text-xs text-slate-400">g-force</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Speed</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.speed.toFixed(0)}</p>
          <p className="text-xs text-slate-400">km/h</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Temp</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.temperature.toFixed(1)}</p>
          <p className="text-xs text-slate-400">°C</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <Battery className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Battery</span>
          </div>
          <p className="text-2xl font-bold text-white">{liveData.battery.toFixed(0)}</p>
          <p className="text-xs text-slate-400">%</p>
        </div>
      </div>

      {/* Gyroscope Data */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
          <Radio className="w-5 h-5 text-purple-400" />
          Gyroscope Data (Angular Velocity)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={sensorHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" label={{ value: '°/s', angle: -90, position: 'insideLeft' }} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', color: '#f1f5f9' }} />
            <Legend />
            <Area type="monotone" dataKey="gyroX" stackId="1" stroke="#f59e0b" fill="#fbbf24" name="Gyro X" />
            <Area type="monotone" dataKey="gyroY" stackId="2" stroke="#8b5cf6" fill="#a78bfa" name="Gyro Y" />
            <Area type="monotone" dataKey="gyroZ" stackId="3" stroke="#06b6d4" fill="#22d3ee" name="Gyro Z" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* GPS Location */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
          <MapPin className="w-5 h-5 text-red-400" />
          Current GPS Location
        </h3>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600/30">
          <p className="text-lg font-mono text-cyan-400">
            Latitude: {liveData.gpsLat.toFixed(6)}°, Longitude: {liveData.gpsLon.toFixed(6)}°
          </p>
          <a
            href={`https://maps.google.com/?q=${liveData.gpsLat},${liveData.gpsLon}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-block transition-colors"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  );

  const renderCrashHistory = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border border-slate-700/50">
        <div className="p-6 border-b border-slate-700/50">
          <h3 className="text-xl font-bold flex items-center gap-2 text-white">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            Crash Event History
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Speed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Response Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Location</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/30 divide-y divide-slate-700/30">
              {crashHistory.map((crash, idx) => (
                <tr key={idx} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{crash.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{crash.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      crash.severity === 'Major' ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                    }`}>
                      {crash.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{crash.speed}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{crash.response}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <a href={`https://maps.google.com/?q=${crash.location}`} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      View Map →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderDevices = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
          <HardDrive className="w-5 h-5 text-blue-400" />
          Device Information & Status
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Device Info */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-4 uppercase tracking-wide">Vehicle Details</h4>
            <div className="space-y-3">
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 font-medium">Vehicle</span>
                <span className="font-semibold text-white">{vehicleInfo.name}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 font-medium">VIN</span>
                <span className="font-mono text-sm text-cyan-400">{vehicleInfo.vin}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 font-medium">License Plate</span>
                <span className="font-semibold text-cyan-400">{vehicleInfo.licensePlate}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 font-medium">Owner</span>
                <span className="font-semibold text-white">{vehicleInfo.owner}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 font-medium">Installation Date</span>
                <span className="font-semibold text-emerald-400">{vehicleInfo.installDate}</span>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-4 uppercase tracking-wide">System Status</h4>
            <div className="space-y-3">
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 flex items-center gap-2 font-medium">
                  <HardDrive className="w-4 h-4" />
                  Device ID
                </span>
                <span className="font-mono text-sm text-cyan-400">{vehicleInfo.deviceId}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 flex items-center gap-2 font-medium">
                  <Zap className="w-4 h-4" />
                  Firmware Version
                </span>
                <span className="font-semibold text-emerald-400">{vehicleInfo.firmwareVersion}</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 flex items-center gap-2 font-medium">
                  <Battery className="w-4 h-4" />
                  Battery Level
                </span>
                <span className="font-semibold text-emerald-400">{liveData.battery.toFixed(0)}%</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 flex items-center gap-2 font-medium">
                  <Wifi className="w-4 h-4" />
                  Connection Status
                </span>
                <span className="font-semibold text-emerald-400">Active (BLE/WiFi)</span>
              </div>
              <div className="flex justify-between py-3 px-4 bg-slate-700/50 rounded-lg border border-slate-600/30">
                <span className="text-slate-300 flex items-center gap-2 font-medium">
                  <Clock className="w-4 h-4" />
                  Last Data Sync
                </span>
                <span className="font-semibold text-emerald-400">Just now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 pt-6 border-t border-slate-700/50">
          <h4 className="font-semibold text-slate-200 mb-4 uppercase tracking-wide">Quick Actions</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button className="bg-blue-500/20 text-blue-300 py-3 px-4 rounded-lg hover:bg-blue-500/30 transition-all duration-200 font-medium border border-blue-500/30">
              Download Logs
            </button>
            <button className="bg-purple-500/20 text-purple-300 py-3 px-4 rounded-lg hover:bg-purple-500/30 transition-all duration-200 font-medium border border-purple-500/30">
              Check Updates
            </button>
            <button className="bg-green-500/20 text-green-300 py-3 px-4 rounded-lg hover:bg-green-500/30 transition-all duration-200 font-medium border border-green-500/30">
              Run Diagnostics
            </button>
            <button className="bg-orange-500/20 text-orange-300 py-3 px-4 rounded-lg hover:bg-orange-500/30 transition-all duration-200 font-medium border border-orange-500/30">
              Configure Device
            </button>
          </div>
        </div>

        {/* System Health */}
        <div className="mt-6 pt-6 border-t border-slate-700/50">
          <h4 className="font-semibold text-slate-200 mb-4 uppercase tracking-wide">System Health</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="font-semibold text-emerald-300">MPU6050 IMU</span>
              </div>
              <p className="text-sm text-slate-300">Operating normally</p>
              <p className="text-xs text-slate-400 mt-1">Last calibration: 2 days ago</p>
            </div>
            <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="font-semibold text-emerald-300">SIM808 GPS/GSM</span>
              </div>
              <p className="text-sm text-slate-300">Signal: Excellent</p>
              <p className="text-xs text-slate-400 mt-1">GPS fix: 8 satellites</p>
            </div>
            <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="font-semibold text-emerald-300">SD Card Storage</span>
              </div>
              <p className="text-sm text-slate-300">23.4 GB available</p>
              <p className="text-xs text-slate-400 mt-1">Write speed: Normal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white shadow-2xl border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Universal Vehicle Black Box
              </h1>
              <p className="text-slate-300 mt-1 font-medium">Real-Time Crash Detection & Emergency Alert System</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-emerald-400/50 shadow-lg" />
                  <span className="text-sm font-semibold text-emerald-300">System Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['overview', 'live', 'crashes', 'devices'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-semibold text-sm transition-all duration-200 ${
                  activeTab === tab
                    ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'live' && renderLiveMonitoring()}
        {activeTab === 'crashes' && renderCrashHistory()}
        {activeTab === 'devices' && renderDevices()}
      </div>

      {/* Footer */}
      <div className="bg-slate-800/30 border-t border-slate-700/50 mt-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <p className="font-medium">© 2025 Andre Delano Walters | UWI Mona Campus</p>
            <div className="flex items-center gap-4">
              <span className="text-cyan-400 font-mono">ESP32-WROOM-32 | FreeRTOS</span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-400">Crash Detection Accuracy: 94%</span>
              <span className="text-slate-500">•</span>
              <span className="text-blue-400">Avg Response: 10.1s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleBlackBoxDashboard;
