/* Press Start 2P font license
Copyright 2012 The Press Start 2P Project Authors (cody@zone38.net), with Reserved Font Name "Press Start 2P".

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
import React, { useEffect, useState } from 'react';
import { Activity, Cpu, MapPin, Radio, LayoutDashboard, List, Pause, Play, Navigation, HardDrive, Battery, Bell, Database, Clock, FileText, Zap } from 'lucide-react';

// All readings and events in this module are illustrative, deterministic demo data.
const samples = [
  { speed: 42, battery: 87, temp: 38, ax: 0.14, ay: 9.76, az: 0.08, gx: 1.2, gy: -0.7, gz: 0.4, lat: 18.0145, lon: -76.8026 },
  { speed: 44, battery: 87, temp: 39, ax: 0.21, ay: 9.81, az: 0.11, gx: 1.5, gy: -0.4, gz: 0.8, lat: 18.0151, lon: -76.8018 },
  { speed: 41, battery: 86, temp: 38, ax: -0.12, ay: 9.79, az: 0.17, gx: 0.8, gy: 0.2, gz: 0.3, lat: 18.0158, lon: -76.8009 },
  { speed: 43, battery: 86, temp: 38, ax: 0.07, ay: 9.83, az: -0.04, gx: 1.1, gy: -0.3, gz: 0.6, lat: 18.0163, lon: -76.8002 },
  { speed: 45, battery: 86, temp: 39, ax: 0.18, ay: 9.78, az: 0.09, gx: 1.4, gy: -0.6, gz: 0.5, lat: 18.0169, lon: -76.7994 },
  { speed: 42, battery: 85, temp: 39, ax: 0.03, ay: 9.80, az: 0.12, gx: 0.9, gy: 0.1, gz: 0.4, lat: 18.0174, lon: -76.7986 }
];

const events = [
  { id: 'EVT-104', type: 'Impact', level: 'Critical', time: '10:42:18', detail: 'Confirmed impact', outcome: 'Delivered (simulated)', window: '10 s before / 20 s after' },
  { id: 'EVT-103', type: 'Pothole', level: 'Notice', time: '10:37:06', detail: 'Short vertical vibration', outcome: 'Not required', window: '10 s before / 20 s after' },
  { id: 'EVT-102', type: 'Impact', level: 'Warning', time: '10:21:44', detail: 'Driver canceled alert', outcome: 'Canceled', window: '10 s before / 20 s after' },
  { id: 'EVT-101', type: 'Harsh braking', level: 'Warning', time: '10:12:30', detail: 'Deceleration threshold exceeded', outcome: 'Not required', window: '10 s before / 20 s after' }
];
const devices = [
  ['ESP32', 'Controller', Cpu], ['MPU6050', 'Motion sensor', Activity],
  ['SIM7600G-H', 'LTE / GNSS', Radio], ['DS3231', 'Real-time clock', Clock],
  ['SD CARD', 'Local storage', HardDrive]
];
const scenarios = [
  ['normal', 'Normal driving'], ['impact', 'Impact and alert'],
  ['cancel', 'Canceled impact'], ['offline', 'Network unavailable'], ['backup', 'Backup power']
];
const tabs = [
  ['overview', 'Overview', LayoutDashboard], ['telemetry', 'Telemetry', Activity],
  ['events', 'Event log', List], ['location', 'Location', MapPin], ['devices', 'Devices', Cpu],
  ['alerts', 'Alerts', Bell], ['records', 'Data record', Database]
];

function Panel({ title, code, children, className = '' }) {
  return <section className={'vb-panel ' + className}>
    <div className="vb-panel-head"><h2>{title}</h2><span>{code}</span></div>{children}
  </section>;
}

function Trace({ values, color, min, max }) {
  const points = values.map((v, i) => [8 + i * 584 / (values.length - 1), 120 - (v - min) / (max - min) * 108]);
  const line = points.map(([x,y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ');
  return <svg className="vb-trace" viewBox="0 0 600 132" preserveAspectRatio="none" role="img" aria-label="Sample sensor trace">
    {[12,39,66,93,120].map(y => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#274456" strokeDasharray="3 5" />)}
    {Array.from({length: 11}, (_, i) => <line key={i} x1={i*60} x2={i*60} y1="0" y2="132" stroke="#20364a" />)}
    <polygon points={'8,128 ' + line + ' 592,128'} fill={color} opacity=".10" />
    <polyline points={line} fill="none" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
  </svg>;
}

function MapPanel({ sample, data, large }) {
  return <Panel title="Location tracker" code="GPS / 03" className={large ? 'vb-map-large' : ''}>
    <div className="vb-map">
      <svg viewBox="0 0 400 185" preserveAspectRatio="xMidYMid slice" aria-label="Illustrative route map">
        <defs><pattern id="vb-streets" width="44" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <rect width="44" height="34" fill="#101b30" /><path d="M0 0H44 M0 0V34" stroke="#28425a" strokeWidth="5" />
          <path d="M5 7H38V27H5Z" fill="#16263c" stroke="#20334a" />
        </pattern></defs>
        <rect width="400" height="185" fill="url(#vb-streets)" />
        <path d="M-20 148 Q80 105 170 120 T430 45" stroke="#35536a" strokeWidth="12" fill="none" />
        <path d="M-20 148 Q80 105 170 120 T430 45" stroke="#1c3247" strokeWidth="7" fill="none" />
        <path d="M45 147 L102 128 L155 121 L201 112 L230 91 L277 78 L319 69" fill="none" stroke="#00d9ef" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="319" cy="69" r="12" fill="#00d9ef" opacity=".2" /><circle cx="319" cy="69" r="6" fill="#73f2ff" stroke="#0b192a" strokeWidth="2" />
      </svg>
      <span className="vb-map-label"><Navigation size={12} /> KINGSTON, JM</span>
    </div>
    <div className="vb-coords"><span>LAT {sample.lat.toFixed(4)}</span><span>LON {sample.lon.toFixed(4)}</span></div>
    <p className="vb-muted vb-small">Illustrative route · simulated GPS · {data.gps_fix_valid ? 'valid fix' : 'last known position (stale)'}</p>
  </Panel>;
}

function EventPanel({ full = false, currentEvent }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const allEvents = currentEvent ? [currentEvent, ...events] : events;
  const visible = allEvents.filter(e => filter === 'All' || e.level === filter);
  return <Panel title="Event monitor" code="LOG / 04">
    {full && <div className="vb-filters">{['All','Critical','Warning','Notice'].map(f => <button key={f} className={filter === f ? 'selected' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>}
    <div className="vb-events">{(full ? visible : allEvents.slice(0,3)).map(e => <div key={e.id}>
      <button className="vb-event vb-event-button" aria-expanded={selected === e.id} onClick={() => setSelected(selected === e.id ? null : e.id)}>
      <span className={'vb-event-dot ' + e.level.toLowerCase()} />
      <div><strong>{e.type}</strong><small>{full ? e.id + ' · ' + e.detail : e.id}</small></div>
      <div className="vb-event-end"><span className={'vb-level ' + e.level.toLowerCase()}>{e.level}</span><small>{e.time}</small></div>
      </button>
      {selected === e.id && <div className="vb-event-detail"><div>Recording <b>{e.window}</b></div><div>Alert <b>{e.outcome}</b></div><div>Source <b>Simulated</b></div></div>}
    </div>)}</div>
  </Panel>;
}

function DevicePanel({ data }) {
  return <Panel title="Device status" code="SYS / 05"><div className="vb-devices">
    {devices.map(([name, desc, Icon]) => <div className="vb-device" key={name}><Icon size={19} /><div><strong>{name}</strong><small>{desc}</small></div><span className={'vb-online ' + (name === 'SIM7600G-H' && data.lte_status === 'Offline' ? 'offline' : '')}>● {name === 'SIM7600G-H' && data.lte_status === 'Offline' ? 'OFFLINE' : 'SIM'}</span></div>)}
  </div></Panel>;
}

function makeSnapshot(sample, tick, scenario, cancelAt) {
  const elapsed = Math.min(tick, 35);
  const incident = ['impact', 'cancel', 'offline'].includes(scenario);
  const age = elapsed - 6;
  const confirmed = incident && age >= 0;
  const canceled = confirmed && ((scenario === 'cancel' && age >= 3) || (cancelAt !== null && tick >= cancelAt));
  const detector = !incident || elapsed < 5 ? 'Armed' : elapsed === 5 ? 'Candidate' : age === 0 ? 'Confirmed' : age < 2 ? 'Lockout' : 'Armed';
  const alert = !confirmed ? 'Standby' : canceled ? 'Canceled' : age < 10 ? 'Awaiting cancellation' : scenario === 'offline' ? 'Failed · no network' : 'Delivered';
  const backup = scenario === 'backup';
  const offline = scenario === 'offline';
  const fixAge = offline ? 18000 + elapsed * 1000 : 800;
  return {
    schema_version: '2.0-demo', device_id: 'DEMO-001', sequence: tick + 1,
    timestamp_utc: new Date(Date.UTC(2026, 11, 27, 15, 0, 0) + tick * 1000).toISOString(),
    elapsed_ms: tick * 1000, record_type: confirmed && age === 0 ? 'event' : 'sample',
    accel_x: sample.ax / 9.80665, accel_y: sample.ay / 9.80665, accel_z: sample.az / 9.80665,
    gyro_x: sample.gx, gyro_y: sample.gy, gyro_z: sample.gz,
    latitude: fixAge < 10000 ? sample.lat : null, longitude: fixAge < 10000 ? sample.lon : null, gps_fix_valid: fixAge < 10000, gps_fix_age_ms: fixAge,
    speed: sample.speed / 3.6, event_state: detector, event_id: confirmed ? 'DEMO-EVENT' : null,
    battery_voltage: backup ? 7.6 : 8.1, signal_dbm: offline ? null : -78,
    storage_status: 'ok', power_source: backup ? 'Battery backup' : 'Vehicle 12 V',
    lte_status: offline ? 'Offline' : 'Connected', alert_status: alert,
    countdown: confirmed && !canceled && age < 10 ? 10 - age : 0,
    recording: confirmed ? age < 20 ? 'Capturing post-event' : 'Window complete' : 'Rolling buffer',
    event_age: confirmed ? age : null, detector_version: 'V2 · demo'
  };
}

function Readout({ rows }) {
  return <div className="vb-readout">{rows.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div>;
}

function SystemPanels({ data }) {
  return <div className="vb-system-grid">
    <Panel title="Power system" code="PWR / 06">
      <div className="vb-panel-icon"><Zap size={19}/> {data.power_source}</div>
      <Readout rows={[['Backup pack', data.battery_voltage.toFixed(1) + ' V'], ['Supply rails', '3.3 V / 3.8 V'], ['Source', data.power_source === 'Battery backup' ? 'Backup active' : 'Vehicle active']]}/>
    </Panel>
    <Panel title="Crash detector" code="DET / 07">
      <div className="vb-panel-icon"><Activity size={19}/> {data.event_state}</div>
      <Readout rows={[['IMU sampling', '100 Hz'], ['Hit window', '30 / 100 ms'], ['Lockout', '2 s'], ['Detector', data.detector_version]]}/>
    </Panel>
    <Panel title="Event recording" code="SD / 08">
      <div className="vb-panel-icon"><HardDrive size={19}/> {data.recording}</div>
      {data.event_age !== null && <div className="vb-record-progress" role="progressbar" aria-label="Post-event recording" aria-valuemin={0} aria-valuemax={20} aria-valuenow={Math.min(data.event_age,20)}><i style={{width: Math.min(data.event_age / 20 * 100, 100) + '%'}}/></div>}
      <Readout rows={[['Pre-event', '10 s'], ['Post-event', '20 s'], ['Storage', data.storage_status], ['Log rate', '10 Hz']]}/>
    </Panel>
    <Panel title="LTE and GNSS" code="COM / 09">
      <div className="vb-panel-icon"><Radio size={19}/> {data.lte_status}</div>
      <Readout rows={[['Modem', 'SIM7600G-H'], ['Signal', data.signal_dbm == null ? 'Unavailable' : data.signal_dbm + ' dBm'], ['GPS fix', data.gps_fix_valid ? 'Valid' : 'Stale'], ['Fix age', data.gps_fix_age_ms / 1000 + ' s']]}/>
    </Panel>
  </div>;
}

function AlertPanel({ data, onCancel }) {
  return <Panel title="Emergency alert" code="SMS / 10">
    <div className="vb-panel-icon"><Bell size={19}/> {data.alert_status}</div>
    <Readout rows={[['Event ID', data.event_id || '—'], ['Cancel window', data.countdown ? data.countdown + ' s remaining' : '—'],
      ['SMS attempt', data.alert_status === 'Delivered' || data.alert_status.startsWith('Failed') ? 'Simulated' : 'Not sent'],
      ['Delivery', data.alert_status === 'Delivered' ? 'Simulated receipt' : data.alert_status.startsWith('Failed') ? 'Failed' : 'No receipt'] ]}/>
    {data.countdown > 0 && <button className="vb-control vb-cancel" onClick={onCancel}>Cancel demo alert</button>}
    <p className="vb-muted vb-small">Alert outcomes are simulated. No messages are sent.</p>
  </Panel>;
}

function RecordPanel({ data }) {
  return <Panel title="Telemetry record" code="V2 / JSON">
    <p className="vb-muted vb-small">Current simulated record · acceleration in g, speed in m/s</p>
    <pre className="vb-record">{JSON.stringify(data, null, 2)}</pre>
  </Panel>;
}

function PixelCar() {
  return <svg viewBox="0 0 32 24" width="34" height="26" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M7 5h17v3h3v3h3v9h-4v3h-5v-3H10v3H5v-3H2v-9h3V8h2z" fill="#00d9ef"/>
    <path d="M9 8h13v3H9z" fill="#10263a"/><path d="M5 14h5v3H5zm17 0h5v3h-5z" fill="#ffe071"/>
    <path d="M11 17h10v2H11z" fill="#087d99"/>
  </svg>;
}

function VehicleHealth({ sample }) {
  const rows = [
    ['Speed', sample.speed + ' km/h', sample.speed / 120 * 100, 'cyan'],
    ['Battery', sample.battery + '%', sample.battery, 'green'],
    ['Temperature', sample.temp + ' °C', sample.temp, 'amber'],
    ['Events logged', String(events.length), events.length * 10, 'pink']
  ];
  return <Panel title="Vehicle status" code="VHC / 01" className="vb-health">
    {rows.map(([label, value, percent, color]) => <div className="vb-health-row" key={label}>
      <div className="vb-health-label"><span>{label}</span><b>{value}</b></div>
      <div className={'vb-segments ' + color} aria-label={label + ': ' + value}>
        {Array.from({length: 20}, (_, i) => <i key={i} className={i < Math.round(percent / 5) ? 'filled' : ''}/>)}
      </div>
    </div>)}
    <p className="vb-health-note">SAMPLE VEHICLE · SIMULATED TELEMETRY</p>
  </Panel>;
}

export default function VehicleBlackBoxDashboard() {
  const [tab, setTab] = useState('overview');
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(true);
  const [scenario, setScenario] = useState('normal');
  const [cancelAt, setCancelAt] = useState(null);
  const [clock, setClock] = useState(() => new Date());
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);
  const sampleAt = t => ['impact', 'cancel', 'offline'].includes(scenario) && (t === 5 || t === 6)
    ? {...samples[t % samples.length], ax: t === 5 ? 30.4 : 37.3, ay: 9.8, az: 1.2, gx: 270}
    : samples[t % samples.length];
  const sample = sampleAt(tick);
  const data = makeSnapshot(sample, tick, scenario, cancelAt);
  const currentEvent = data.event_id ? {
    id: data.event_id, type: 'Impact', level: 'Critical',
    time: new Date(Date.UTC(2026, 11, 27, 15, 0, 6)).toISOString().slice(11,19) + ' UTC',
    detail: 'Simulated detector confirmation', outcome: data.alert_status,
    window: data.recording + ' · 10 s before / 20 s after'
  } : null;
  const history = Array.from({length: 24}, (_, i) => sampleAt(Math.max(0, tick + i - 23)));
  const hasImpact = history.some(s => Math.abs(s.ax) > 1);
  const cancelAlert = () => setCancelAt(tick);
  const telemetry = <Panel title="Motion telemetry" code="IMU / 02">
    <div className="vb-chart-title"><span>ACCELEROMETER</span><span>g</span></div>
    <Trace values={history.map(s => s.ax / 9.80665)} color="#00d9ef" min={hasImpact ? -0.2 : -0.03} max={hasImpact ? 4.5 : 0.03} />
    <div className="vb-axis"><span>−23s</span><span>−15s</span><span>−7s</span><span>NOW</span></div>
    <div className="vb-readings"><span>X <b>{data.accel_x.toFixed(3)}</b></span><span>Y <b>{data.accel_y.toFixed(3)}</b></span><span>Z <b>{data.accel_z.toFixed(3)}</b></span></div>
    {tab === 'telemetry' && <><div className="vb-chart-title"><span>GYROSCOPE</span><span>°/s</span></div>
      <Trace values={history.map(s => s.gx)} color="#e5b966" min={0} max={hasImpact ? 300 : 2} />
      <div className="vb-readings"><span>X <b>{sample.gx}</b></span><span>Y <b>{sample.gy}</b></span><span>Z <b>{sample.gz}</b></span></div></>}
  </Panel>;
  return <div className="vb-shell"><style>{styles}</style>
    <header className="vb-header"><div className="vb-brand"><div className="vb-logo"><PixelCar /></div><div><strong>UNIVERSAL BLACK BOX</strong><small>VEHICLE MISSION CONTROL</small></div></div>
      <div className="vb-header-right"><span className="vb-clock">{clock.toLocaleTimeString('en-GB', {hour12:false})}</span></div>
    </header>
    <div className="vb-banner"><span><b>[DEMO V2]</b> Simulated vehicle telemetry · Kingston, Jamaica</span><button className="vb-control" onClick={() => setRunning(r => !r)}>{running ? <Pause size={14}/> : <Play size={14}/>} {running ? 'Pause' : 'Resume'}</button></div>
    <div className={'vb-layout ' + (collapsed ? 'collapsed' : '')}>
    <aside className="vb-sidebar"><button className="vb-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(c => !c)}>{collapsed ? '»' : '«'}</button>
      <nav className="vb-nav" aria-label="Dashboard sections">{tabs.map(([key, label, Icon]) => <button key={key} title={label} aria-label={label} aria-current={tab === key ? 'page' : undefined} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}><Icon size={17}/>{!collapsed && label}</button>)}</nav>
    </aside>
    <main className="vb-main"><div className="vb-heading"><h1><span>›</span> {tab === 'overview' ? 'System overview' : tabs.find(t => t[0] === tab)[1]}</h1></div>
      <div className="vb-scenario"><label htmlFor="vb-scenario"><FileText size={15}/> Demo scenario</label>
        <select id="vb-scenario" value={scenario} onChange={e => {setScenario(e.target.value); setTick(0); setCancelAt(null); setRunning(true);}}>
          {scenarios.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
        <button className="vb-control" onClick={() => {setTick(0); setCancelAt(null); setRunning(true);}}>Restart</button>
      </div>
      {tab === 'overview' && <><div className="vb-top-grid"><VehicleHealth sample={sample}/><DevicePanel data={data}/></div>
        <SystemPanels data={data}/>
        <div className="vb-grid"><div>{telemetry}</div><MapPanel sample={scenario === 'offline' ? samples[0] : sample} data={data}/><AlertPanel data={data} onCancel={cancelAlert}/><div><EventPanel currentEvent={currentEvent}/></div></div></>}
      {tab === 'telemetry' && telemetry}
      {tab === 'events' && <EventPanel full currentEvent={currentEvent}/>}
      {tab === 'location' && <MapPanel sample={scenario === 'offline' ? samples[0] : sample} data={data} large/>}
      {tab === 'devices' && <><DevicePanel data={data}/><SystemPanels data={data}/></>}
      {tab === 'alerts' && <AlertPanel data={data} onCancel={cancelAlert}/>}
      {tab === 'records' && <RecordPanel data={data}/>}
    </main>
    </div>
    <footer className="vb-footer"><span>● {running ? 'SIMULATION RUNNING' : 'SIMULATION PAUSED'}</span><span>UBB / V2 CONTROL TERMINAL</span><span>SIMULATED DATA · NO HARDWARE CONNECTED</span></footer>
  </div>;
}

const styles = `
.vb-shell{--bg:#0b1510;--panel:#14241b;--line:#375542;--mint:#9af7b5;--dim:#8da99a;min-height:100vh;background:var(--bg);color:#e1f3e6;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:14px;background-image:linear-gradient(#17271c55 1px,transparent 1px),linear-gradient(90deg,#17271c55 1px,transparent 1px);background-size:24px 24px}
.vb-shell *{box-sizing:border-box}.vb-shell button{font:inherit;cursor:pointer}.vb-shell button:focus-visible{outline:2px solid var(--mint);outline-offset:3px}
.vb-header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 28px;background:#102018;border-bottom:2px solid var(--line)}
.vb-brand,.vb-header-right,.vb-control,.vb-nav button,.vb-metric-top,.vb-map-label{display:flex;align-items:center;gap:10px}.vb-logo{display:grid;place-items:center;width:42px;height:42px;background:#254332;border:2px solid #76c994;box-shadow:3px 3px #050b07;color:var(--mint)}
.vb-brand strong{display:block;letter-spacing:.07em;font-size:17px;color:var(--mint)}.vb-brand small,.vb-device small,.vb-event small{display:block;color:var(--dim);font-size:11px;margin-top:4px}
.vb-demo,.vb-state,.vb-online,.vb-kicker,.vb-panel-head span,.vb-chart-title,.vb-footer,.vb-axis,.vb-coords,.vb-small{font-size:11px;letter-spacing:.06em}.vb-demo{color:#eec67d;border:1px solid #896c39;background:#302719;padding:7px 10px}.vb-control,.vb-filters button{color:var(--mint);background:#1a3022;border:1px solid var(--line);padding:7px 10px}
.vb-nav{display:flex;gap:4px;padding:8px 28px;background:#0e1b13;border-bottom:1px solid var(--line);overflow:auto}.vb-nav button{border:1px solid transparent;background:transparent;color:var(--dim);padding:9px 13px;white-space:nowrap}.vb-nav button.active{color:var(--mint);border-color:var(--line);background:#1c3425;box-shadow:inset 0 -2px #8ff4ac}
.vb-main{max-width:1440px;margin:auto;padding:26px 28px}.vb-heading{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:22px}.vb-kicker,.vb-state{color:var(--mint)}.vb-state{border:1px solid var(--line);padding:6px 9px;background:#15271b}.vb-heading h1{font-size:clamp(28px,4vw,44px);line-height:1.1;margin:7px 0 0;letter-spacing:-.06em}
.vb-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:20px}.vb-metric,.vb-panel{border:1px solid var(--line);background:var(--panel);box-shadow:3px 3px 0 #050b07}.vb-metric{padding:16px;border-top:3px solid #69c58a}.vb-metric-top{justify-content:space-between;color:var(--dim);text-transform:uppercase;font-size:12px}.vb-metric-top svg{color:var(--mint)}.vb-number{font-size:clamp(27px,3.5vw,44px);font-weight:700;color:var(--mint);margin-top:9px;line-height:1}.vb-number small{font-size:13px;font-weight:400;color:var(--dim);margin-left:6px}
.vb-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:18px;align-items:stretch}.vb-grid>div>.vb-panel{height:100%}.vb-panel{padding:16px;min-width:0}.vb-panel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:14px}.vb-panel-head h2{font-size:16px;text-transform:uppercase;letter-spacing:.02em;margin:0;color:#e4f7e8}.vb-panel-head span,.vb-chart-title,.vb-axis,.vb-coords,.vb-muted{color:var(--dim)}
.vb-chart-title,.vb-axis,.vb-readings,.vb-coords{display:flex;justify-content:space-between;gap:8px}.vb-chart-title{margin:12px 0 7px}.vb-trace{display:block;width:100%;height:130px;background:#0d1b13;border:1px solid #294332}.vb-axis{margin-top:5px}.vb-readings{margin-top:15px;background:#102017;padding:10px;border:1px solid #294332;color:var(--dim)}.vb-readings b{color:var(--mint)}
.vb-map{position:relative;border:1px solid var(--line);overflow:hidden;background:#101b30}.vb-map > svg{width:100%;height:150px;display:block}.vb-map-label{position:absolute;bottom:7px;left:7px;background:#0c1b12;color:var(--mint);padding:4px 6px;font-size:10px;border:1px solid var(--line)}.vb-map-label svg{width:12px;height:12px;flex:none}.vb-coords{margin-top:10px}.vb-small{margin:7px 0 0}.vb-map-large .vb-map > svg{height:360px}
.vb-event,.vb-device{display:flex;align-items:center;gap:11px;padding:10px 0;border-bottom:1px solid #294332}.vb-event:last-child,.vb-device:last-child{border-bottom:0}.vb-event strong,.vb-device strong{font-size:13px}.vb-event-dot{width:9px;height:9px;flex:none;background:#80f4ad}.vb-event-dot.warning{background:#e8b762}.vb-event-dot.critical{background:#f27770}.vb-event-end{margin-left:auto;text-align:right}.vb-level{font-size:10px;text-transform:uppercase}.vb-level.warning{color:#e8b762}.vb-level.critical{color:#f27770}.vb-level.notice{color:var(--mint)}
.vb-devices{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.vb-device svg{color:var(--mint);flex:none}.vb-online{margin-left:auto;color:var(--mint);font-size:9px}.vb-filters{display:flex;gap:8px;flex-wrap:wrap}.vb-filters button.selected{background:#315139}
.vb-footer{margin-top:24px;padding-top:14px;border-top:1px solid var(--line);color:var(--dim);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
@media(max-width:850px){.vb-grid{grid-template-columns:1fr}.vb-devices{grid-template-columns:1fr 1fr}.vb-main{padding:20px 16px}.vb-header,.vb-nav{padding-left:16px;padding-right:16px}}
@media(max-width:560px){.vb-header{align-items:flex-start;flex-direction:column}.vb-brand strong{font-size:14px}.vb-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.vb-heading{align-items:flex-start;flex-direction:column}.vb-devices{grid-template-columns:1fr}.vb-panel{padding:12px}.vb-coords{font-size:9px}}

/* Pixel mission-control theme */
@font-face{font-family:VBPixel;src:url(data:font/woff2;base64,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) format("woff2");font-display:swap}
.vb-shell{--bg:#090b19;--panel:#101326;--line:#245060;--mint:#00d9ef;--dim:#7895a7;--cyan:#00d9ef;min-height:100vh;color:#c4e5ed;background:var(--bg);background-image:none;position:relative}
.vb-shell::after{content:"";position:fixed;inset:0;z-index:5;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0px,transparent 2px,rgba(0,0,0,.19) 3px,transparent 4px)}
.vb-header{padding:16px 24px;background:#0d1022;border-bottom:2px solid #183b4b;min-height:72px}
.vb-logo{width:46px;height:42px;border:0;background:transparent;box-shadow:none;filter:drop-shadow(0 0 7px #00cbe866)}
.vb-brand strong,.vb-clock,.vb-heading h1,.vb-panel-head h2,.vb-nav button,.vb-collapse,.vb-banner b,.vb-health-note{font-family:VBPixel,ui-monospace,monospace;font-weight:400}
.vb-brand strong{font-size:clamp(12px,1.35vw,19px);letter-spacing:0;color:var(--cyan);text-shadow:0 0 12px #00d9ef55}
.vb-brand small{color:#648697;letter-spacing:.16em;font-size:10px}
.vb-clock{color:#00ec92;font-size:clamp(10px,1.1vw,15px);text-shadow:0 0 10px #00ec9255}
.vb-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 24px;background:#10333e;color:var(--cyan);border-bottom:2px solid var(--cyan);font-size:13px}
.vb-banner b{font-size:10px;margin-right:8px}.vb-control{border:1px solid #237183;color:var(--cyan);background:#10252f;padding:6px 9px}
.vb-layout{display:grid;grid-template-columns:190px minmax(0,1fr);min-height:calc(100vh - 148px)}
.vb-layout.collapsed{grid-template-columns:58px minmax(0,1fr)}
.vb-sidebar{background:#0e1021;border-right:2px solid #244655;padding:12px 8px}
.vb-collapse{display:block;margin:0 4px 20px auto;padding:8px 10px;color:var(--cyan);background:#101d2c;border:1px solid var(--line);font-size:13px}
.vb-nav{display:flex;flex-direction:column;gap:5px;padding:0;background:none;border:0;overflow:visible}
.vb-nav button{font-size:9px;line-height:1.5;letter-spacing:0;text-transform:uppercase;color:var(--cyan);border:1px solid transparent;background:transparent;padding:12px 8px;gap:8px;text-align:left}
.vb-nav button.active{color:#06131b;background:var(--cyan);border:1px solid var(--cyan);box-shadow:0 0 10px #00d9ef44}
.vb-nav button:not(.active):hover,.vb-control:hover,.vb-collapse:hover{background:#173345;color:#78efff}
.collapsed .vb-nav button{justify-content:center}.collapsed .vb-collapse{margin-right:auto}
.vb-main{width:100%;max-width:1600px;margin:0;padding:22px 24px 30px;min-width:0}
.vb-heading{margin:0 0 20px;display:block}.vb-heading h1{font-size:clamp(13px,1.7vw,23px);line-height:1.7;letter-spacing:0;text-transform:uppercase;color:var(--cyan);text-shadow:0 0 12px #00d9ef44;margin:0}.vb-heading h1 span{margin-right:5px}
.vb-top-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(240px,1fr);gap:16px;align-items:start;margin-bottom:16px}
.vb-panel{background:var(--panel);border:2px solid var(--cyan);box-shadow:4px 4px 0 #173744;padding:16px;min-width:0}
.vb-panel-head{border-color:#29414f;padding-bottom:12px;margin-bottom:12px}
.vb-panel-head h2{font-size:clamp(9px,1vw,14px);line-height:1.6;color:var(--cyan);text-transform:uppercase;letter-spacing:0}
.vb-panel-head span{color:#658598;font-size:10px;white-space:nowrap}
.vb-health-row{margin:12px 0 16px}.vb-health-label{display:flex;justify-content:space-between;color:#86a4b2;text-transform:uppercase;font-size:12px;letter-spacing:.08em;margin-bottom:6px}
.vb-health-label b{color:#b9e6ef;font-weight:500}
.vb-segments{display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:2px;height:23px}
.vb-segments i{background:#26283d}.vb-segments.cyan .filled{background:#00cfe8}.vb-segments.green .filled{background:#00e991}.vb-segments.amber .filled{background:#ffb500}.vb-segments.pink .filled{background:#ff316c}
.vb-health-note{font-size:8px;line-height:1.7;color:#6a92a6;border-top:1px solid #29414f;padding-top:12px;margin:6px 0 0}
.vb-top-grid .vb-devices{display:grid;grid-template-columns:1fr;gap:0}
.vb-device,.vb-event{border-color:#29414f}.vb-device svg,.vb-device strong,.vb-readings b{color:var(--cyan)}
.vb-online{color:#00eb94}.vb-grid{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px}.vb-wide{grid-column:1 / -1}
.vb-trace{background:#0b1424;border-color:#29414f}.vb-readings,.vb-map-label,.vb-filters button,.vb-filters button.selected{background:#102131;border-color:#285363}
.vb-chart-title,.vb-axis,.vb-coords,.vb-muted,.vb-event small,.vb-device small{color:#7895a7}
.vb-level.notice{color:var(--cyan)}.vb-event-dot{background:var(--cyan)}.vb-level.critical{color:#ff477b}.vb-event-dot.critical{background:#ff477b}
.vb-footer{margin:0;padding:10px 18px;background:#0c1021;border-top:1px solid #245060;color:#7895a7;font-size:10px}.vb-footer span:first-child{color:#00eb94}
@media(max-width:1000px){.vb-layout{grid-template-columns:120px minmax(0,1fr)}.vb-nav button{font-size:8px;gap:5px}.vb-main{padding:18px 14px}.vb-top-grid{grid-template-columns:minmax(0,1.5fr) minmax(160px,1fr)}.vb-grid{grid-template-columns:1fr}.vb-wide{grid-column:auto}}
@media(max-width:640px){.vb-layout,.vb-layout.collapsed{display:block}.vb-sidebar{border-right:0;border-bottom:1px solid var(--line);padding:6px}.vb-collapse{display:none}.vb-nav{flex-direction:row;overflow:auto;gap:4px}.vb-nav button{white-space:nowrap;padding:9px 8px}.collapsed .vb-nav button{justify-content:flex-start}.vb-top-grid,.vb-grid{grid-template-columns:1fr}.vb-wide{grid-column:auto}.vb-header{flex-direction:row;align-items:center;padding:12px}.vb-banner{padding:8px 12px;font-size:11px}.vb-brand strong{font-size:10px}.vb-brand small{font-size:8px}.vb-logo{width:32px}.vb-panel{padding:12px}}
.vb-scenario{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 16px;padding:10px 12px;border:1px solid var(--line);background:#102131}
.vb-scenario label,.vb-panel-icon{display:flex;align-items:center;gap:8px;color:var(--cyan)}
.vb-scenario label{font-size:12px;text-transform:uppercase}.vb-scenario select{font:inherit;color:#c4e5ed;background:#0c1727;border:1px solid #286072;padding:6px 10px;max-width:100%}
.vb-system-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:0 0 16px}
.vb-system-grid .vb-panel-head{align-items:flex-start;flex-wrap:wrap}.vb-system-grid .vb-panel-head h2{font-size:10px}
.vb-panel-icon{font-size:15px;font-weight:700;margin:8px 0 12px;flex-wrap:wrap}
.vb-readout>div,.vb-event-detail>div{display:flex;justify-content:space-between;gap:10px;align-items:baseline;padding:6px 0;border-bottom:1px solid #25394a;font-size:12px}
.vb-readout>div:last-child,.vb-event-detail>div:last-child{border:0}.vb-readout span,.vb-event-detail{color:var(--dim)}.vb-readout b,.vb-event-detail b{color:#c4e5ed;text-align:right;font-weight:500;overflow-wrap:anywhere}
.vb-record-progress{height:7px;background:#26334a;margin-bottom:8px}.vb-record-progress i{display:block;height:100%;background:var(--cyan)}
.vb-cancel{margin-top:12px;color:#ffc772;border-color:#8b6432}
.vb-online.offline{color:#ff477b}.vb-event-button{width:100%;background:transparent;color:inherit;text-align:left;border:0;border-bottom:1px solid #29414f}
.vb-event-button:hover{background:#172a3b}.vb-event-detail{padding:6px 10px;background:#0b192a;border-left:2px solid var(--cyan);margin:4px 0}
.vb-record{margin:14px 0 0;padding:16px;overflow:auto;background:#0a1727;border:1px solid var(--line);color:#9ce8f4;font-size:12px;line-height:1.6}
@media(max-width:1300px){.vb-system-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.vb-system-grid{grid-template-columns:1fr}.vb-scenario{gap:7px}}
`;
