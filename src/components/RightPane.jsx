import React, { useState, useEffect } from 'react';
import { Icons } from '../utils/icons';
import { irPlaceholderCards, frConsistencyRecords1, frConsistencyRecords2 } from '../data/demoData';
import PlaceholderCard from './PlaceholderCard';
import FRTaskCard from './FRTaskCard';

export default function RightPane({ stage, width, t }) {
  const [tab, setTab] = useState(stage === 'fr' ? 'task' : 'item');
  const [filter, setFilter] = useState('to_review');
  const [imageOn, setImageOn] = useState(true);
  const [showTasks, setShowTasks] = useState(true);

  useEffect(() => { setTab(stage === 'fr' ? 'task' : 'item'); }, [stage]);

  const total = stage === 'ir' ? 118 : 4;
  const toReview = stage === 'ir' ? 92 : 2;
  const reviewed = stage === 'ir' ? 26 : 0;

  const irTabs = [
    { key: 'item', label: t('item'), icon: Icons.tabItem },
    { key: 'bulk', label: t('bulk'), icon: Icons.tabBulk },
    { key: 'table', label: t('table'), icon: Icons.tabTable },
  ];
  const frTabs = [
    { key: 'task', label: t('task'), icon: Icons.clipboard },
    { key: 'item', label: t('item'), icon: Icons.tabItem },
    { key: 'table', label: t('table'), icon: Icons.tabTable },
  ];
  const tabs = stage === 'fr' ? frTabs : irTabs;

  return (
    <div className="rp" style={{ width }}>
      {/* Tabs */}
      <div className="rp-t">
        {tabs.map(tb => (
          <div key={tb.key} className={`rt ${tab === tb.key ? 'on' : ''}`} onClick={() => setTab(tb.key)}>
            {tb.icon(14, tab === tb.key ? '#3b82f6' : '#9ca3af')} {tb.label}
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="rp-p">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span className="rp-pn">{toReview}</span>
          <span className="rp-pl">{t('left')}</span>
        </div>
        <span className="rp-pr">{reviewed} / {total} {t('reviewed')}</span>
      </div>
      <div className="rp-br">
        <div className="rp-bf" style={{ width: `${(reviewed / total) * 100}%` }} />
      </div>

      {/* Filters */}
      <div className="rp-fl">
        {[
          { key: 'to_review', label: t('to_review'), count: toReview },
          { key: 'reviewed', label: t('reviewed_label'), count: reviewed },
          { key: 'all', label: t('all'), count: total },
        ].map(f => (
          <div key={f.key} className={`fp ${filter === f.key ? 'on' : ''}`} onClick={() => setFilter(f.key)}>
            {f.label} <span className="fp-n">{f.count}</span>
          </div>
        ))}
        <div className="rp-mf">☰ {t('more_filters')}</div>
      </div>

      {/* FR: Show Tasks + Consistency pills */}
      {stage === 'fr' && (
        <>
          <div className="rp-st">
            <span className="rp-stl">{t('show_tasks')}</span>
            <div className={`tg ${showTasks ? 'on' : 'off'}`} onClick={() => setShowTasks(v => !v)}>
              <div className="tg-k" />
            </div>
          </div>
          {showTasks && (
            <div className="rp-cn">
              <div className="rp-cnl">{t('consistency')}</div>
              <div className="cnp">
                <div className="ctp red">{t('pill_task1')}</div>
                <div className="ctp red">{t('pill_task2')}</div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Toolbar */}
      <div className="rp-tb">
        <div className="tb" onClick={() => setImageOn(false)} style={!imageOn ? { background: '#f3f4f6' } : {}}>
          {Icons.imageOff(14, imageOn ? '#9ca3af' : '#6b7280')} {t('off')}
        </div>
        <div className={`tb ${imageOn ? 'on' : ''}`} onClick={() => setImageOn(true)}>
          {Icons.image(14, imageOn ? '#fff' : '#6b7280')} {t('on')}
        </div>
        <div style={{ width: 1, height: 16, background: '#e5e7eb', margin: '0 2px' }} />
        <div className="tb">{Icons.filter(12)}</div>
        <div className="tb">{Icons.search(12)}</div>
        <div className="tb-g" />
        {stage === 'ir' && (
          <label className="tb-s">
            <input type="checkbox" style={{ width: 14, height: 14 }} /> {t('skip')}
          </label>
        )}
      </div>

      {/* Card Area */}
      <div className="rp-c">
        {/* IR: Placeholder cards */}
        {stage === 'ir' && (
          <>
            {irPlaceholderCards.map(c => <PlaceholderCard key={c.id} card={c} t={t} />)}
            <div style={{ textAlign: 'center', padding: '16px 0', color: '#c4c4cc', fontSize: 11 }}>
              ··· Phase 2: card-mockup-v9 カード統合予定 ···
            </div>
          </>
        )}

        {/* FR: Task view */}
        {stage === 'fr' && tab === 'task' && (
          <>
            <div className="sl">
              {t('consistency_checks')} <span className="sn">2 {t('issues')}</span>
            </div>
            <FRTaskCard
              title={t('task1_title')}
              desc={t('task1_desc')}
              records={frConsistencyRecords1}
              masterValue="セイホ　タロウ / 生保　太郎"
              t={t}
            />
            <FRTaskCard
              title={t('task2_title')}
              desc={t('task2_desc')}
              records={frConsistencyRecords2}
              masterValue="2026/01/15"
              t={t}
            />
            <div style={{ textAlign: 'center', padding: '16px 0', color: '#c4c4cc', fontSize: 11 }}>
              ··· Phase 2: FinalReviewCard / CodingCard / EvidenceCard 統合予定 ···
            </div>
          </>
        )}

        {/* FR: Other tabs placeholder */}
        {stage === 'fr' && tab !== 'task' && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#c4c4cc', fontSize: 12 }}>
            {tab === 'item' ? 'Item view — Phase 2' : 'Table view — Phase 3'}
          </div>
        )}
      </div>
    </div>
  );
}
