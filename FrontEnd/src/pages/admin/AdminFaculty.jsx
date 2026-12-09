import React, { useState } from 'react';
import { API_URL } from '../../utils/api';

const AdminFaculty = () => {
  const [form, setForm] = useState({ name:'', designation:'', department:'', qualification:'', experience:'', email:'', phone:'', photo:'', specialization:'', au_id:'', aicte_id:'' });
  const [msg, setMsg] = useState('');
  const token = localStorage.getItem('adminToken');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submitSingle = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/faculty`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    const d = await res.json();
    setMsg(d.success ? 'Faculty added!' : 'Failed: ' + d.message);
  };

  const uploadCSV = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const text = await file.text();
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const faculty = lines.slice(1).map(line => {
      const vals = line.split(',').map(v => v.trim());
      const obj = {}; headers.forEach((h,i) => obj[h] = vals[i] || '');
      return obj;
    });
    const res = await fetch(`${API_URL}/api/faculty/bulk`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ faculty })
    });
    const d = await res.json();
    setMsg(d.success ? `Uploaded ${d.inserted} faculty!` : 'Failed: ' + d.message);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Upload Faculty</h2>
      {msg && <p className="mb-4 bg-green-100 p-3 rounded">{msg}</p>}
      <h3 className="font-semibold mb-2">1. Bulk Upload via CSV</h3>
      <p className="text-sm mb-2">CSV header must be exactly: name,designation,department,qualification,experience,email,phone,photo,specialization,au_id,aicte_id</p>
      <input type="file" accept=".csv" onChange={uploadCSV} className="mb-8 border p-2 w-full" />
      <h3 className="font-semibold mb-2">2. Add Single Faculty</h3>
      <form onSubmit={submitSingle} className="grid grid-cols-2 gap-3">
        {['name','designation','department','qualification','experience','email','phone','photo','specialization','au_id','aicte_id'].map(k => (
          <input key={k} name={k} value={form[k]} onChange={change} placeholder={k==='au_id'?'AU ID':k==='aicte_id'?'AICTE ID':k} required={k==='name'||k==='department'} className="border p-2 rounded" />
        ))}
        <button className="col-span-2 bg-blue-600 text-white py-2 rounded">Add Faculty</button>
      </form>
    </div>
  );
};
export default AdminFaculty;