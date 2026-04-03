import React from 'react';
import { Icons } from '../utils/icons';

// Phase 2 で card-mockup-v9 の GenericCard に置換予定
export default function PlaceholderCard({ card, t }) {
  return (
    <div className={`pc ${card.reviewed ? 'rv' : ''}`}>
      <div className="pc-h">
        <div className="pc-b">{card.type}</div>
        <div className="pc-n">{card.name}</div>
        {card.lock && <span className="pc-lk">{Icons.tag(11, '#9ca3af')}</span>}
        {card.okPill && <div className="pc-ps"><span className="pp2">✓ OK</span></div>}
        <div className="pc-s">
          {card.reviewed ? Icons.checkCircle(20, '#47CFEA') : Icons.circleEmpty(20, '#d1d5db')}
        </div>
      </div>
      <div className="pc-i">
        <input className="pc-in" type="text" defaultValue={card.value} placeholder={t('empty_field')} />
        <div className="pc-sn">IMG</div>
      </div>
      {card.hasOcr && <div className="pc-o"><span style={{ color: '#c4c4cc' }}>⊡</span> {card.value}</div>}
      {card.hasRule && (
        <>
          <div className="pc-r"><span className="pc-rp">{t('rule_ok')}</span></div>
          <div className="pc-rt">ⓘ {t('rule_text')}</div>
        </>
      )}
      <input type="checkbox" className="pc-sk" />
    </div>
  );
}
