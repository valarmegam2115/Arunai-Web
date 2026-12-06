import { API_URL } from "../../../utils/api";
import React, { useState, useEffect } from 'react';

const FacultyList = () => {
    const [faculty, setFaculty] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [selectedDept, setSelectedDept] = useState('All');
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    // Load departments
    useEffect(() => {
        fetch(`${API_URL}/api/faculty/departments`)
            .then(res => res.json())
            .then(data => setDepartments(Array.isArray(data) ? data : []))
            .catch(() => setDepartments([]));
    }, []);

    // Load faculty when department changes
    useEffect(() => {
        setLoading(true);
        const url = selectedDept === 'All'
            ? `${API_URL}/api/faculty`
            : `${API_URL}/api/faculty?department=${selectedDept}`;
        fetch(url)
            .then(res => res.json())
            .then(data => setFaculty(Array.isArray(data) ? data : []))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [selectedDept]);

    const filtered = faculty.filter(f =>
        f.name.toLowerCase().includes(search.toLowerCase())
    );

    const grouped = filtered.reduce((acc, f) => {
        const dept = f.department || 'Others';
        if (!acc[dept]) acc[dept] = [];
        acc[dept].push(f);
        return acc;
    }, {});

    if (loading) return (
        <div className="py-20 text-center">
            <div className="w-8 h-8 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 px-4">
            <div className="max-w-6xl mx-auto pt-32 pb-20">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight inline-block relative">
                        FACULTY LIST
                        <div className="h-1.5 w-full mt-2 flex">
                            <div className="h-full w-1/2 bg-[#001a66]"></div>
                            <div className="h-full w-1/2 bg-red-500"></div>
                        </div>
                    </h2>
                </div>

                {/* Department Filter */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                    <button onClick={() => setSelectedDept('All')}
                        className={`px-5 py-2 rounded-full text-sm font-bold ${selectedDept === 'All' ? 'bg-[#001a66] text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>
                        All Departments
                    </button>
                    {departments.map(dept => (
                        <button key={dept} onClick={() => setSelectedDept(dept)}
                            className={`px-5 py-2 rounded-full text-sm font-bold ${selectedDept === dept ? 'bg-[#001a66] text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>
                            {dept}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="flex justify-center mb-10">
                    <input type="text" placeholder="Search faculty by name..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full max-w-md px-5 py-3 rounded-full border border-slate-200 bg-white outline-none focus:border-blue-600" />
                </div>

                {/* Faculty Grouped Department Wise */}
                {Object.keys(grouped).length === 0 ? (
                    <p className="text-slate-400 text-center py-10 font-bold uppercase tracking-widest text-xs">No faculty available yet.</p>
                ) : Object.keys(grouped).map(dept => (
                    <div key={dept} className="mb-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1.5 h-6 bg-red-600 rounded-full"></div>
                            <h3 className="text-xl font-black text-slate-800">{dept} Department</h3>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {grouped[dept].map(f => (
                                <div key={f.id} className="bg-white rounded- shadow-lg shadow-slate-200/50 overflow-hidden border border-slate-100 text-center p-6">
                                    <img src={f.photo || '/images/default-faculty.png'} alt={f.name}
                                        className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-slate-100"
                                        onError={e => e.target.src = '/images/default-faculty.png'} />
                                    <h4 className="font-black text-slate-900">{f.name}</h4>
                                    <p className="text-blue-600 font-bold text-sm">{f.designation}</p>
                                    <p className="text-slate-500 text-sm mt-1">{f.qualification}</p>
                                    <p className="text-slate-400 text-xs mt-1">{f.email}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FacultyList;