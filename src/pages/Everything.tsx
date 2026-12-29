import { useEffect, useMemo, useState } from 'react';
import { count, Kind, THINGS } from '@/data/everything';
import Bar from '@/site/Bar';
import Dotted from '@/site/Dotted';
import { day, kind, out } from '@/site/parts';

const GROUPS: [Kind, string][] = [['compete', 'Contests'], ['share', 'Notebooks and datasets'], ['build', 'Projects'], ['teach', 'Classes, talks, juries'], ['write', 'Articles'], ['research', 'Papers and awards']];
const ALL = THINGS.map((t, i) => ({ t, i, text: [t.t, t.s, t.r, t.at, day(t.d)].join(' ').toLowerCase() })).reverse();
const YEARS = [...new Set(ALL.map(o => o.t.d.slice(0, 4)))];

/** All things as plain text: newest first, with a search and the six kinds as filters. */
const Everything = () => {
  const [show, setShow] = useState<Kind | ''>(''), [q, setQ] = useState('');
  // the address keeps the choice, so a filtered list can be shared
  useEffect(() => { const p = new URLSearchParams(location.search), k = p.get('show') as Kind; if (GROUPS.some(g => g[0] === k)) setShow(k); if (p.get('q')) setQ(p.get('q')!); }, []);
  const go = (k: Kind | '', text: string) => { setShow(k); setQ(text); const p = new URLSearchParams(); if (k) p.set('show', k); if (text) p.set('q', text); history.replaceState(null, '', k || text ? '?' + p : location.pathname); };
  const list = useMemo(() => { const words = q.toLowerCase().split(/\s+/).filter(Boolean); return ALL.filter(o => (!show || o.t.k === show) && words.every(w => o.text.includes(w))); }, [show, q]), on = useMemo(() => new Set(list.map(o => o.i)), [list]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Bar />
      <main id="main" className="all">
        <h1><Dotted>{`All ${THINGS.length}, one by one`}</Dotted></h1>
        <p className="lead">Newest first. Every line has a link that shows it.</p>
        {/* one dot for each thing, in the order of time: the choice below lights them up */}
        <div className="strip" aria-hidden="true">{THINGS.map((t, i) => <a key={i} href={`#t${i}`} tabIndex={-1} title={t.t} data-off={on.has(i) ? undefined : ''} style={kind(t.k)} />)}</div>
        <div className="tools">
          <p className="chips" role="group" aria-label="Kind">
            <button aria-pressed={!show} onClick={() => go('', q)}>Everything<i>{THINGS.length}</i></button>
            {GROUPS.map(([k, name]) => <button key={k} aria-pressed={show === k} style={kind(k)} onClick={() => go(show === k ? '' : k, q)}>{name}<i>{count(k)}</i></button>)}
          </p>
          <label className="find"><span>Search</span><input type="search" value={q} onChange={e => go(show, e.target.value)} placeholder="Stanford, silver, Urdu" autoComplete="off" /></label>
        </div>
        <p className="found" role="status">{list.length === THINGS.length ? '' : list.length ? `${list.length} of ${THINGS.length}` : 'Nothing with these words. Try fewer.'}</p>
        {YEARS.map(y => {
          const rows = list.filter(o => o.t.d.slice(0, 4) === y);
          return rows.length > 0 && (
            <section key={y || 'none'} aria-label={y || 'Without a date'}>
              <h2>{y || 'Without a date'}</h2>
              <ul>{rows.map(({ t, i }) => <li key={i} id={`t${i}`} style={kind(t.k)}><span>{day(t.d).replace(/ ?\d{4}$/, '')}</span><i className="dot" /><a href={t.u} {...out}>{t.t}</a><em>{t.s}</em><p>{t.r}</p></li>)}</ul>
            </section>
          );
        })}
      </main>
    </>
  );
};
export default Everything;
