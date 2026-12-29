import React, { useState, useEffect } from 'react';
import { usePathname } from "../../../utils/router";
import { API_URL } from "../../../utils/api";

const PATH_TO_SLUG = {
  '/research': 'about-research',
  '/research/advisory': 'research-advisory-committee',
  '/research/centres': 'research-centres',
  '/research/supervisors': 'recognized-supervisor-list',
  '/research/funded-projects': 'funded-projects',
  '/research/publication': 'publication',
  '/research/patent': 'patent',
  '/research/mou': 'memorandum-of-understanding',
//  '/research/book-chapter': 'book-book-chapter',
};

const SLUG_TO_PATH = {
  'about-research': '/research',
  'research-advisory-committee': '/research/advisory',
  'research-centres': '/research/centres',
  'recognized-supervisor-list': '/research/supervisors',
  'funded-projects': '/research/funded-projects',
  'publication': '/research/publication',
  'patent': '/research/patent',
  'memorandum-of-understanding': '/research/mou',
 // 'book-book-chapter': '/research/book-chapter',
};
const MENU_ICONS = {
  'about-research': 'ℹ',
  'research-advisory-committee': '👥',
  'research-centres': '🏛',
  'recognized-supervisor-list': '🎓',
  'funded-projects': '💰',
  'publication': '📖',
  'patent': '💡',
  'memorandum-of-understanding': '🤝',
 // 'book-book-chapter': '📘',
};

const MENU_TITLES = {
  'about-research': 'About Research',
  'research-advisory-committee': 'Research Advisory Committee Members',
  'research-centres': 'Research Centres',
  'recognized-supervisor-list': 'Recognized Supervisor List',
  'funded-projects': 'Funded Projects',
  'publication': 'Publication',
  'patent': 'Patent',
  'memorandum-of-understanding': 'Memorandum of Understanding',
//  'book-book-chapter': 'BOOK/BOOK CHAPTER',
};

