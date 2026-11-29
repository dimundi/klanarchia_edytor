import { useEffect, useState } from 'react';
import { request } from './editor-api';
import TalentQuickPreview from './TalentQuickPreview';
import FactionAspects from './FactionAspects';
import './talent-library.css';
import './aspect-library.css';

type Result = { items: { name: string; occurrences: number; talents: { code: string; name: string }[] }[]; scannedTalents: number };
export default function AspectLibrary({ language }: { language: 'pl' | 'en' }) {
  const pl = language === 'pl';
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState({ factions: true, talents: true });
  const [data, setData] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [previewCode, setPreviewCode] = useState<string | null>(null);
  const [sort, setSort] = useState('name');
  const factions = [{ id: 'soldaci', name: 'Soldaci' }, { id: 'mechanisci', name: pl ? 'Mechaniści' : 'Mechanists' }, { id: 'hanza', name: pl ? 'Hanzyci' : 'Hansa' }, { id: 'rytualisci', name: pl ? 'Rytualiści' : 'Ritualists' }];
  async function detect() {
    setBusy(true); setError('');
    try { setData(await request<Result>('aspects/detect?language=' + language)); }
    catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  useEffect(() => { setData(null); setError(''); }, [language]);
  const fold = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').toLocaleLowerCase(language);
  const items = (data?.items || []).filter(item => fold(item.name).includes(fold(query))).sort((a, b) => (sort === 'count' ? b.occurrences - a.occurrences : 0) || a.name.localeCompare(b.name, language));
  function child(id: string, name: string) {
    return <div className={'ke-library-row is-child' + (selected === id ? ' is-current' : '')} key={id}><button type="button" className="ke-library-name" aria-current={selected === id ? 'page' : undefined} onClick={() => { setSelected(id); setQuery(''); if (id === 'all' && !data && !busy) void detect(); }}>{name}</button></div>;
  }
  return <div className="ke-library ke-aspect-library">
    <aside className="ke-library-sidebar" aria-label={pl ? 'Grupy aspektów' : 'Aspect groups'}>
      <div className="ke-library-row"><button type="button" className="ke-library-disclosure" aria-expanded={expanded.factions} onClick={() => setExpanded(value => ({ ...value, factions: !value.factions }))}>{expanded.factions ? '▾' : '▸'} {pl ? 'Aspekty frakcji' : 'Faction aspects'}</button></div>
      {expanded.factions && factions.map(item => child(item.id, item.name))}
      <div className="ke-library-row"><button type="button" className="ke-library-disclosure" aria-expanded={expanded.talents} onClick={() => setExpanded(value => ({ ...value, talents: !value.talents }))}>{expanded.talents ? '▾' : '▸'} {pl ? 'Aspekty talentów' : 'Talent aspects'}</button></div>
      {expanded.talents && child('all', pl ? 'Wszystkie' : 'All')}
    </aside>
    <section className="ke-aspect-content" aria-label={pl ? 'Lista aspektów' : 'Aspect list'}>
      {selected === null ? <p>{pl ? 'Wybierz grupę aspektów po lewej.' : 'Choose an aspect group on the left.'}</p> : selected !== 'all' ? <FactionAspects key={selected + language} faction={selected} language={language} /> : <>
        <form className="ke-aspect-tools" onSubmit={event => { event.preventDefault(); }}>
          <label>{pl ? 'Szukaj aspektu' : 'Find an aspect'}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <label>{pl ? 'Sortowanie' : 'Sort'}<select value={sort} onChange={event => setSort(event.target.value)}><option value="name">{pl ? 'Nazwa A–Z' : 'Name A–Z'}</option><option value="count">{pl ? 'Najwięcej wystąpień' : 'Most occurrences'}</option></select></label>
          <button type="button" disabled={busy} onClick={() => void detect()}>{busy ? (pl ? 'Wykrywanie…' : 'Detecting…') : (pl ? 'Wykryj' : 'Detect')}</button>
        </form>
        {error && <p role="alert">{error}</p>}
        {busy && <p role="status">{pl ? 'Przeszukuję bibliotekę talentów…' : 'Scanning the talent library…'}</p>}
        {data && <><p role="status">{pl ? 'Aspekty' : 'Aspects'}: {items.length} / {data.items.length} · {pl ? 'Przeszukane talenty' : 'Scanned talents'}: {data.scannedTalents}</p>
          {!items.length && <p>{pl ? 'Brak aspektów.' : 'No aspects found.'}</p>}
          {items.map(item => <details className="ke-aspect-entry" key={item.name}><summary><strong>{item.name}</strong><span className="ke-aspect-count" title={(pl ? 'Wystąpienia: ' : 'Occurrences: ') + item.occurrences}>{pl ? 'Talenty' : 'Talents'}: {item.talents.length}</span></summary><ul>{item.talents.map(talent => <li key={talent.code}><button type="button" className="ke-aspect-talent-link" onClick={() => setPreviewCode(talent.code)}>{talent.name || talent.code}</button> <small>{talent.code}</small></li>)}</ul></details>)}
        </>}
      </>}
    </section>
    {previewCode && <TalentQuickPreview key={previewCode + language} code={previewCode} language={language} onClose={() => setPreviewCode(null)} />}
  </div>;
}
