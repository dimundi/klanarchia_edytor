import { useEffect, useRef, useState } from 'react';
import { readTalent, type TalentRecord } from './talent-api';
import { parseTemplate } from './talent-template-model';
import { talentPreviewTemplate } from './talent-preview';
import { usePalette } from './palette';
import TemplateThumbnail from './TemplateThumbnail';

export default function TalentQuickPreview({ code, language, onClose }: { code: string; language: 'pl' | 'en'; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const palette = usePalette(language);
  const [record, setRecord] = useState<TalentRecord | null>(null);
  const [error, setError] = useState('');
  const pl = language === 'pl';
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => { element?.close(); };
  }, []);
  useEffect(() => {
    let active = true;
    readTalent(code, language).then(async result => {
      if (!result.hasTranslation && language !== 'pl') result = await readTalent(code, 'pl');
      if (active) setRecord(result);
    }).catch((e: Error) => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [code, language]);
  const template = record ? talentPreviewTemplate(parseTemplate(record.template.template), record.settings, record.content) : null;
  return <dialog ref={dialog} className="ke-talent-quick-preview" aria-labelledby="ke-quick-preview-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose(); } }}>
    <header><h2 id="ke-quick-preview-title">{record?.content.title || (pl ? 'Podgląd talentu' : 'Talent preview')}</h2><button type="button" autoFocus onClick={onClose} aria-label={pl ? 'Zamknij podgląd' : 'Close preview'}>×</button></header>
    {error || palette.error ? <p role="alert">{error || (pl ? 'Nie udało się wczytać stylów.' : 'Could not load styles.')}</p> : !record || !template || palette.revision === null ? <p role="status">{pl ? 'Wczytywanie…' : 'Loading…'}</p> : <div className="ke-quick-preview-card"><TemplateThumbnail template={template} language={language} colours={palette.colours} annotations={palette.annotations} content={{ ...record.content, title: record.content.title + (record.settings.action ? (pl ? ' (akcja)' : ' (action)') : '') }} useCount={record.settings.usage === 'mission-one' ? 1 : 3} /></div>}
  </dialog>;
}
