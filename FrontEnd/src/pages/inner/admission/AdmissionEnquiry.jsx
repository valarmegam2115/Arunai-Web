import { useState } from "react";
import { usePathname } from "../../../utils/router";

const API_URL = "https://arunai.org/campus/api_online_enquiry.php";

const menu = [
  { label: "UG Admission", path: "/admission/ug" },
  { label: "PG Admission", path: "/admission/pg" },
  { label: "UG Lateral Entry", path: "/admission/lateral-entry" },
  { label: "UG Transfer", path: "/admission/transfer" },
  { label: "Brochure", path: "/admission/brochure" },
  { label: "Prospectus", path: "/admission/prospectus" },
];

const courseData = {
  ug: {
    title: "UG Admission",
    courses: [
      "B.E. Civil Engineering",
      "B.E. Computer Science & Engineering",
      "B.E. CSE - Artificial Intelligence & Machine Learning",
      "B.E. CSE - Cyber Security",
      "B.E. Electronics & Communication Engineering",
      "B.E. Electrical & Electronics Engineering",
      "B.E. Mechanical Engineering",      
      
      "B.Tech. Artificial Intelligence & Data Science",
      "B.Tech. Biotechnology",
      "B.Tech. Chemical Engineering",
      "B.Tech. Computer Science & Business Systems",
      "B.Tech. Information Technology",
    ],
  },
  pg: {
    title: "PG Admission",
    courses: [
      "M.Tech. Biotechnology",
      "M.E. Computer Science & Engineering",
      "M.E. Power Electronics & Drives",
      "M.E. Thermal Engineering",      
      "MBA - Master of Business Administration",
    ],
  },
  lateral: {
    title: "UG Lateral Entry",
    courses: [
      "B.E. Civil Engineering",
      "B.E. Computer Science & Engineering",
      "B.E. CSE - Artificial Intelligence & Machine Learning",
      "B.E. CSE - Cyber Security",
      "B.E. Electronics & Communication Engineering",
      "B.E. Electrical & Electronics Engineering",
      "B.E. Mechanical Engineering",      
      
      "B.Tech. Artificial Intelligence & Data Science",
      "B.Tech. Biotechnology",
      "B.Tech. Chemical Engineering",
      "B.Tech. Computer Science & Business Systems",
      "B.Tech. Information Technology",
    ],
  },
  transfer: {
    title: "UG Transfer",
    courses: [
      "B.E. Civil Engineering",
      "B.E. Computer Science & Engineering",
      "B.E. CSE - Artificial Intelligence & Machine Learning",
      "B.E. CSE - Cyber Security",
      "B.E. Electronics & Communication Engineering",
      "B.E. Electrical & Electronics Engineering",
      "B.E. Mechanical Engineering",      
      
      "B.Tech. Artificial Intelligence & Data Science",
      "B.Tech. Biotechnology",
      "B.Tech. Chemical Engineering",
      "B.Tech. Computer Science & Business Systems",
      "B.Tech. Information Technology",
    ],
  },
  brochure: { title: "Brochure", courses: [] },
  prospectus: { title: "Prospectus", courses: [] },
};

