import { useEffect, useRef, useState } from 'react';
import { request } from './editor-api';
import './talent-library.css';
import './language-library.css';

type Link = { faction: string };
type Entry = { id?: number; name: string; kind: 'language' | 'writing'; description: string; factions: Link[]; revision: number };
type Catalogue = { items: Entry[]; factions: { code: string; name: string }[] };
const empty = (): Entry => ({ name: '', kind: 'language', description: '', factions: [], revision: 0 });

export default function LanguageLibrary({ language, active }: { language: 'pl' | 'en'; active: boolean }) {
  const pl = language === 'pl';
  const [data, setData] = useState<Catalogue | null>(null);
  const [draft, setDraft] = useState<Entry | null>(null);
  const [originalId, setOriginalId] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [faction, setFaction] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const alive = useRef(true);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => {
    if (!active || data) return;
    let current = true;
    request<Catalogue>('world-languages').then(value => { if (current) setData(value); }).catch((e: Error) => { if (current) setError(e.message); });
    return () => { current = false; };
  }, [active, data]);
  async function reload() {
    setError(''); setBusy(true);
    try { const value = await request<Catalogue>('world-languages'); if (alive.current) setData(value); }
    catch (e) { if (alive.current) setError((e as Error).message); }
    finally { if (alive.current) setBusy(false); }
  }
  function edit(item: Entry | null) {
    setDraft(item ? { ...item, factions: item.factions.map(link => ({ ...link })) } : empty());
    setOriginalId(item?.id ?? null); setError('');
    requestAnimationFrame(() => { form.current?.scrollIntoView({ block: 'nearest' }); form.current?.querySelector<HTMLInputElement>('input')?.focus(); });
  }
  async function save() {
    if (!draft || busy) return;
    setBusy(true); setError('');
    try {
      const result = await request<Entry>('world-languages', originalId === null ? 'POST' : 'PUT', { ...draft, id: originalId ?? undefined });
      if (!alive.current) return;
      setData(value => value && ({ ...value, items: [...value.items.filter(item => item.id !== originalId), result] }));
      setDraft(null); setOriginalId(null);
    } catch (e) { if (alive.current) setError((e as Error).message); }
    finally { if (alive.current) setBusy(false); }
  }
  async function archive(item: Entry) {
    if (!window.confirm((pl ? 'Wycofać język z listy: ' : 'Archive language: ') + item.name + '?')) return;
    setBusy(true); setError('');
    try {
      await request('world-languages', 'DELETE', { id: item.id, revision: item.revision });
      if (alive.current) { setData(value => value && ({ ...value, items: value.items.filter(entry => entry.id !== item.id) })); if (originalId === item.id) setDraft(null); }
    } catch (e) { if (alive.current) setError((e as Error).message); }
    finally { if (alive.current) setBusy(false); }
  }
  const fold = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/ł/gi, 'l').toLocaleLowerCase(language);
  const items = (data?.items ?? []).filter(item => fold(item.name + ' ' + item.description).includes(fold(query)) && (!faction || item.factions.some(link => link.faction === faction))).sort((a, b) => a.name.localeCompare(b.name, language));
  return <div className="ke-library ke-language-library">
    <section className="ke-language-content" aria-label={pl ? 'Baza języków' : 'Language database'}>
      <div className="ke-language-tools">
        <label>{pl ? 'Szukaj języka' : 'Find a language'}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label>{pl ? 'Frakcja' : 'Faction'}<select aria-label={pl ? 'Frakcja' : 'Faction'} value={faction} onChange={event => setFaction(event.target.value)}><option value="">{pl ? 'Wszystkie' : 'All'}</option>{data?.factions.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
        <button type="button" disabled={!data || busy || draft !== null} onClick={() => edit(null)}>{pl ? 'Dodaj język' : 'Add language'}</button>
        <button type="button" disabled={busy || draft !== null} onClick={() => void reload()}>{pl ? 'Odśwież' : 'Refresh'}</button>
      </div>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p role="status">{pl ? 'Wczytywanie…' : 'Loading…'}</p>}
      {draft && <form ref={form} className="ke-language-form" onSubmit={event => { event.preventDefault(); void save(); }}>
        <div className="ke-language-fields">
          <label>{pl ? 'Nazwa' : 'Name'}<input required maxLength={120} value={draft.name} disabled={busy} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label>
          <label>{pl ? 'Rodzaj' : 'Kind'}<select value={draft.kind} disabled={busy} onChange={event => setDraft({ ...draft, kind: event.target.value as Entry['kind'] })}><option value="language">{pl ? 'Język' : 'Language'}</option><option value="writing">{pl ? 'Pismo' : 'Writing'}</option></select></label>
          <label>{pl ? 'Opis' : 'Description'}<input maxLength={2000} value={draft.description} disabled={busy} onChange={event => setDraft({ ...draft, description: event.target.value })} /></label>
        </div>
        <fieldset disabled={busy}><legend>{pl ? 'Powiązania z frakcjami' : 'Faction relations'}</legend>
          {data?.factions.map(item => {
            const link = draft.factions.find(value => value.faction === item.code);
            return <div className="ke-language-faction" key={item.code}>
              <label><input type="checkbox" checked={!!link} onChange={event => setDraft({ ...draft, factions: event.target.checked ? [...draft.factions, { faction: item.code }] : draft.factions.filter(value => value.faction !== item.code) })} />{item.name}</label>
            </div>;
          })}
        </fieldset>
        <div className="ke-language-actions"><button type="submit" disabled={busy || !draft.name.trim()}>{busy ? (pl ? 'Zapisywanie…' : 'Saving…') : (pl ? 'Zapisz' : 'Save')}</button><button type="button" disabled={busy} onClick={() => setDraft(null)}>{pl ? 'Anuluj' : 'Cancel'}</button></div>
      </form>}
      {data && <><p className="ke-language-total">{pl ? 'Języki i pisma' : 'Languages and writing'}: {items.length} / {data.items.length}</p>
        {!items.length && <p>{pl ? 'Brak wyników.' : 'No results.'}</p>}
        {items.map(item => <article className="ke-language-row" key={item.id}>
          <div><em>{item.name}</em>{item.kind === 'writing' && <small> · {pl ? 'pismo' : 'writing'}</small>}<span className="ke-language-description">{item.description}</span></div>
          <div className="ke-language-links">{item.factions.map(link => <span key={link.faction}>{data.factions.find(value => value.code === link.faction)?.name ?? link.faction}</span>)}</div>
          <div className="ke-language-actions"><button type="button" disabled={busy || draft !== null} onClick={() => edit(item)}>{pl ? 'Edytuj' : 'Edit'}</button><button type="button" disabled={busy || draft !== null} onClick={() => void archive(item)}>{pl ? 'Wycofaj' : 'Archive'}</button></div>
        </article>)}
      </>}
    </section>
  </div>;
}
