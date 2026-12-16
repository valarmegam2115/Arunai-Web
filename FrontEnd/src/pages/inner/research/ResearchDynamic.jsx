import React, { useState, useEffect } from 'react';
import { usePathname } from "../../../utils/router";
import { API_URL } from "../../../utils/api";

// Your old URLs -> Backend slugs
const PATH_TO_SLUG = {
  '/research': 'about-research',
  '/research/advisory': 'research-advisory-committee',
  '/research/centres': 'research-centres',
  '/research/supervisors': 'recognized-supervisor-list',
  '/research/funded-projects': 'funded-projects',
  '/research/publication': 'publication',
  '/research/patent': 'patent',
  '/research/mou': 'memorandum-of-understanding',
  '/research/book': 'book-book-chapter',
  '/research/book-book-chapter': 'book-book-chapter',
};

// Backend slugs -> Your old URLs (for left menu click)
const SLUG_TO_PATH = {
  'about-research': '/research',
  'research-advisory-committee': '/research/advisory',
  'research-centres': '/research/centres',
  'recognized-supervisor-list': '/research/supervisors',
  'funded-projects': '/research/funded-projects',
  'publication': '/research/publication',
  'patent': '/research/patent',
  'memorandum-of-understanding': '/research/mou',
  'book-book-chapter': '/research/book-book-chapter',
};

const ResearchDynamic = () => {
  const pathname = usePathname();
  const currentSlug = PATH_TO_SLUG[pathname] || 'about-research';

  const [menus, setMenus] = useState([]);
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/research/pages`)
      .then(r => r.json())
      .then(d => { if (d.success) setMenus(d.data); });
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/api/research/pages/${currentSlug}`)
      .then(r => r.json())
      .then(d => { if (d.success) setPage(d.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [currentSlug]);

  const goTo = (slug) => {
    const path = SLUG_TO_PATH[slug] || '/research';
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  if (loading) return <div style={{ padding: 40 }}>Loading...</div>;
  if (!page) return <div style={{ padding: 40 }}>Page not found</div>;

  const isTablePage = ['research-advisory-committee', 'recognized-supervisor-list', 'research-centres'].includes(currentSlug);

    return (
    <div style={{ display: 'flex', gap: 32, maxWidth: 1150, margin: '0 auto', padding: '20px', alignItems: 'flex-start' }}>
      <div style={{ width: 280, background: '#0A2A7A', borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
        <div style={{ background: '#F5B301', padding: '12px 16px', fontWeight: 800, letterSpacing: 1 }}>RESEARCH</div>
        {menus.map(m => (
          <div key={m.slug} onClick={() => goTo(m.slug)}
            style={{
              padding: '14px 16px', cursor: 'pointer', color: '#fff',
              background: m.slug === currentSlug ? '#0A1F5C' : 'transparent',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              borderLeft: m.slug === currentSlug ? '4px solid #F5B301' : '4px solid transparent',
            }}>
            {m.title}
          </div>
        ))}
      </div>

            <div style={{ flex: 1, maxWidth: 720, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', margin: 0, fontSize: 22, fontWeight: 800 }}>{page.title}</h1>
        <div style={{ width: 60, height: 4, background: '#E53935', margin: '10px auto 20px auto' }}></div>
                {page.intro && (() => {
          let parts = page.intro.replace(/\r\n/g, '\n').split(/\n\s*\n/);
          if (parts.length === 1 && parts[0].includes('Objectives')) {
            parts = parts[0].split(/(Objectives)/);
          }
          return parts.map((para, i) => {
            const text = para.trim();
            if (!text) return null;
            if (text === 'Objectives') {
              return (
                <h3 key={i} style={{ margin: '28px 0 12px', paddingLeft: 10, borderLeft: '4px solid #E53935', fontSize: 19, fontWeight: 800, textAlign: 'left' }}>
                  Objectives
                </h3>
              );
            }
            return (
              <p key={i} style={{ lineHeight: 1.9, fontSize: 15, textAlign: 'justify', textJustify: 'inter-word', wordSpacing: '0.5px', margin: '0 0 16px 0' }}>
                {text}
              </p>
            );
          });
        })()}
        {page.items.length === 0 && <p>No records yet. Add from Admin.</p>}

        {isTablePage ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20 }}>
            <thead><tr style={{ background: '#0A2A7A', color: '#fff' }}>
              <th style={{ padding: 10, textAlign: 'left' }}>Name / Title</th>
              <th style={{ padding: 10, textAlign: 'left' }}>Details</th>
              <th style={{ padding: 10 }}>Document</th>
            </tr></thead>
            <tbody>
              {page.items.map(it => (
                <tr key={it.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: 10 }}><b>{it.title}</b><br /><small>{it.subtitle}</small></td>
                  <td style={{ padding: 10 }}>{it.description}</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>
                    {it.file_url && <a href={it.file_url.startsWith('http') ? it.file_url : `${API_URL}${it.file_url}`} target="_blank" rel="noreferrer">View PDF</a>}
                    {it.link_url && <a href={it.link_url} target="_blank" rel="noreferrer">Link</a>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ display: 'grid', gap: 16, marginTop: 20 }}>
            {page.items.map(it => (
              <div key={it.id} style={{ border: '1px solid #eee', borderLeft: '5px solid #0A2A7A', borderRadius: 8, padding: 16 }}>
                <h3 style={{ margin: 0 }}>{it.title}</h3>
                {it.subtitle && <p style={{ color: '#666', margin: '6px 0' }}>{it.subtitle}</p>}
                {it.description && <p style={{ lineHeight: 1.6 }}>{it.description}</p>}
                {it.category && <span style={{ background: '#FFF3CD', padding: '4px 10px', borderRadius: 20, fontSize: 12 }}>{it.category}</span>}
                <div style={{ marginTop: 10 }}>
                  {it.file_url && <a href={it.file_url.startsWith('http') ? it.file_url : `${API_URL}${it.file_url}`} target="_blank" rel="noreferrer">📄 View PDF</a>}{' '}
                  {it.link_url && <a href={it.link_url} target="_blank" rel="noreferrer">🔗 View Link</a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearchDynamic;