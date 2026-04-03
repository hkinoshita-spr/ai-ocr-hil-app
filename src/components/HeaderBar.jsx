import React from 'react';
import { Icons } from '../utils/icons';

export default function HeaderBar({ stage, setStage, t, onGearClick }) {
  return (
    <div className="hdr">
      <div className="hdr-logo">{Icons.sprout(30, '#3b82f6')}</div>
      <div
        className={`hdr-stage ${stage}`}
        onClick={() => setStage(s => s === 'ir' ? 'fr' : 'ir')}
      >
        <span className="sdot" />
        {stage === 'ir' ? t('initial_review') : t('final_review')}
      </div>
      <div className="cb">
        <span className="cb-l">{t('claim_id_label')}</span>
        <span className="cb-v">{t('claim_id')}</span>
      </div>
      <div className="cb">
        <span className="cb-l">{t('claim_type_label')}</span>
        <span className="cb-v">{t('claim_type')}</span>
      </div>
      <div className="hdr-sp" />
      <button className="hi" onClick={onGearClick}>{Icons.gear(18)}</button>
      <button className="hi">{Icons.msgSquare(18)}</button>
      <button className="hi">{Icons.pin(18)}</button>
      <button className="hb b-sv">{t('save')}</button>
      <button className="hb b-es">{Icons.zap(12)}{t('escalate')}</button>
      <button className="hb b-rj">{t('reject')}</button>
      <button className="hb b-su">{t('submit')}</button>
    </div>
  );
}
