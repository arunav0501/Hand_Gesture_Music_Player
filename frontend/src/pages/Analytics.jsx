import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, Music, Hand } from 'lucide-react';

const data = [
  { name: '1 Finger (Play)', value: 40 },
  { name: '2 Fingers (Pause)', value: 20 },
  { name: '3 Fingers (Skip)', value: 25 },
  { name: '4 Fingers (Prev)', value: 15 },
];
const COLORS = ['#3b82f6', '#ff00ea', '#f28482', '#ffb703'];

const Analytics = () => (
  <div className="page-container">
    <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ marginBottom: '2rem' }}>Vibe Analytics</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ background: 'rgba(0,0,0,0.3)' }}>
          <h3 style={{ opacity: 0.8, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Clock size={16} /> Total Time Using Gestures
          </h3>
          <p style={{ fontSize: '3rem', fontWeight: '800', margin: '0', color: 'var(--accent-color)' }}>
            14<span style={{ fontSize: '1.5rem', opacity: 0.7 }}>h</span> 23<span style={{ fontSize: '1.5rem', opacity: 0.7 }}>m</span>
          </p>
        </div>
        
        <div className="glass-panel" style={{ background: 'rgba(0,0,0,0.3)' }}>
          <h3 style={{ opacity: 0.8, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Music size={16} /> Top Played Tracks
          </h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['1. cyberpunk_2077_ost.mp3', '2. lofi_beats_to_study_to.mp3', '3. synthwave_mix_vol2.mp3'].map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass-panel" style={{ marginTop: '1.5rem', background: 'rgba(0,0,0,0.3)' }}>
        <h3 style={{ opacity: 0.8, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Hand size={16} /> Most Used Hand Signs
        </h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value" stroke="none">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: 'var(--bg-color)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} 
                itemStyle={{ color: 'var(--text-main)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

export default Analytics;
