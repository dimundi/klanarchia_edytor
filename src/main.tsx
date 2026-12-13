import ArchetypeLibrary from './ArchetypeLibrary';
import PersonalCards from './PersonalCards';
import TalentLibrary from './TalentLibrary';
import AspectLibrary from './AspectLibrary';
import LanguageLibrary from './LanguageLibrary';
import { configureApi } from './editor-api';
import StylesColours from './StylesColours';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import TalentTemplateCreator from './TalentTemplateCreator';
import SheetTemplateCreator from './SheetTemplateCreator';
import SheetCardEditor from './SheetCardEditor';
import {loadCardFonts,loadSheetTextFonts} from './card-fonts';
import type {PublicCataloguePage} from './card-catalogue';
const logoUrl = new URL('./assets/klanarchia-logo.webp', import.meta.url).href;

type Config = { userId: number; language: 'pl' | 'en'; apiUrl: string; nonce: string; bootstrap?:{status:'ok';permissions:{accessEditor:boolean;manageTemplates:boolean;manageSheetTemplates:boolean};catalogue?:PublicCataloguePage} };
type View = 'card-catalogue' | 'cards' | 'welcome' | 'characters' | 'my-talents' | 'talents' | 'talent-templates' | 'styles-colors' | 'card-layouts' | 'bases' | 'archetypes' | 'aspects' | 'languages' | 'dictionary';
const userViews: View[] = ['card-catalogue','characters', 'my-talents'];
const designViews: View[] = ['talents', 'cards', 'bases', 'dictionary', 'styles-colors', 'talent-templates', 'card-layouts'];
const baseViews: View[] = ['aspects', 'languages','archetypes'];
const allViews: View[] = ['welcome', ...userViews, ...designViews, ...baseViews];
const messages = {
  pl: {
    editor: 'EDYTOR', expand: 'Rozwiń na całe okno', expandHint: 'Powiększ', restore: 'Wróć do strony', menu: 'Menu edytora', personal: 'Twoja przestrzeń', design: 'Projektowanie',
    loading: 'Sprawdzanie dostępu…', home: 'Przejdź do strony Witaj', shortcuts: 'Na skróty', welcomeHeading: 'Witaj w\u00a0edytorze materiałów do RPG Klanarchia', welcomeTitle: 'Edytor talentów i\u00a0postaci został odblokowany podczas zbiórki Klanarchii.', welcomeLead: 'Możesz już z\u00a0niego korzystać, ale nadal jest w\u00a0trakcie tworzenia i\u00a0nie ma jeszcze pełnej funkcjonalności. Wszystkie zawarte tutaj materiały należy traktować jako prototypowe.',
    descriptions: { 'card-catalogue':'Oficjalne karty, przygody i gotowe PDF-y.',cards: 'Karty postaci oparte na szablonach.', characters: 'Twoje zapisane i wypełnione karty postaci.', 'my-talents': 'Wkrótce dostępne.', talents: 'Treści, parametry i\u00a0porządkowanie biblioteki talentów.', 'talent-templates': 'Wygląd kart talentów: układ, teksty i\u00a0symbole.', 'styles-colors': 'Wspólne style oznaczeń tekstu i\u00a0paleta kolorów.', 'card-layouts': 'Gotowa grafika tła i zapis szablonu karty postaci.', bases: 'Bazy materiałów.', archetypes:'Domyślne cechy archetypów.', aspects: 'Baza aspektów.', languages: 'Baza języków postaci.', dictionary: 'Słownik.' },
    unavailable: 'Wkrótce dostępne.', testVersion: 'Wersja testowa', loginRequired: 'Zaloguj się, aby korzystać z tej zakładki.',
    error: 'Nie udało się potwierdzić dostępu. Odśwież stronę i\u00a0sprawdź logowanie.',
    views: { 'card-catalogue':'Karty postaci',cards: 'Karty postaci', welcome: 'Witaj', characters: 'Moje postacie', 'my-talents': 'Moje talenty', talents: 'Talenty', 'talent-templates': 'Szablony talentów', 'styles-colors': 'Style i\u00a0kolory', 'card-layouts': 'Szablony kart postaci', bases: 'Bazy', archetypes:'Archetypy', aspects: 'Aspekty', languages: 'Języki', dictionary: 'Słownik' }
  },
  en: {
    editor: 'EDITOR', expand: 'Expand to window', expandHint: 'Expand', restore: 'Return to page', menu: 'Editor menu', personal: 'Your workspace', design: 'Design',
    loading: 'Checking access…', home: 'Go to Welcome', shortcuts: 'Shortcuts', welcomeHeading: 'Welcome to the Klanarchia RPG materials editor', welcomeTitle: 'The talent and character editor was unlocked during the Klanarchia crowdfunding campaign.', welcomeLead: 'You can already use it, but it is still in development and does not yet offer its full functionality. All materials available here should be treated as prototypes.',
    descriptions: { 'card-catalogue':'Official cards, adventures and prepared PDFs.',cards: 'Character cards based on templates.', characters: 'Not implemented yet.', 'my-talents': 'Coming soon.', talents: 'Content, parameters and organisation of the talent library.', 'talent-templates': 'Talent card design: layout, text and symbols.', 'styles-colors': 'Shared text annotation styles and colour palette.', 'card-layouts': 'Character sheet background and template storage.', bases: 'Material databases.', archetypes:'Default archetype traits.', aspects: 'Aspect database.', languages: 'Character language database.', dictionary: 'Glossary.' },
    unavailable: 'Coming soon.', testVersion: 'Test version', loginRequired: 'Log in to use this tab.',
    error: 'Unable to confirm access. Reload the page and check your login.',
    views: { 'card-catalogue':'Character cards',cards: 'Character cards', welcome: 'Welcome', characters: 'My characters', 'my-talents': 'My talents', talents: 'Talents', 'talent-templates': 'Talent templates', 'styles-colors': 'Styles and colours', 'card-layouts': 'Character sheet templates', bases: 'Databases', archetypes:'Archetypes', aspects: 'Aspects', languages: 'Languages', dictionary: 'Glossary' }
  }
};
function selectedView(): View {
  const value = window.location.hash.slice(1) as View;
  return allViews.includes(value) ? value : 'welcome';
}
function Icon({ view }: { view: View }) {
  const paths: Record<View, string> = {
    'card-catalogue':'M3 6h7l2 2h9v12H3V6ZM3 6V4h7l2 2',
    welcome: 'M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7',
    characters: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    'my-talents': 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z',
    talents: 'M5 3h14v18H5V3ZM8 7h8M8 11h8M8 15h5',
    'talent-templates': 'M3 5h18v14H3V5ZM3 10h18M8 10v9',
    'styles-colors': 'M4 4h7v7H4V4ZM14 4h6v6h-6V4ZM4 14h6v6H4v-6ZM17 13a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
    'card-layouts': 'M4 3h16v18H4V3ZM8 7h8M8 11h3v6H8v-6ZM14 11h2M14 15h2',
    cards: 'M6 3h14v18H6V3ZM3 6v15M10 8h6M10 12h6M10 16h4',
    bases: 'M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v6c0 4 16 4 16 0V6M4 12v6c0 4 16 4 16 0v-6',
    archetypes:'M4 4h16v16H4V4ZM8 8h8M8 12h8M8 16h8',
    aspects: 'M12 3 3 8v8l9 5 9-5V8l-9-5ZM3 8l9 5 9-5M12 13v8',
    languages: 'M3 5h12M9 3v2M5 5c0 6 4 9 8 11M13 5c0 6-4 9-8 11M14 21l4-10 4 10M16 17h4',
    dictionary: 'M12 5C8 2 3 3 3 3v16s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2Zm0 0v16'
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[view]} /></svg>;
}
function App({ config }: { config: Config }) {
  useEffect(()=>{
    // Load the shared fonts while the workspace starts, before a card needs them.
    void loadCardFonts().catch(()=>{});
    void loadSheetTextFonts('immortal').catch(()=>{});
  },[]);
  const t = messages[config.language];
  const [view, setView] = useState<View>(selectedView);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showExpandHint, setShowExpandHint] = useState(() => {
    try { return !document.cookie.split(';').some(cookie => cookie.trim() === 'ke_expand_hint_seen=1'); }
    catch { return true; }
  });
  function toggleExpanded() {
    if (!expanded) {
      setShowExpandHint(false);
      try {
        document.cookie = `ke_expand_hint_seen=1; Max-Age=31536000; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
      } catch { /* Brak zgody przeglądarki na zapis nie blokuje powiększenia. */ }
    }
    setExpanded(value => !value);
  }
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(config.bootstrap?'ready':'loading');
  const [canDesign, setCanDesign] = useState(config.bootstrap?.permissions.accessEditor??false);
  const [canManageTemplates, setCanManageTemplates] = useState(config.bootstrap?.permissions.manageTemplates??false);
  const [canManageSheetTemplates,setCanManageSheetTemplates]=useState(config.bootstrap?.permissions.manageSheetTemplates??false);
  const [hintVisible, setHintVisible] = useState(false);
  const [hintLeaving, setHintLeaving] = useState(false);
  useEffect(() => {
    if (!showExpandHint || expanded || status !== 'ready') return;
    const enter = window.setTimeout(() => { setHintLeaving(false); setHintVisible(true); }, 1000);
    const leave = window.setTimeout(() => setHintLeaving(true), 7000);
    const finish = window.setTimeout(() => { setHintVisible(false); setShowExpandHint(false); }, 7400);
    return () => { window.clearTimeout(enter); window.clearTimeout(leave); window.clearTimeout(finish); };
  }, [showExpandHint, expanded, status]);
  useEffect(() => {
    const changed = () => { setView(selectedView()); setMenuOpen(false); };
    window.addEventListener('hashchange', changed);
    return () => window.removeEventListener('hashchange', changed);
  }, []);
  useEffect(() => {
    if(config.bootstrap)return;
    const controller = new AbortController();
    fetch(config.apiUrl, { credentials: 'same-origin', headers: { 'X-WP-Nonce': config.nonce }, signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Access denied');
        const data = await response.json();
        if (data.status !== 'ok') throw new Error('Invalid response');
        setCanDesign(data.permissions?.accessEditor === true);
        setCanManageTemplates(data.permissions?.manageTemplates === true);
        setCanManageSheetTemplates(data.permissions?.manageSheetTemplates === true);
        setStatus('ready');
      })
      .catch(error => { if (error.name !== 'AbortError') setStatus('error'); });
    return () => controller.abort();
  }, [config]);
  useEffect(() => {
    if (!expanded) return;
    const root = document.getElementById('klanarchia-editor');
    if (!root) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const hidden: { element: HTMLElement; inert: boolean }[] = [];
    // Wyłączamy fokus i interakcję z zasłoniętą stroną, zachowując wcześniejszy stan.
    let branch: HTMLElement = root;
    while (branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling !== branch && sibling instanceof HTMLElement && !['SCRIPT', 'STYLE', 'LINK', 'HEAD'].includes(sibling.tagName)) {
          hidden.push({ element: sibling, inert: sibling.inert });
          sibling.inert = true;
        }
      }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }
    root.classList.add('ke-expanded');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setExpanded(false); }
    };
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('keydown', escape);
      root.classList.remove('ke-expanded');
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      hidden.forEach(({ element, inert }) => { element.inert = inert; });
      root.querySelector<HTMLButtonElement>('.ke-expand-toggle')?.focus({ preventScroll: true });
    };
  }, [expanded]);
  const isDesign = designViews.includes(view) || baseViews.includes(view);
  const allowed = (!isDesign || canDesign) && (view!=='card-layouts'||canManageSheetTemplates);
  const hasWorkspaceHeader = !['welcome', 'talent-templates', 'card-layouts', 'cards', 'card-catalogue','characters', 'talents', 'bases', ...baseViews].includes(view);
  function choose(next: View) {
    if(next==='card-layouts'&&!canManageSheetTemplates)return;
    if(next==='characters'&&!window.dispatchEvent(new Event('ke:open-personal-cards',{cancelable:true})))return;
    if(next==='card-catalogue'&&!window.dispatchEvent(new Event('ke:open-card-catalogue',{cancelable:true})))return;
    if(next==='cards'&&!window.dispatchEvent(new Event('ke:open-card-library',{cancelable:true})))return;
    if(next==='card-layouts'&&!window.dispatchEvent(new Event('ke:open-sheet-library',{cancelable:true})))return;
    if(next==='talents'&&!window.dispatchEvent(new Event('ke:open-talent-library',{cancelable:true})))return;
    window.location.hash = next;
    setView(next);
    setMenuOpen(false);
  }
  function items(views: View[]) {
    return views.map(item => <button key={item} type="button" className="ke-menu-item" aria-current={view === item || (item === 'bases' && baseViews.includes(view)) ? 'page' : undefined} onClick={() => choose(item)}><Icon view={item} /><span>{t.views[item]}</span></button>);
  }
  function shortcuts(views: View[]) {
    return views.filter((item): item is Exclude<View, 'welcome'> => item !== 'welcome').map(item =>
      <button key={item} type="button" className="ke-shortcut" onClick={() => choose(item)}>
        <span className="ke-shortcut-icon"><Icon view={item} /></span>
        <span className="ke-shortcut-title">{t.views[item]}</span>
        <span className="ke-shortcut-description">{t.descriptions[item]}</span>
      </button>
    );
  }
  return <div className="ke-shell" lang={config.language}>
    <header className="ke-topbar">
      <h1 className="ke-brand"><button type="button" className="ke-brand-home" aria-label={t.home} onClick={() => choose('welcome')}><img src={logoUrl} alt="Klanarchia" width="320" height="200" /><span>{t.editor}</span></button></h1>
      <button type="button" className="ke-menu-toggle" aria-expanded={menuOpen} aria-controls="ke-navigation" onClick={() => setMenuOpen(open => !open)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>{t.menu}</button>
      <nav id="ke-navigation" className={`ke-navigation${menuOpen ? ' is-open' : ''}`} aria-label={t.menu}>
        <div className="ke-menu-group"><p className="ke-group-label">{t.personal}</p>{items(userViews)}</div>
        {canDesign && <div className="ke-menu-group"><p className="ke-group-label">{t.design}</p>{items(designViews.filter(v=>v!=='card-layouts'||canManageSheetTemplates))}</div>}
      </nav>
      <div className="ke-expand-control"><button type="button" className="ke-expand-toggle" aria-pressed={expanded} aria-label={expanded ? t.restore : t.expand} title={expanded ? `${t.restore} (Esc)` : t.expand} aria-describedby={hintVisible && showExpandHint && !expanded && status === 'ready' ? 'ke-expand-hint' : undefined} onClick={toggleExpanded}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={expanded ? 'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6' : 'M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5'} /></svg>
      </button>
      {hintVisible && showExpandHint && !expanded && status === 'ready' && <div id="ke-expand-hint" className={`ke-expand-hint${hintLeaving ? ' is-leaving' : ''}`} role="note">
        <svg className="ke-hint-arrow" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 26C17 26 22 17 22 3M16 9l6-6 4 7" /></svg>
        {t.expandHint}
      </div>}
      </div>
    </header>
    <section className="ke-workspace" aria-labelledby={hasWorkspaceHeader ? 'ke-view-title' : undefined} aria-label={hasWorkspaceHeader ? undefined : t.views[view]}>
      {hasWorkspaceHeader && <header className="ke-workspace-header"><p className="ke-breadcrumb">{isDesign ? t.design : t.personal}</p><h2 id="ke-view-title">{t.views[view]}</h2></header>}
      <div className="ke-workspace-body">
        {status === 'ready' && canDesign && (view === 'bases' || baseViews.includes(view)) && <nav className="ke-bases-navigation" aria-label={t.views.bases}>{items(baseViews)}</nav>}
        {status === 'ready' && canDesign && <div hidden={view !== 'archetypes'}><ArchetypeLibrary active={view === 'archetypes'}/></div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'aspects'}><AspectLibrary language={config.language} /></div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'languages'}><LanguageLibrary language={config.language} active={view === 'languages'} /></div>}
        {status === 'ready' && canManageSheetTemplates && <div hidden={view !== 'card-layouts'}><SheetTemplateCreator language={config.language} active={view === 'card-layouts'} canManage={canManageSheetTemplates} /></div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'cards'}><SheetCardEditor language={config.language} active={view === 'cards'} canManageAssets={canManageTemplates} /></div>}
        {view === 'welcome' && status === 'ready' && <div className="ke-welcome">
          <h2 className="ke-welcome-heading">{t.welcomeHeading}</h2><aside className="ke-welcome-intro" aria-label={t.testVersion}><div className="ke-welcome-warning-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5m0 3v1"/></svg><strong>{t.testVersion}</strong></div><p><strong>{t.welcomeTitle}</strong></p><p>{t.welcomeLead}</p></aside>
          <section className="ke-welcome-section" aria-labelledby="ke-personal-title"><h3 id="ke-personal-title">{t.shortcuts}</h3><div className="ke-shortcuts">{shortcuts(userViews)}</div></section>
        </div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'talent-templates'}><TalentTemplateCreator canManage={canManageTemplates} storageKey={`ke:talent-templates:${config.userId}`} language={config.language} active={view === 'talent-templates'} /></div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'talents'}><TalentLibrary language={config.language} active={view === 'talents'} /></div>}
        {status === 'ready' && canDesign && <div hidden={view !== 'styles-colors'}><StylesColours language={config.language} storageKey={'ke:styles-colors:' + config.userId} /></div>}
        {status === 'ready' && <div hidden={view !== 'card-catalogue'}><PersonalCards initialCatalogue={config.bootstrap?.catalogue} active={view === 'card-catalogue'} canSave={config.userId>0} /></div>}
        {status === 'ready' && config.userId>0 && <div hidden={view!=='characters'}><PersonalCards active={view==='characters'} mode="saved" canSave={config.userId>0}/></div>}
        {status === 'ready' && view==='my-talents' && <div className="ke-status"><p>{config.userId>0?t.unavailable:t.loginRequired}</p></div>}
        {status === 'ready' && config.userId===0 && view==='characters' && <p className="ke-status">{t.loginRequired}</p>}
        {status === 'loading' && <p className="ke-status" role="status">{t.loading}</p>}
        {(status === 'error' || (status === 'ready' && !allowed)) && <p className="ke-status ke-error" role="alert">{t.error}</p>}
      </div>
    </section>
  </div>;
}
const mount = document.getElementById('klanarchia-editor');
if (mount?.dataset.config) {
  const config: Config = JSON.parse(mount.dataset.config);
  configureApi(config);
  createRoot(mount).render(<App config={config} />);
}
