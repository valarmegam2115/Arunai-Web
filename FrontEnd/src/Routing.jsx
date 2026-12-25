  import React from 'react'
  import Navbar from './components/Navbar'
  import PageEnd from './components/PageEnd'
  import { usePathname } from './utils/router'


  // Admission
  import AdmissionEnquiry from "./pages/inner/admission/AdmissionEnquiry";
  // Pages
  import Home from './pages/Home'
  import NISP from './pages/NISP'
  import NIRF from './pages/NIRF'
  import AISHE from './pages/AISHE'
  import IIC from './pages/IIC'
  import UGC from './pages/UGC'
  import IQAC from './pages/IQAC'
  import ContactUs from './pages/ContactUs'

  // Inner pages
  import AboutAEC from './pages/inner/about/AboutAEC'
  import FounderChairman from './pages/inner/about/FounderChairman'
  import Chairperson from './pages/inner/about/Chairperson'
  import ViceChairman from './pages/inner/about/ViceChairman'
  import Principal from './pages/inner/about/Principal'
  import GoverningBody from './pages/inner/about/GoverningBody'
  import KeyFunctionaries from './pages/inner/about/KeyFunctionaries'
  import AcademicCouncil from './pages/inner/about/AcademicCouncil'
  import AcademicCalendar from './pages/inner/about/AcademicCalendar'
  import CodeOfConduct from './pages/inner/about/CodeOfConduct'
  import OrgStructure from './pages/inner/about/OrgStructure'


  
  import DeptPage from './pages/inner/DeptPage'
  import ResearchDynamic from './pages/inner/research/ResearchDynamic'
  // Research Pages
  
  // Admin pages
  import AdminLogin from './pages/AdminLogin'
  import AdminDashboard from './pages/AdminDashboard'
  import DocumentsPage from './pages/DocumentsPage'
  import { IICPage, NIRFPage } from './pages/DocumentPages'


  //COE Pages
  import AboutCOE from './pages/inner/coe/aboutCOE'
  import CoeAccordionLayout from './pages/inner/coe/CoeAccordionLayout'
  import CoeOfficials from './pages/inner/coe/coeOfficials'
  import CoePunishment from './pages/inner/coe/coePunishment'
  import CoeForms from './pages/inner/coe/coeForms'

  // Facilities Pages
  import FacilitiesPage from './pages/inner/facilities/FacilitiesPage'

  //Approval Pages
  import ApprovalLayout from './pages/inner/approvals/ApprovalLayout'

  // Placement Pages
  import Overview from './pages/inner/placement/Overview'
  import Rules from './pages/inner/placement/Rules'
  import PlacementCodeOfConduct from './pages/inner/placement/PlacementCodeOfConduct'
  import StudentsPlaced from './pages/inner/placement/StudentsPlaced'
  import Recruiters from './pages/inner/placement/Recruiters'
  import PlacementContactUs from './pages/inner/placement/ContactUs'

  // Courses Offered Pages
  import { UgCourses, PgCourses } from './pages/CoursesOffered'

  // Gallery Page
  import Gallery from './pages/inner/gallery/Gallery'
  import FacultyList from './pages/inner/faculty/facultyList'



  import AdminFaculty from './pages/admin/AdminFaculty';
  import AdminResearch from './pages/admin/AdminResearch';

  // Department slugs from sidebarConfig
  const deptSlugs = [
    'civil', 'cse', 'cse-cs', 'cse-aiml', 'csbs', 'ece', 'eee',
    'mech', 'agri', 'aids', 'biotech', 'chemical', 'it', 'mba',
  ]

  // ── Route table ────────────────────────────────────────────────────────────────
  // Add new pages here. The router picks the first matching path.
  const routes = [
    { path: '/',                    component: <Home showHero /> },
    { path: '/nisp',                component: <NISP /> },

    // About section
    { path: '/about',                       component: <AboutAEC /> },
    { path: '/about/founder',               component: <FounderChairman /> },
    { path: '/about/chairperson',           component: <Chairperson /> },
    { path: '/about/vice-chairman',         component: <ViceChairman /> },
    { path: '/about/principal',             component: <Principal /> },
    { path: '/about/governing-body',        component: <GoverningBody /> },
    { path: '/about/key-functionaries',     component: <KeyFunctionaries /> },
    { path: '/about/academic-council',      component: <AcademicCouncil /> },
    { path: '/about/academic-calendar',     component: <AcademicCalendar /> },
    { path: '/about/code-of-conduct',       component: <CodeOfConduct /> },
    { path: '/about/org-structure',         component: <OrgStructure /> },

    // Courses Offered section
    { path: '/academics/courses/ug',          component: <UgCourses /> },
    { path: '/academics/courses/pg',          component: <PgCourses /> },

    // Research section
      
    { path: '/research',                      component: <ResearchDynamic /> },
    { path: '/research/advisory',             component: <ResearchDynamic /> },
    { path: '/research/centres',              component: <ResearchDynamic /> },
    { path: '/research/supervisors',          component: <ResearchDynamic /> },
    { path: '/research/funded-projects',      component: <ResearchDynamic /> },
    { path: '/research/publication',          component: <ResearchDynamic /> },
    { path: '/research/patent',               component: <ResearchDynamic /> },
    { path: '/research/mou',                  component: <ResearchDynamic /> },
    { path: '/research/book-chapter',                  component: <ResearchDynamic /> },
    
    // Facilities section
    { path: '/facilities',                    component: <FacilitiesPage facility="library" /> },
    { path: '/facilities/hostel',             component: <FacilitiesPage facility="hostel" /> },
    { path: '/facilities/computing',          component: <FacilitiesPage facility="computing" /> },
    { path: '/facilities/ict',               component: <FacilitiesPage facility="ict" /> },
    { path: '/facilities/healthcare',         component: <FacilitiesPage facility="healthcare" /> },
    { path: '/facilities/transport',          component: <FacilitiesPage facility="transport" /> },
    { path: '/facilities/sports',             component: <FacilitiesPage facility="sports" /> },
    { path: '/facilities/auditorium',         component: <FacilitiesPage facility="auditorium" /> },


    // Admission Section
        // Admission section
    { path: '/admission/ug',                  component: <AdmissionEnquiry type="ug" /> },
    { path: '/admission/pg',                  component: <AdmissionEnquiry type="pg" /> },
    { path: '/admission/lateral-entry',       component: <AdmissionEnquiry type="lateral" /> },
    { path: '/admission/transfer',            component: <AdmissionEnquiry type="transfer" /> },
    { path: '/admission/brochure',            component: <AdmissionEnquiry type="brochure" /> },
    { path: '/admission/prospectus',          component: <AdmissionEnquiry type="prospectus" /> },


    // COE Section
    { path: '/coe/aboutCOE',                       component: <AboutCOE /> },
    { path: '/coe/coeOfficials',                   component: <CoeOfficials /> },
    { path: '/coe/coeCircular',                    component: <CoeAccordionLayout title="Circulars and Notifications" category="Circulars & Notifications" /> },
    { path: '/coe/coePunishment',                  component: <CoePunishment /> },
    { path: '/coe/coeTimetable',                   component: <CoeAccordionLayout title="Exam Time Table" category="Exam Time Table" /> },
    { path: '/coe/coeForms',                       component: <CoeForms /> },

    // Approval Section
    { path: '/approvals/MandatoryDisclosure',      component: <ApprovalLayout title="Mandatory Disclosure" category="Mandatory Disclosure" /> },
    { path: '/approvals/AICTE',                    component: <ApprovalLayout title="AICTE Approvals" category="AICTE Approvals" /> },
    { path: '/approvals/AUC',                      component: <ApprovalLayout title="Anna University Affiliations" category="Anna University Affiliations" /> },
    { path: '/approvals/NBA',                      component: <ApprovalLayout title="NBA Approval Order" category="NBA Approval Order" /> },
    { path: '/approvals/NAAC',                     component: <ApprovalLayout title="NAAC Approval Order" category="NAAC Approval Order" /> },
    { path: '/approvals/Autonomous',               component: <ApprovalLayout title="Autonomous Approval Order" category="Autonomous Approval Order" /> },
    { path: '/approvals/ISO',                      component: <ApprovalLayout title="ISO Approval Order" category="ISO Approval Order" /> },

    // Placement Section
      { path: '/placement/Overview',      component: <Overview /> },
      { path: '/placement/Rules',      component: <Rules /> },
      { path: '/placement/PlacementCodeOfConduct',      component: <PlacementCodeOfConduct /> },
      { path: '/placement/StudentsPlaced',      component: <StudentsPlaced /> },
      { path: '/placement/Recruiters',      component: <Recruiters /> },
      { path: '/placement/ContactUs',      component: <PlacementContactUs /> },



      
    // Academics – departments (dynamically generated)
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}`,
      component: <DeptPage slug={slug} subpage="courses" />,
    })),
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}/curriculum`,
      component: <DeptPage slug={slug} subpage="curriculum" />,
    })),
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}/peo-pso-po`,
      component: <DeptPage slug={slug} subpage="peo-pso-po" />,
    })),
    // ...deptSlugs.map(slug => ({
    //   path: `/academics/dept/${slug}/faculty`,
    //   component: <DeptPage slug={slug} subpage="faculty" />,
    // })),
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}/facilities`,
      component: <DeptPage slug={slug} subpage="infrastructure" />,
    })),
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}/events`,
      component: <DeptPage slug={slug} subpage="activities" />,
    })),
    // ...deptSlugs.map(slug => ({
    //   path: `/academics/dept/${slug}/placement`,
    //   component: <DeptPage slug={slug} subpage="placement" />,
    // })),
    ...deptSlugs.map(slug => ({
      path: `/academics/dept/${slug}/gallery`,
      component: <DeptPage slug={slug} subpage="achievements" />,
    })),
    // ...deptSlugs.map(slug => ({
    //   path: `/academics/dept/${slug}/alumni-feedback`,
    //   component: <DeptPage slug={slug} subpage="alumni" />,
    // })),

    // Admin routes
      // Faculty - Global List
  { path: '/faculty/facultyList', component: <FacultyList /> },
    { path: '/admin-login',         component: <AdminLogin /> },
    { path: '/admin/dashboard',     component: <AdminDashboard /> },
    { path: '/documents',           component: <DocumentsPage /> },
    { path: '/admin/faculty',       component: <AdminFaculty /> },
    { path: '/admin/research',      component: <AdminResearch /> },
    
    { path: '/iic',                 component: <IIC /> },
    { path: '/nirf',                component: <NIRF /> },
        { path: '/aishe',               component: <AISHE /> },
    { path: '/ugc',                 component: <UGC />   },
    { path: '/iqac',                component: <IQAC />  },
    { path: '/contactus', component: <ContactUs /> },
    { path: '/gallery',             component: <Gallery /> },
  ]

  // ── Helper ─────────────────────────────────────────────────────────────────────
  const matchRoute = (pathname) => {
    const exact = routes.find(r => r.path === pathname)
    if (exact) return exact
    // prefix match (for nested routes not yet in table → show null so we can add 404 later)
    return null
  }

  const Routing = () => {
    const pathname = usePathname()
    const isHome = pathname === '/'
    const matched = matchRoute(pathname)

    React.useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'x') {
          e.preventDefault();
          window.history.pushState({}, '', '/admin-login');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const isAdminPage = pathname.startsWith('/admin')

    return (
      <div className="min-h-screen bg-white text-slate-900">
        {!isAdminPage && <Navbar />}

        {/* ── Page content ── */}
        {matched ? (
          !isHome && !isAdminPage && pathname !== '/contactus' ? <div className="pt-28 lg:pt-[140px]">{matched.component}</div> : matched.component
        ) : (
          // Fallback – plain slate background for unbuilt pages
          <div className="flex min-h-screen items-center justify-center bg-slate-50 pt-28">
            <div className="text-center">
              <p className="text-6xl font-black text-[#001a66]">404</p>
              <p className="mt-3 text-xl font-semibold text-gray-500">Page not built yet</p>
              <a
                href="/"
                onClick={e => { e.preventDefault(); window.history.pushState({}, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')) }}
                className="mt-6 inline-block rounded-lg bg-[#001a66] px-8 py-3 text-sm font-bold text-white hover:bg-[#0b2a8a]"
              >
                ← Back to Home
              </a>
            </div>
          </div>
        )}

        {/* ── Floating social buttons ── */}
        {!isAdminPage && (
          <aside className="fixed right-0 top-[50%] z-40 hidden -translate-y-1/2 flex-col gap-2 pr-2 sm:flex">
          <a href="#" aria-label="Facebook"
            className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#043ea4] text-white transition-transform hover:scale-110">
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.89C10.059 0 9 1.583 9 4.389V8z"/></svg>
          </a>
          <a href="#" aria-label="Instagram"
            className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#043ea4] text-white transition-transform hover:scale-110">
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" aria-label="YouTube"
            className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#043ea4] text-white transition-transform hover:scale-110">
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
          </a>
        </aside>
        )}

        {/* ── Admissions badge ── */}
        {false && (isHome || pathname === '/gallery') && !isAdminPage && (
          <span className="fixed bottom-0 left-0 right-0 z-40 bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)] text-center sm:bottom-4 sm:left-4 sm:right-auto sm:w-auto sm:rounded-3xl sm:px-6 sm:py-3 sm:text-md">
            Admissions Open 2026 - 2027
          </span>
        )}

        {!isAdminPage && <PageEnd />}
      </div>
    )
  }

  export default Routing