import React, { useState, useEffect, useMemo } from 'react';
import { API_URL } from '../../../utils/api';

const deptInfo = {
  'Computer Science & Engineering': { title: 'Department of Computer Science & Engineering', courses: ['B.E., Computer Science & Engineering'] },
  'Computer Science and Engineering': { title: 'Department of Computer Science & Engineering', courses: ['B.E., Computer Science & Engineering'] },
  'M.E. Computer Science & Engineering': { title: 'Department of Computer Science & Engineering', courses: ['M.E., Computer Science & Engineering'] },
  'Electronics and Communication Engineering': { title: 'Department of Electronics and Communication Engineering', courses: ['B.E., Electronics and Communication Engineering'] },
  'ECE': { title: 'Department of Electronics and Communication Engineering', courses: ['B.E., Electronics and Communication Engineering'] },
  'Communication Systems': { title: 'Department of Electronics and Communication Engineering', courses: ['M.E., Communication Systems'] },
  'Electrical and Electronics Engineering': { title: 'Department of Electrical and Electronics Engineering', courses: ['B.E., Electrical and Electronics Engineering'] },
  'EEE': { title: 'Department of Electrical and Electronics Engineering', courses: ['B.E., Electrical and Electronics Engineering'] },
  'Power Electronics & Drives': { title: 'Department of Electrical and Electronics Engineering', courses: ['M.E., Power Electronics & Drives'] },
  'Mechanical Engineering': { title: 'Department of Mechanical Engineering', courses: ['B.E., Mechanical Engineering'] },
  'Thermal Engineering': { title: 'Department of Mechanical Engineering', courses: ['M.E., Thermal Engineering'] },
  'Civil Engineering': { title: 'Department of Civil Engineering', courses: ['B.E., Civil Engineering'] },
  'Structural Engineering': { title: 'Department of Civil Engineering', courses: ['M.E., Structural Engineering'] },
  'Biotechnology': { title: 'Department of Biotechnology', courses: ['B.Tech., Biotechnology'] },
  'M.Tech. Biotechnology': { title: 'Department of Biotechnology', courses: ['M.Tech., Biotechnology'] },
  'Artificial Intelligence and Data Science': { title: 'Department of Artificial Intelligence and Data Science', courses: ['B.Tech., Artificial Intelligence and Data Science'] },
  'Master of Business Administration': { title: 'Department of Master of Business Administration', courses: ['MBA - Master of Business Administration'] },
  'MBA': { title: 'Department of Master of Business Administration', courses: ['MBA - Master of Business Administration'] },
  'Science and Humanities': { title: 'Department of Science and Humanities', courses: ['B.E. / B.Tech. - First Year'] },
};


const deptOrder = [
  'Mechanical Engineering',
  'Thermal Engineering',
  'Civil Engineering',
  'Computer Science & Engineering',  
  'M.E Computer Science & Engineering',
  'Artificial Intelligence & Machine Learning',
  'Cyber Security',
  'Electrical and Electronics Engineering',
  'Power Electronics & Drives',
  'Electronics and Communication Engineering',
  'Agricultural Engineering',
  'Artificial Intelligence and Data Science',
  'Biotechnology',
  'M.Tech. Biotechnology',
  'Chemical Engineering',
  'Information Technology',
  'Master of Business Administration',
 
  'Science and Humanities',
];




