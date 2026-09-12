import { API_URL } from "../utils/api";
import React, { useState, useEffect } from "react";
import { PageHeader } from "../components/blocks";

const fallbackMembers = [
  { sno: 1, name: 'Dr. C. Elanchezhian', designation: 'Principal', role: 'Chairperson' },
  { sno: 2, name: 'Dr. R. Sathiyaseelan', designation: 'Registrar', role: 'Management Representative' },
  { sno: 3, name: 'Mr. R. Praveen Kumar', designation: 'Asso. Prof./BT', role: 'Coordinator' },
  { sno: 4, name: 'Dr. S. Sivakumar', designation: 'Head/EEE', role: 'Member' },
  { sno: 5, name: 'Dr. S. Elango', designation: 'Head/ECE', role: 'Member' },
  { sno: 6, name: 'Dr. S. Sivarasnakumar', designation: 'Head/Chemical', role: 'Member' },
  { sno: 7, name: 'Mrs. Radhika', designation: 'Asst Prof/Phy', role: 'Member' },
  { sno: 8, name: 'Dr. S. Ramamoorthy', designation: 'Prof./HAS', role: 'Member' },
  { sno: 9, name: 'Mr. Seenuvasan', designation: 'Cashier/Admin Office', role: 'Member' },
  { sno: 10, name: 'Dr. K. Kamalakannan', designation: 'PED', role: 'Member' },
  { sno: 11, name: 'Mr. Ponnusamy', designation: 'Advocate/Tiruvannamalai', role: 'Member' },
  { sno: 12, name: 'Mr. S. Naveen Kumar', designation: 'Student/II Yr-M.Tech/BT', role: 'Member' }
];

const IQAC = () => {
  const [members, setMembers] = useState([]);
  const [title, setTitle] = useState("IQAC Members (2025-27)");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [membersRes, settingsRes] = await Promise.all([
          fetch(`${API_URL}/api/iqac/members`),
          fetch(`${API_URL}/api/iqac/settings`)
        ]);
        const [membersData, settingsData] = await Promise.all([
          membersRes.json(),
          settingsRes.json()
        ]);
        if (membersData.success && membersData.data.length > 0) {
          setMembers(membersData.data);
        } else {
          setMembers(fallbackMembers);
        }
        if (settingsData.success && settingsData.data.title) {
          setTitle(settingsData.data.title);
        }
      } catch (err) {
        console.error("Error fetching IQAC data:", err);
        setMembers(fallbackMembers);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] sm:p-12">
        {/* Page Header */}
        <PageHeader title={title} />

        {/* Table Section */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
          {loading ? (
            <div className="py-16 text-center">
              <div className="w-10 h-10 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
            </div>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#ffb6b6] text-slate-800 border-b border-slate-200">
                  <th className="px-6 py-4 font-black text-center text-xs uppercase tracking-wider w-24">Sl.No.</th>
                  <th className="px-6 py-4 font-black text-xs uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 font-black text-xs uppercase tracking-wider">Designation</th>
                  <th className="px-6 py-4 font-black text-center text-xs uppercase tracking-wider">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((member, index) => (
                  <tr
                    key={member.id || index}
                    className={`transition-colors hover:bg-slate-50/50 ${
                      index % 2 === 1 ? "bg-[#f3f7ff]" : "bg-white"
                    }`}
                  >
                    <td className="px-6 py-4 text-center font-bold text-slate-700">{member.sno}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">{member.name}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{member.designation}</td>
                    <td className="px-6 py-4 text-center font-medium text-slate-600">{member.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default IQAC;
