import React, { useState, useEffect } from 'react';
import { API_URL } from '../../utils/api';

const AdminFaculty = () => {
  const [form, setForm] = useState({ name:'', designation:'', department:'', qualification:'', experience:'', email:'', phone:'', photo:'', specialization:'', au_id:'', aicte_id:'' });
  const [msg, setMsg] = useState('');
  const [preview, setPreview] = useState('');
  const [list, setList] = useState([]);
  const [search, setSearch] = useState('');
  const token = localStorage.getItem('adminToken');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const load = async () => {
    const res = await fetch(`${API_URL}/api/faculty/admin/all`, { headers: { 'Authorization': `Bearer ${token}` } });
    const d = await res.json();
    setList(Array.isArray(d) ? d : []);
  };
  useEffect(()=>{ load(); }, []);

  const uploadPhoto = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setPreview(URL.createObjectURL(file));
    const fd = new FormData(); fd.append('photo', file);
    const res = await fetch(`${API_URL}/api/faculty/upload-photo`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: fd });
    const d = await res.json();
    if (d.success) { setForm(prev => ({ ...prev, photo: d.url })); setMsg('Photo uploaded!'); }
    else setMsg('Photo upload failed');
  };

  const submitSingle = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/faculty`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(form) });
    const d = await res.json();
    if (d.success) { setMsg('Faculty added!'); setForm({ name:'', designation:'', department:'', qualification:'', experience:'', email:'', phone:'', photo:'', specialization:'', au_id:'', aicte_id:'' }); setPreview(''); load(); }
    else setMsg('Failed: ' + d.message);
  };

  const toggleHide = async (id) => {
    await fetch(`${API_URL}/api/faculty/${id}/toggle`, { method: 'PUT', headers: { 'Authorization': `Bearer ${token}` } });
    load();
  };

  const deleteFaculty = async (id, name) => {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
    await fetch(`${API_URL}/api/faculty/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
    setMsg('Deleted'); load();
  };

  const uploadCSV = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const text = await file.text();
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const faculty = lines.slice(1).map(line => { const vals = line.split(',').map(v => v.trim()); const obj = {}; headers.forEach((h,i) => obj[h] = vals[i] || ''); return obj; });
    const res = await fetch(`${API_URL}/api/faculty/bulk`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ faculty }) });
    const d = await res.json();
    setMsg(d.success ? `Uploaded ${d.inserted} faculty!` : 'Failed: ' + d.message); load();
  };

  const filtered = list.filter(f => (f.name+' '+f.department).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Manage Faculty</h2>
        <a href="/admin/dashboard" className="text-sm bg-gray-200 px-4 py-2 rounded">← Back to Dashboard</a>
      </div>
      {msg && <p className="mb-4 bg-green-100 p-3 rounded">{msg}</p>}

      <h3 className="font-semibold mb-2">1. Bulk Upload via CSV</h3>
      <input type="file" accept=".csv" onChange={uploadCSV} className="mb-8 border p-2 w-full" />

      <h3 className="font-semibold mb-2">2. Add New Faculty</h3>
      <form onSubmit={submitSingle} className="grid grid-cols-2 gap-3 mb-10">
        {['name','designation','department','qualification','experience','email','phone','specialization','au_id','aicte_id'].map(k => (
          <input key={k} name={k} value={form[k]} onChange={change} placeholder={k==='au_id'?'AU ID':k==='aicte_id'?'AICTE ID':k} required={k==='name'||k==='department'} className="border p-2 rounded" />
        ))}
        <div className="col-span-2 border p-3 rounded">
          <label className="font-semibold block mb-2">Photo</label>
          <input type="file" accept="image/*" onChange={uploadPhoto} className="w-full" />
          {preview && <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded mt-3" />}
        </div>
        <button className="col-span-2 bg-blue-600 text-white py-2 rounded">+ Add New Faculty</button>
      </form>

      <h3 className="font-semibold mb-2">3. All Faculty ({list.length})</h3>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or department..." className="border p-2 rounded w-full mb-4" />
      <div className="space-y-3">
        {filtered.map(f => (
          <div key={f.id} className={`flex items-center gap-4 border p-3 rounded ${!f.is_active ? 'bg-gray-100 opacity-60' : ''}`}>
            <img src={f.photo ? (f.photo.startsWith('http') ? f.photo : `${API_URL}${f.photo}`) : 'https://via.placeholder.com/60'} alt="" className="w-14 h-14 object-cover rounded-full" />
            <div className="flex-1">
              <p className="font-bold">{f.name} {!f.is_active && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">HIDDEN</span>}</p>
              <p className="text-sm text-gray-600">{f.designation} • {f.department} • AU: {f.au_id || '-'} • AICTE: {f.aicte_id || '-'}</p>
            </div>
            <button onClick={()=>toggleHide(f.id)} className={`px-3 py-1 rounded text-white text-sm ${f.is_active ? 'bg-orange-500' : 'bg-green-600'}`}>{f.is_active ? 'Hide' : 'Show'}</button>
            <button onClick={()=>deleteFaculty(f.id, f.name)} className="px-3 py-1 rounded bg-red-600 text-white text-sm">Delete</button>
          </div>
        ))}
        {filtered.length===0 && <p className="text-gray-500">No faculty found.</p>}
      </div>
    </div>
  );
};
export default AdminFaculty;