const ResearchDynamic = () => {
  const pathname = usePathname();
  const currentSlug = PATH_TO_SLUG[pathname] || 'about-research';
  const [menus, setMenus] = useState([]);
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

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
    setShowMenu(false);
    const path = SLUG_TO_PATH[slug] || '/research';
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;
  if (!page) return <div style={{ padding: 40, textAlign: 'center' }}>Page not found</div>;

  const isListPage = ['publication', 'memorandum-of-understanding', 'book-book-chapter'].includes(currentSlug);
  const isTablePage = ['research-advisory-committee', 'research-centres', 'recognized-supervisor-list', 'funded-projects', 'patent'].includes(currentSlug);

  const TABLE_HEADERS = {
    'research-advisory-committee': ['S.No', 'Faculty Name', 'Designation/Department', 'Position'],
    'research-centres': ['S.No', 'Department', 'Code', 'Affiliating Body'],
    'recognized-supervisor-list': ['S.No', 'Ref.No', 'Name', 'Department', 'Research Area', 'Email'],
    'funded-projects': ['S.No', 'Title of the Research Project', 'Duration', 'Amount (Rs.)', 'Funding Agency', 'Principal Investigator'],
    'patent': ['S.No', 'Application No.', 'Status', 'Inventor/s Name', 'Title of the Patent', 'Year'],
  };

  const TABLE_COLUMNS = {
    'research-advisory-committee': [{ key: 'title' }, { key: 'subtitle', red: true }, { key: 'description' }],
    'research-centres': [{ key: 'title' }, { key: 'subtitle', red: true }, { key: 'description' }],
    'recognized-supervisor-list': [{ key: 'link_url' }, { key: 'title' }, { key: 'subtitle' }, { key: 'description' }, { key: 'category' }],
    'funded-projects': [{ key: 'title' }, { key: 'subtitle' }, { key: 'description' }, { key: 'category' }, { key: 'link_url' }],
    'patent': [{ key: 'title' }, { key: 'subtitle', red: true }, { key: 'description' }, { key: 'category' }, { key: 'link_url' }],
  };

  // --- THIS WAS MISSING ---
    const renderIntro = () => {
    if (!page.intro) return null;

    // About Research: split into 2 paragraphs + Objectives heading
    if (currentSlug === 'about-research') {
      // DB intro already has "Objectives" inside it - remove it, else it shows twice
      const cleanIntro = page.intro.replace(/Objectives/gi, '').replace(/\s+/g, ' ').trim();
      const parts = cleanIntro.split('Encourage faculty');
             const para1 = parts[0] || cleanIntro;
      const para2 = parts[1] ? 'Encourage faculty' + parts[1] : '';
      return (
        <div>
          <p style={{ lineHeight: 1.9, fontSize: 15, textAlign: 'justify', textJustify: 'inter-word', margin: '0 0 16px 0' }}>{para1}</p>
          <h3 style={{ fontSize: 17, fontWeight: 800, margin: '18px 0 10px 0', textAlign: 'left' }}>Objectives</h3>
          {para2 && <p style={{ lineHeight: 1.9, fontSize: 15, textAlign: 'justify', textJustify: 'inter-word', margin: '0 0 16px 0' }}>{para2}</p>}
        </div>
      );
    }
    // All other pages: single intro paragraph, justified (Centres intro)
    return (
      <p style={{ lineHeight: 1.9, fontSize: 15, textAlign: 'justify', textJustify: 'inter-word', margin: '0 0 20px 0' }}>{page.intro}</p>
    );
  };

  const renderTable = () => {
    const headers = TABLE_HEADERS[currentSlug] || ['S.No', 'Details'];
    const colsDef = TABLE_COLUMNS[currentSlug] || [{ key: 'title' }];
    return (
      <div style={{ overflowX: 'auto', marginTop: 10, borderRadius: 14, border: '1px solid #dbe3f0', boxShadow: '0 4px 18px rgba(0,26,102,0.08)', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, background: '#fff', minWidth: 640 }}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} style={{ background: 'linear-gradient(135deg,#001a66,#0b2a8a)', color: '#fff', border: '1px solid #0b2a8a', padding: '14px 14px', textAlign: i === 0 ? 'center' : 'left', fontWeight: 800, fontSize: 13, letterSpacing: 0.4, textTransform: 'uppercase', lineHeight: 1.4, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {page.items.map((it, idx) => (
              <tr key={it.id} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f0f5ff' }}>
                <td style={{ border: '1px solid #dbe3f0', padding: '12px 14px', verticalAlign: 'top', textAlign: 'center', fontWeight: 800, color: '#001a66', width: 56 }}>{idx + 1}</td>
                {colsDef.map((col, ci) => (
                  <td key={ci} style={{ border: '1px solid #dbe3f0', padding: '12px 14px', verticalAlign: 'top', lineHeight: 1.65, fontWeight: ci === 0 ? 700 : 500, color: col.red ? '#c21807' : '#222' }}>
                    {it[col.key] || ''}
                    {ci === colsDef.length - 1 && it.file_url && (
                      <div style={{ marginTop: 8 }}>
                        <a href={it.file_url.startsWith('http') ? it.file_url : `${API_URL}${it.file_url}`} target="_blank" rel="noreferrer" style={{ display: 'inline-block', background: '#001a66', color: '#fff', padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 800, textDecoration: 'none', letterSpacing: 0.5 }}>VIEW PDF</a>
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };


  const renderList = () => (
    <div style={{ marginTop: 10 }}>
      {page.items.map((it, idx) => (
        <p key={it.id} style={{ lineHeight: 1.9, fontSize: 15, textAlign: 'justify', textJustify: 'inter-word', margin: '0 0 22px 0', paddingLeft: 6 }}>
          <span style={{ marginRight: 8 }}>{idx + 1}.</span>
          {it.title}{it.subtitle ? ` ${it.subtitle}` : ''}{it.description ? ` ${it.description}` : ''}{it.category ? ` ${it.category}` : ''}
          {it.file_url && <> <a href={it.file_url.startsWith('http') ? it.file_url : `${API_URL}${it.file_url}`} target="_blank" rel="noreferrer">View PDF</a></>}
          {it.link_url && <> <a href={it.link_url} target="_blank" rel="noreferrer">Link</a></>}
        </p>
      ))}
    </div>
  );

    return (
    <>
      <style>{`
        .research-layout{display:flex;gap:32px;max-width:1150px;margin:0 auto;padding:20px;align-items:flex-start;background:#fff;box-sizing:border-box}
        .research-sidebar{width:280px;flex-shrink:0;background:#0A2A7A;border-radius:8px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}
        .research-content{flex:1;min-width:0;background:#fff;border-radius:12px;box-shadow:0 2px 16px rgba(0,0,0,.06);padding:24px 32px;box-sizing:border-box}
        .research-table-wrap{overflow-x:auto;margin-top:10px;-webkit-overflow-scrolling:touch}
        .research-menu-arrow{display:none}
        @media (max-width:900px){
          .research-sidebar{border-radius:14px}
          .research-menu-header{cursor:pointer;display:flex;align-items:center;justify-content:space-between}
          .research-menu-arrow{display:block;font-size:14px}
          .research-menu-items{display:none}
          .research-menu-items.open{display:block}
          .research-layout{flex-direction:column;gap:16px;padding:12px;width:100%}
          .research-sidebar{width:100%}
          .research-content{width:100%;padding:18px 14px}
          .research-content h1{font-size:19px !important;line-height:1.35}
          .research-content p{font-size:14px !important;line-height:1.85 !important}
          .research-table-wrap table{min-width:640px}
        }
      `}</style>

      <div className="research-layout">
        <div className="research-sidebar">
                    <div className="research-menu-header" onClick={() => setShowMenu(!showMenu)} style={{ background: '#F5B301', padding: '14px 16px', textAlign: 'center', fontWeight: 900, fontSize: 18, letterSpacing: 0.5, color: '#000' }}>
            <span>RESEARCH</span>
            <span className="research-menu-arrow">{showMenu ? '▲' : '▼'}</span>
          </div>
          <div className={`research-menu-items ${showMenu ? 'open' : ''}`}>
                    {menus.filter(m => m.slug !== 'book-book-chapter').map(m => {
            const active = m.slug === currentSlug;
            return (
              <div key={m.slug} onClick={() => goTo(m.slug)}
                style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '14px 16px', cursor: 'pointer', color: '#fff', background: active ? 'rgba(255,255,255,0.18)' : 'transparent', borderBottom: '1px solid rgba(255,255,255,0.12)', borderLeft: active ? '4px solid #F5B301' : '4px solid transparent', fontWeight: active ? 700 : 400 }}>
                <span style={{ fontSize: 16, color: '#F5B301' }}>{MENU_ICONS[m.slug] || '📄'}</span>
                <span style={{ lineHeight: 1.4 }}>{MENU_TITLES[m.slug] || m.title}</span>
              </div>
                        );
          })}
          </div>
        </div>

        <div className="research-content">
          <h1 style={{ textAlign: 'center', margin: 0, fontSize: 22, fontWeight: 800 }}>{currentSlug === 'research-centres' ? 'Recognized Research Centres' : page.title}</h1>
          <div style={{ width: 80, height: 4, margin: '10px auto 22px auto', background: 'linear-gradient(to right, #0A2A7A 50%, #E53935 50%)', borderRadius: 2 }}></div>
          {renderIntro()}
          {page.items.length === 0 && !page.intro && <p style={{ textAlign: 'center' }}>No records yet. Add from Admin.</p>}
          {isTablePage && page.items.length > 0 && <div className="research-table-wrap">{renderTable()}</div>}
          {isListPage && page.items.length > 0 && renderList()}
          {!isTablePage && !isListPage && page.items.length > 0 && renderList()}
        </div>
      </div>
    </>
  );
};

export default ResearchDynamic;