export default function AdmissionEnquiry({ type = "ug" }) {
  const pathname = usePathname();
  const data = courseData[type] || courseData.ug;
  const isPdfPage = type === "brochure" || type === "prospectus";

  const [form, setForm] = useState({
    fullname: "",
    e_mail_id: "",
    mobile_number: "",
    state: "Tamil Nadu",
    city: "",
    specialization: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          specialization: `[${type.toUpperCase()}] ${form.specialization}`,
        }),
      });
      const result = await res.json();
      setSuccess(result.status);
      setMsg(result.message);
      if (result.status) {
        setForm({ fullname: "", e_mail_id: "", mobile_number: "", state: "Tamil Nadu", city: "", specialization: "" });
      }
    } catch {
      setSuccess(false);
      setMsg("Server error. Please contact 9600653288");
    }
    setLoading(false);
  };

  const inputClass = "w-full border border-gray-300 rounded-md px-4 py-3 text- outline-none focus:border-[#001a5c] mt-1";

  return (
    <div className="bg-[#f4f6fb] min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-6 items-start">

        {/* LEFT SIDEBAR - Same like Facilities */}
        <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 bg-[#001a5c]">
          <div className="bg-gradient-to-r from-[#f5a623] to-[#ffbe2e] text-[#001a5c] text-center font-extrabold tracking- py-4 text-">
            ADMISSION
          </div>
          <div className="py-2">
                   {menu.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState({}, "", item.path);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                  window.scrollTo(0, 0);
                }}
                className={`flex items-center gap-3 px-5 py-3.5 text- border-b border-white/10 border-l-4 ${
                  pathname === item.path
                    ? "bg-[#0a2a7a] text-white font-bold border-l-[#f5a623]"
                    : "text-white/85 font-semibold border-l-transparent hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="text-[#f5a623]">▸</span> {item.label}
              </a>
            ))}
          </div>
          <div className="p-5 text-white">
            <p className="text-xs text-white/70">Admission Help</p>
            <p className="font-bold text-lg mt-1">96006 53288</p>
            <p className="text-xs mt-2 text-white/70">Counselling Code: 1504</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
          <h1 className="text-center text-3xl font-extrabold text-[#111]">{data.title}</h1>
          <div className="flex justify-center mt-3">
            <span className="h- w-10 bg-[#001a5c]"></span>
            <span className="h- w-6 bg-red-600"></span>
          </div>

          {isPdfPage ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text- leading-7">
                Click below to download the {data.title} of Arunai Engineering College.
              </p>
              <a
                href={type === "brochure" ? "/brochure.pdf" : "/prospectus.pdf"}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-6 bg-[#f97316] text-white font-bold px-8 py-3 rounded-md"
              >
                Download {data.title} PDF
              </a>
              <p className="text-xs text-gray-400 mt-4">
                Put {type}.pdf file in FrontEnd/public folder
              </p>
            </div>
          ) : (
            <>
              <p className="text-center text-gray-500 text-sm mt-4">
                Online Enquiry Form - Fill all fields, our admission team will contact you.
              </p>

              {msg && (
                <div className={`mt-6 p-4 rounded-md text-sm font-medium ${success ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {msg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-8 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                <div className="md:col-span-2">
                  <label className="text-sm font-semibold">Full Name *</label>
                  <input name="fullname" value={form.fullname} onChange={handleChange} required placeholder="Enter student name" className={inputClass} />
                </div>
                <div>
                  <label className="text-sm font-semibold">Email ID *</label>
                  <input type="email" name="e_mail_id" value={form.e_mail_id} onChange={handleChange} required placeholder="example@gmail.com" className={inputClass} />
                </div>
                <div>
                  <label className="text-sm font-semibold">Mobile Number *</label>
                  <input name="mobile_number" value={form.mobile_number} onChange={handleChange} required maxLength="10" pattern="[0-9]{10}" placeholder="10 digit mobile" className={inputClass} />
                </div>
                <div>
                  <label className="text-sm font-semibold">State *</label>
                  <select name="state" value={form.state} onChange={handleChange} required className={inputClass}>
                    <option>Tamil Nadu</option>
                    <option>Andhra Pradesh</option>
                    <option>Kerala</option>
                    <option>Karnataka</option>
                    <option>Puducherry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold">City / District *</label>
                  <input name="city" value={form.city} onChange={handleChange} required placeholder="e.g. Tiruvannamalai" className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-semibold">Select Course *</label>
                  <select name="specialization" value={form.specialization} onChange={handleChange} required className={inputClass}>
                    <option value="">-- Select Course --</option>
                    {data.courses.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <button disabled={loading} className="md:col-span-2 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold py-3.5 rounded-md mt-2 disabled:opacity-60">
                  {loading ? "Submitting..." : "SUBMIT ENQUIRY"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}