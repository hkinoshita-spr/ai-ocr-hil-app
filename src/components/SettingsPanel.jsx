import React from 'react';

// v9コントロールパネルの設定をポップアップに集約
// Phase 2 でこれらの値を card-mockup-v9 のカードコンポーネントに渡す
export default function SettingsPanel({ show, t, settings, setSettings }) {
  if (!show) return null;

  const { crossMode, ruleMode, showAI, showNG, inspector } = settings;
  const set = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  const Pill = ({ active, onClick, children }) => (
    <span className={`sp-p ${active ? 'on' : ''}`} onClick={onClick}>{children}</span>
  );

  return (
    <div className="sp" onClick={e => e.stopPropagation()}>
      <div className="sp-t">{t('settings_title')}</div>
      <div className="sp-r">
        <span className="sp-l">{t('cross_mode_label')}</span>
        <div className="sp-ps">
          <Pill active={crossMode === 'alert'} onClick={() => set('crossMode', 'alert')}>{t('cross_alert')}</Pill>
          <Pill active={crossMode === 'reference'} onClick={() => set('crossMode', 'reference')}>{t('cross_ref')}</Pill>
          <Pill active={crossMode === 'edit'} onClick={() => set('crossMode', 'edit')}>{t('cross_edit')}</Pill>
        </div>
      </div>
      <div className="sp-r">
        <span className="sp-l">{t('rule_mode_label')}</span>
        <div className="sp-ps">
          <Pill active={ruleMode === 'inline'} onClick={() => set('ruleMode', 'inline')}>{t('rule_inline')}</Pill>
          <Pill active={ruleMode === 'group'} onClick={() => set('ruleMode', 'group')}>{t('rule_group')}</Pill>
        </div>
      </div>
      <div className="sp-r">
        <span className="sp-l">{t('ai_label')}</span>
        <div className="sp-ps">
          <Pill active={showAI} onClick={() => set('showAI', true)}>ON</Pill>
          <Pill active={!showAI} onClick={() => set('showAI', false)}>OFF</Pill>
        </div>
      </div>
      <div className="sp-r">
        <span className="sp-l">{t('ng_label')}</span>
        <div className="sp-ps">
          <Pill active={showNG} onClick={() => set('showNG', true)}>ON</Pill>
          <Pill active={!showNG} onClick={() => set('showNG', false)}>OFF</Pill>
        </div>
      </div>
      <div className="sp-r">
        <span className="sp-l">{t('insp_label')}</span>
        <div className="sp-ps">
          <Pill active={inspector} onClick={() => set('inspector', true)}>ON</Pill>
          <Pill active={!inspector} onClick={() => set('inspector', false)}>OFF</Pill>
        </div>
      </div>
    </div>
  );
}
