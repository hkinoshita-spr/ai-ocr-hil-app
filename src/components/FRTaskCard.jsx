import React from 'react';
import { Icons } from '../utils/icons';

// Phase 2 で card-mockup-v9 の FinalReviewCard に置換予定
export default function FRTaskCard({ title, desc, records, masterValue, t }) {
  return (
    <div className="fc">
      <div className="fc-t">{title} {Icons.xCircle(16, '#ef4444')}</div>
      <div className="fc-d">{desc}</div>
      <div className="fc-m">
        <span style={{ fontSize: 15 }}>📋</span>
        <div style={{ flex: 1 }}>
          <div className="fc-ml">{t('master')}</div>
          <div className="fc-mv">{masterValue}</div>
        </div>
        <button className="fc-a">{t('apply')}</button>
      </div>
      {records.map((rec, i) => (
        <div key={i} className="fc-r">
          <div className="fc-rl">
            <div className="fc-rd">{rec.doc}</div>
            <div className="fc-rv">{rec.value}</div>
          </div>
          <div className="fc-ri">
            {Icons.circleEmpty(14, '#c4c4cc')}
            <span className={`fm ${rec.match ? 'ok' : 'ng'}`}>
              {rec.match ? t('master_match') : t('master_mismatch')}
            </span>
            <span className="fc-x">{rec.count}</span>
            <label className="fc-sk">
              <input type="checkbox" style={{ width: 13, height: 13 }} /> {t('skip')}
            </label>
          </div>
        </div>
      ))}
      <button className="fc-btn">{Icons.check(14, '#fff')} {t('mark_reviewed')}</button>
    </div>
  );
}
