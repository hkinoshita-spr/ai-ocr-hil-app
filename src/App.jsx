import React, { useState, useEffect, useRef, useCallback } from 'react';
import { I18N } from './data/i18n';
import HeaderBar from './components/HeaderBar';
import IconNavRail from './components/IconNavRail';
import ThumbnailPanel from './components/ThumbnailPanel';
import DocumentViewer from './components/DocumentViewer';
import RightPane from './components/RightPane';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  // ── Core state ──
  const [stage, setStage] = useState('ir');
  const [lang, setLang] = useState('ja');
  const [rightPaneWidth, setRightPaneWidth] = useState(420);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ── Feature flag state (Phase 2 で card コンポーネントに渡す) ──
  const [settings, setSettings] = useState({
    crossMode: 'reference',  // 'alert' | 'reference' | 'edit'
    ruleMode: 'group',       // 'inline' | 'group'
    showAI: false,
    showNG: true,
    inspector: false,
  });

  // ── i18n helper ──
  const t = useCallback((key) => (I18N[lang] || I18N['ja'])[key] || key, [lang]);

  // ── Resizer ──
  const isDragging = useRef(false);

  useEffect(() => {
    const onMove = (e) => {
      if (!isDragging.current) return;
      setRightPaneWidth(Math.max(300, Math.min(700, window.innerWidth - e.clientX)));
    };
    const onUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
  }, []);

  const handleResizerMouseDown = (e) => {
    e.preventDefault();
    isDragging.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  // ── Settings panel: close on outside click ──
  useEffect(() => {
    if (!settingsOpen) return;
    const handler = () => setSettingsOpen(false);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [settingsOpen]);

  return (
    <div className="shell">
      {/* Header */}
      <HeaderBar
        stage={stage}
        setStage={setStage}
        t={t}
        onGearClick={(e) => { e.stopPropagation(); setSettingsOpen(v => !v); }}
      />

      {/* Settings popup */}
      <SettingsPanel
        show={settingsOpen}
        t={t}
        settings={settings}
        setSettings={setSettings}
      />

      {/* Main body */}
      <div className="bod">
        <IconNavRail lang={lang} setLang={setLang} />
        <ThumbnailPanel hidden={false} t={t} />
        <DocumentViewer t={t} />

        {/* Resizer */}
        <div
          className={`rz ${isDragging.current ? 'dr' : ''}`}
          onMouseDown={handleResizerMouseDown}
        >
          <div className="rz-d"><span /><span /><span /></div>
        </div>

        <RightPane stage={stage} width={rightPaneWidth} t={t} />
      </div>
    </div>
  );
}