const FacultyList = () => {
  const [faculty, setFaculty] = useState([]); 
  const [selectedDept, setSelectedDept] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
    
  }, []);

  const fetchFaculty = async () => {
    try {
      const res = await fetch(`${API_URL}/api/faculty`);
      const data = await res.json();
      if (data.success) setFaculty(data.data);
    } catch (err) {
      console.error('Failed to fetch faculty:', err);
    } finally {
      setLoading(false);
    }
  };



  const grouped = useMemo(() => {
    const q = search.toLowerCase();
    const filtered = faculty.filter((f) => {
      const matchDept = selectedDept === 'All' || f.department === selectedDept;
      const matchSearch =
        !q ||
        f.name?.toLowerCase().includes(q) ||
        f.designation?.toLowerCase().includes(q) ||
        f.department?.toLowerCase().includes(q) ||
        f.au_id?.toLowerCase().includes(q) ||
        f.aicte_id?.toLowerCase().includes(q);
      return matchDept && matchSearch;
    });
    const groups = {};
    filtered.forEach((f) => {
      const dept = f.department || 'General';
      if (!groups[dept]) groups[dept] = [];
      groups[dept].push(f);
    });
    Object.keys(groups).forEach((d) => groups[d].sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999) || (a.name || '').localeCompare(b.name || '')));
    return groups;
  }, [faculty, selectedDept, search]);

    const deptNames = Object.keys(grouped).sort((a, b) => {
    const indexA = deptOrder.indexOf(a);
    const indexB = deptOrder.indexOf(b);

    // Departments not in deptOrder will come last, in A-Z order
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });
  const totalCount = faculty.length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f0f4ff]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-500 font-bold">Loading Faculty Details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eef2ff] via-[#f8fafc] to-white py-4 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Decorated Page Header - compact height */}
        <div className="bg-[#001a66] rounded-[16px] shadow-lg shadow-blue-900/20 overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
          <div className="px-6 sm:px-8 py-4 text-center">
            <h1 className="text-lg sm:text-xl font-black text-white">5104 &ndash; ARUNAI ENGINEERING COLLEGE</h1>
            <h2 className="text-sm sm:text-base font-bold text-blue-200 mt-0.5">Faculty Details</h2>
            <p className="text-blue-200/70 text-xs mt-1">{totalCount} Faculty Members &bull; {deptNames.length} Departments</p>
          </div>
          <div className="h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
        </div>

      

       
        {deptNames.length === 0 ? (
          <div className="mt-10 bg-white rounded-3xl p-16 text-center shadow-sm border">
            <div className="text-5xl mb-4">👨‍🏫</div>
            <p className="font-bold text-slate-500">No faculty found</p>
          </div>
        ) : (
          deptNames.map((dept, deptIdx) => (
            <div key={dept} className="mt-10 break-inside-avoid">
              {/* Department Banner */}
              <div className="bg-gradient-to-r from-[#001a66] to-[#0b2a8a] rounded-t-[20px] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-lg shadow-blue-900/20">
                <div>
                  <h3 className="text-white text-lg sm:text-xl font-black">{deptInfo[dept]?.title || `Department of ${dept}`}</h3>
<h4 className="text-yellow-300 font-bold text-sm mt-0.5">{deptInfo[dept]?.courses?.join('  |  ') || dept}</h4>
                </div>
                <span className="bg-white/15 text-white text-xs font-black px-4 py-2 rounded-full border border-white/20 whitespace-nowrap">
                  {grouped[dept].length} Faculty
                </span>
              </div>

              {/* Decorated Table */}
              <div className="overflow-x-auto rounded-b-[20px] shadow-lg shadow-slate-200/50 border border-t-0 border-slate-200 bg-white">
                <table className="w-full border-collapse text-black">
                  <thead>
                    <tr className="bg-[#facc15] text-[#001a66]">
                      <th className="px-2 py-3.5 text-center font-black text-sm w-14">S.<br />No.</th>
                      <th className="px-3 py-3.5 text-center font-black text-sm">AU-FIN</th>
                      <th className="px-3 py-3.5 text-center font-black text-sm">AICTE ID</th>
                      <th className="px-4 py-3.5 text-left font-black text-sm">Name &amp; Designation</th>
                      <th className="px-3 py-3.5 text-center font-black text-sm w-32">Photo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grouped[dept].map((f, idx) => (
                      <tr key={f.id} className={`align-top transition hover:bg-blue-50/70 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'} border-t border-slate-100`}>
                        <td className="px-2 py-4 text-center">
                          <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#001a66] text-white text-sm font-black">{idx + 1}</span>
                        </td>
                        <td className="px-3 py-4 text-center">
                          <span className="inline-block bg-blue-50 text-blue-800 px-3 py-1.5 rounded-lg font-bold text-sm whitespace-nowrap border border-blue-100">{f.au_id || '-'}</span>
                        </td>
                        <td className="px-3 py-4 text-center">
                          <span className="inline-block bg-amber-50 text-amber-800 px-3 py-1.5 rounded-lg font-bold text-sm whitespace-nowrap border border-amber-100">{f.aicte_id || '-'}</span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-black text-slate-900 text-[15px]">{f.name}</p>
                          <p className="mt-1 inline-block bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{f.designation}</p>
                          {f.qualification && <p className="text-sm text-slate-500 mt-1.5">{f.qualification}</p>}
                          {f.specialization && <p className="text-xs text-slate-400 mt-0.5">Specialization: {f.specialization}</p>}
                        </td>
                        <td className="px-3 py-3 text-center">
                          {f.photo ? (
                            <img src={f.photo} alt={f.name} className="w-24 h-28 object-cover object-top mx-auto rounded-xl border-[3px] border-[#facc15] shadow-md" />
                          ) : (
                            <div className="w-24 h-28 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center text-3xl mx-auto rounded-xl border-[3px] border-slate-200">👨‍🏫</div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Small gap divider */}
              {deptIdx < deptNames.length - 1 && <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mt-2"></div>}
            </div>
          ))
        )}
      </div>

      <style>{`
        @media print {
          body { background: white !important; }
          .print\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default FacultyList;
