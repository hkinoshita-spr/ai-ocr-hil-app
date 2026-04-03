// Demo data for Phase 1 shell
// Phase 2 で card-mockup-v9 の buildInitialData に置換予定

// Thumbnail panel sections
export const thumbSections = (t) => [
  { name: t('separator'), pages: 1, left: null },
  { name: t('benefit_claim'), pages: 2, left: 30 },
  { name: t('hospital'), pages: 2, left: 13 },
  { name: t('receipt'), pages: 2, left: 22 },
  { name: t('medical_detail'), pages: 1, left: null },
];

// Icon rail items
export const railItems = [
  { icon: 'scissors', label: 'Split' },
  { icon: 'layers', label: 'Classifi...' },
  { icon: 'edit3', label: 'Redacti...' },
  { icon: 'fileText', label: 'Docum...' },
  { icon: 'download', label: 'Intake...', active: true },
  { icon: 'folder', label: 'Files' },
  { icon: 'link', label: 'Claims' },
  { icon: 'file', label: 'Pages' },
  { icon: 'fileText', label: 'Docum...' },
  { icon: 'barChart', label: 'Perfor...' },
  { icon: 'users', label: 'User M...' },
];

// IR placeholder cards
export const irPlaceholderCards = [
  { id: 1, type: 'A', name: '契約情報:証券番号_1', reviewed: false, value: '3X207KB406', okPill: true, hasRule: true, hasOcr: true },
  { id: 2, type: 'A', name: '契約情報:証券番号_2', reviewed: false, value: '', lock: true },
  { id: 3, type: 'A', name: '契約情報:証券番号_3', reviewed: false, value: '', lock: true },
  { id: 4, type: 'A', name: '契約情報:証券番号_4', reviewed: false, value: '', lock: true },
  { id: 5, type: 'A', name: '契約情報:証券番号_5', reviewed: false, value: '', lock: true },
  { id: 6, type: 'A', name: '契約情報:証券番号_6', reviewed: false, value: '', lock: true },
  { id: 7, type: 'A', name: '被保険者:カナ氏名', reviewed: true, value: 'セイホ タロウ', okPill: true },
];

// FR task 1 records
export const frConsistencyRecords1 = [
  { doc: '被保険者:カナ氏名(請求書) · 給付金支払請求書', value: 'セイホ タロウ', match: true, count: 'x1' },
  { doc: '被保険者:漢字氏名(請求書) · 給付金支払請求書', value: '生保　太朗', match: false, count: 'x1' },
  { doc: '被保険者:漢字氏名(領収書) · 領収書', value: '生保　太郎', match: true, count: 'x1' },
  { doc: '被保険者:漢字氏名(診療明細書) · 診療明細書', value: '生保　太郎', match: true, count: 'x1' },
];

// FR task 2 records
export const frConsistencyRecords2 = [
  { doc: '請求開始日(領収書) · 領収書', value: '2026/01/15', match: true, count: 'x1' },
  { doc: '請求開始日(診療明細書) · 診療明細書', value: '2026/01/16', match: false, count: 'x1' },
];
