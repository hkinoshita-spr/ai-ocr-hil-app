import React from 'react';
import { Icons } from '../utils/icons';
import { railItems } from '../data/demoData';

export default function IconNavRail({ lang, setLang }) {
  return (
    <div className="rl">
      <div className="ri" style={{ marginBottom: 4 }}>{Icons.sprout(24, '#3b82f6')}</div>
      {railItems.map((item, i) => (
        <div key={i} className={`ri ${item.active ? 'on' : ''}`}>
          {Icons[item.icon](18, item.active ? '#3b82f6' : '#71717a')}
          <span className="ri-l">{item.label}</span>
        </div>
      ))}
      <div className="rl-g" />
      <div className="rl-b">
        <button className="lb" onClick={() => setLang(l => l === 'ja' ? 'en' : 'ja')}>
          {lang === 'ja' ? 'EN' : 'JA'}
        </button>
        <div className="ri">{Icons.smile(20, '#f59e0b')}</div>
        <div className="ri">{Icons.monitor(20)}</div>
      </div>
    </div>
  );
}
