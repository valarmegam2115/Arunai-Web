import React, { useState, useEffect } from 'react';
import { API_URL } from "../../utils/api";

const AdminResearch = () => {
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState('about-research');
  const [items, setItems] = useState([]);
  const [intro, setIntro] = useState('');
  const [pageId, setPageId] = useState(null);
  const [pageTitle, setPageTitle] = useState('');
  const [form, setForm] = useState({ title: '', subtitle: '', description: '', link_url: '', file_url: '', category: '', display_order: 999 });
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

  const loadPages = () => {
    fetch(`${API_URL}/api/research/pages`)
      .then(r => r.json())
      .then(d => { if (d.success) setPages(d.data); });
  };

  const loadItems = (slug) => {
    fetch(`${API_URL}/api/research/admin/items?page_slug=${slug}`, { headers })
      .then(r => r.json())
      .then(d => { if (d.success) setItems(d.data); });
  };

  useEffect(() => { loadPages(); }, []);

  useEffect(() => {
    if (!pages.length) return;
    const p = pages.find(x => x.slug === selectedPage);
    if (p) { setIntro(p.intro || ''); setPageId(p.id); setPageTitle(p.title); }
    loadItems(selectedPage);
  }, [selectedPage, pages]);

  // Same as Faculty photo upload - uses your existing /api/upload
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd
      });
      const d = await res.json();
      const url = d.fileUrl || d.url || d.data?.fileUrl || d.data?.url || '';
      if (url) setForm(f => ({ ...f, file_url: url }));
      else alert('Upload done but no URL returned: ' + JSON.stringify(d));
    } catch (err) { alert('Upload failed'); }
    setUploading(false);
  };

  const saveIntro = async () => {
    const res = await fetch(`${API_URL}/api/research/pages/${pageId}`, {
      method: 'PUT', headers, body: JSON.stringify({ title: pageTitle, intro, is_active: true, display_order: 0 })
    });
    const d = await res.json();
    if (d.success) { alert('Intro saved'); loadPages(); }
    else alert(d.message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `${API_URL}/api/research/items/${editId}` : `${API_URL}/api/research/items`;
    const method = editId ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers, body: JSON.stringify({ ...form, page_slug: selectedPage }) });
    const d = await res.json();
    if (d.success) {
      setForm({ title: '', subtitle: '', description: '', link_url: '', file_url: '', category: '', display_order: 999 });
      setEditId(null); loadItems(selectedPage); alert('Saved');
    } else alert(d.message);
  };

  const handleToggle = async (id) => {
    await fetch(`${API_URL}/api/research/items/${id}/toggle`, { method: 'PUT', headers });
    loadItems(selectedPage);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await fetch(`${API_URL}/api/research/items/${id}`, { method: 'DELETE', headers });
    loadItems(selectedPage);
  };

  const handleEdit = (it) => {
    setEditId(it.id);
    setForm({ title: it.title, subtitle: it.subtitle || '', description: it.description || '', link_url: it.link_url || '', file_url: it.file_url || '', category: it.category || '', display_order: it.display_order ?? 999 });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20 }}>
      <h2>Research Admin</h2>

      <label>Select Page:</label>
      <select value={selectedPage} onChange={e => setSelectedPage(e.target.value)} style={{ width: '100%', padding: 10, marginBottom: 20 }}>
        {pages.map(p => <option key={p.slug} value={p.slug}>{p.title} ({p.slug})</option>)}
      </select>

      {/* Page Intro - for About Research */}
      <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, marginBottom: 20 }}>
        <h3 style={{ marginTop: 0 }}>Page Intro - {pageTitle}</h3>
        <textarea value={intro} onChange={e => setIntro(e.target.value)} rows={4} style={{ width: '100%', padding: 10 }} placeholder="About Research intro text..." />
        <button onClick={saveIntro} style={{ padding: '10px 20px', background: '#0A2A7A', color: '#fff', border: 'none', borderRadius: 6, marginTop: 10 }}>Save Intro</button>
      </div>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10, border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
        <h3 style={{ margin: 0 }}>{editId ? 'Edit Item' : 'Add New Item'}</h3>
        <input placeholder="Title * - e.g. Smart Irrigation System" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={{ padding: 10 }} />
        <input placeholder="Subtitle - Name / Dept - e.g. Dr. A. Kumar - CSE" value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} style={{ padding: 10 }} />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} style={{ padding: 10 }} />
        <input placeholder="Category - e.g. 2025, CSE, Anna University" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ padding: 10 }} />
        <div>
          <label>Upload PDF / File:</label><br />
          <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" onChange={handleFileUpload} />
          {uploading && <span> Uploading...</span>}
        </div>
        <input placeholder="File URL - auto-filled after upload" value={form.file_url} onChange={e => setForm({ ...form, file_url: e.target.value })} style={{ padding: 10 }} />
        <input placeholder="Link URL - e.g. https://..." value={form.link_url} onChange={e => setForm({ ...form, link_url: e.target.value })} style={{ padding: 10 }} />
        <input type="number" placeholder="Display Order" value={form.display_order} onChange={e => setForm({ ...form, display_order: e.target.value })} style={{ padding: 10 }} />
        <button type="submit" style={{ padding: 12, background: '#0A2A7A', color: '#fff', border: 'none', borderRadius: 6 }}>{editId ? 'Update Item' : 'Add Item'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ title: '', subtitle: '', description: '', link_url: '', file_url: '', category: '', display_order: 999 }); }} style={{ padding: 10 }}>Cancel Edit</button>}
      </form>

      {/* List */}
      <h3 style={{ marginTop: 30 }}>Items - {selectedPage} ({items.length})</h3>
      {items.length === 0 && <p>No items yet for this page.</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{ background: '#0A2A7A', color: '#fff' }}><th style={{ padding: 8, textAlign: 'left' }}>Title</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id} style={{ borderBottom: '1px solid #eee', opacity: it.is_active ? 1 : 0.5 }}>
              <td style={{ padding: 8 }}><b>{it.title}</b><br /><small>{it.subtitle} | {it.category}</small></td>
              <td style={{ padding: 8, textAlign: 'center' }}>{it.is_active ? '✅ Show' : '❌ Hidden'}</td>
              <td style={{ padding: 8, textAlign: 'center' }}>
                <button onClick={() => handleEdit(it)}>Edit</button>{' '}
                <button onClick={() => handleToggle(it.id)}>{it.is_active ? 'Hide' : 'Show'}</button>{' '}
                <button onClick={() => handleDelete(it.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminResearch;