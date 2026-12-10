import { API_URL } from "../../../utils/api";
import React, { useState, useEffect } from 'react'
import InnerPageLayout from '../../../components/InnerPageLayout'
import { aboutSidebar } from '../../../utils/sidebarConfig'

const CodeOfConduct = () => {
  const [conducts, setConducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchConducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/code-of-conduct`)
        const data = await res.json()
        if (data.success) {
          setConducts(data.data)
        }
      } catch (err) {
        console.error('Error fetching code of conducts:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchConducts()
  }, [])

  return (
    <InnerPageLayout sidebarTitle="Profile" sidebarLinks={aboutSidebar.links}>
      {/* Title like first image - centered + red/blue underline */}
      <div className="text-center mb-8">
        <h1 className="text-[28px] font-bold text-[#1a1a1a]">Code of Conduct</h1>
        <div className="flex justify-center mt-2">
          <div className="h-[3px] w-10 bg-[#c81e1e]"></div>
          <div className="h-[3px] w-10 bg-[#001a66]"></div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600/20 border-t-blue-600"></div>
        </div>
      ) : conducts.length === 0 ? (
        <p className="py-12 text-center text-sm font-bold uppercase tracking-widest text-slate-400">
          No code of conduct documents available yet.
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {conducts.map((item) => (
            <a
              key={item.id}
              href={item.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[12px] border border-[#e5e7eb] border-l-[6px] border-l-[#001a66] bg-white px-6 py-5 transition-all duration-300 hover:shadow-lg hover:border-[#cbd5e1] hover:border-l-[#001a66]"
            >
              <span className="text-[16px] font-medium text-[#1a1a1a]">
                {item.title}
              </span>
              <span className="text-xs font-bold text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 uppercase tracking-widest">
                Open PDF
              </span>
            </a>
          ))}
        </div>
      )}
    </InnerPageLayout>
  )
}

export default CodeOfConduct
