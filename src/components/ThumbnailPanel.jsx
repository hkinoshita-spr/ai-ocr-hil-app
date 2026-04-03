import React, { useMemo } from 'react';
import { Icons } from '../utils/icons';
import { thumbSections } from '../data/demoData';

export default function ThumbnailPanel({ hidden, t }) {
  const sections = useMemo(() => thumbSections(t), [t]);

  return (
    <div className={`th ${hidden ? 'hd' : ''}`}>
      <div className="th-dd">
        {Icons.sidebar(14, '#3b82f6')} {t('all_forms')} {Icons.chevronDown(9, '#3b82f6')}
      </div>
      {sections.map((sec, si) => (
        <div key={si} className="ts">
          <div className="ts-h">
            <span className="ts-n">{sec.name} {Icons.chevronDown(8)}</span>
            {sec.left != null && <span className="lb-c">{sec.left} LEFT</span>}
          </div>
          {Array.from({ length: sec.pages }).map((_, pi) => (
            <React.Fragment key={pi}>
              <div className={`tp ${si === 0 && pi === 0 ? 'on' : ''}`}>☐</div>
              <div className="tp-l">{t('page')} {pi + 1}</div>
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
