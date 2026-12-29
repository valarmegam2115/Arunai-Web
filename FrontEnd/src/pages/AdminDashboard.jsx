import { API_URL } from "../utils/api";
import React, { useState, useEffect } from 'react';
import { navigateTo } from '../utils/router';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('news');
    const [newsData, setNewsData] = useState([]);
    const [carouselEventsData, setCarouselEventsData] = useState([]);
    const [extraCurricularData, setExtraCurricularData] = useState([]);
    const [documentsData, setDocumentsData] = useState([]);
    const [academicCalendarData, setAcademicCalendarData] = useState([]);
    const [councilMembersData, setCouncilMembersData] = useState([]);
    const [iqacMembersData, setIqacMembersData] = useState([]);
    const [iqacTitle, setIqacTitle] = useState('IQAC Members (2025-27)');
    const [councilMeetingsData, setCouncilMeetingsData] = useState([]);
    const [codeOfConductData, setCodeOfConductData] = useState([]);
    const [recruitersData, setRecruitersData] = useState([]);
    const [facultyData, setFacultyData] = useState([]);
    const [showFacultyModal, setShowFacultyModal] = useState(false);
    const [facultyFormData, setFacultyFormData] = useState({ id: null, name: '', designation: '', department: '', qualification: '', experience: '', email: '', phone: '', photo: '', specialization: '', au_id: '', aicte_id: '', display_order: 999, is_active: true });
    const [facultyPhotoFile, setFacultyPhotoFile] = useState(null);

    const [researchPages, setResearchPages] = useState([]);
    const [researchData, setResearchData] = useState([]);
    const [selectedResearchSlug, setSelectedResearchSlug] = useState('about-research');
    const [researchIntro, setResearchIntro] = useState('');
    const [researchPageId, setResearchPageId] = useState(null);
    const [showResearchModal, setShowResearchModal] = useState(false);
    const [researchFormData, setResearchFormData] = useState({ id: null, title: '', subtitle: '', description: '', link_url: '', file_url: '', category: '', display_order: 999 });
    const [researchFile, setResearchFile] = useState(null);

    const [departmentsData, setDepartmentsData] = useState([]);
    const [coeCircularsData, setCoeCircularsData] = useState([]);
    const [selectedDeptSlug, setSelectedDeptSlug] = useState('');
    const [loading, setLoading] = useState(true);
    const [expandedGroups, setExpandedGroups] = useState({ General: true });
    const [galleryData, setGalleryData] = useState([]);
    const [showGalleryModal, setShowGalleryModal] = useState(false);
    const [galleryFormData, setGalleryFormData] = useState({ id: null, category: 'AECOFEST 2026', media_type: 'photo', media_url: '' });
        const [galleryImageFile, setGalleryImageFile] = useState(null);
    const [galleryImageFiles, setGalleryImageFiles] = useState([]);
    const [galleryUploadProgress, setGalleryUploadProgress] = useState('');
        const [isUploadingGallery, setIsUploadingGallery] = useState(false);
    const [selectedGalleryYear, setSelectedGalleryYear] = useState('All');
    const [customCategory, setCustomCategory] = useState('');
    const [useCustomCategory, setUseCustomCategory] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [showNewsModal, setShowNewsModal] = useState(false);
    const [showCarouselModal, setShowCarouselModal] = useState(false);
    const [showExtraModal, setShowExtraModal] = useState(false);
    const [showDocModal, setShowDocModal] = useState(false);
    const [showCalendarModal, setShowCalendarModal] = useState(false);
    const [showCouncilMemberModal, setShowCouncilMemberModal] = useState(false);
    const [showIqacMemberModal, setShowIqacMemberModal] = useState(false);
    const [showCouncilMeetingModal, setShowCouncilMeetingModal] = useState(false);
    const [showConductModal, setShowConductModal] = useState(false);
    const [showStudentsPlacedModal, setShowStudentsPlacedModal] = useState(false);
    const [showRecruitersModal, setShowRecruitersModal] = useState(false);
    const [newsFormData, setNewsFormData] = useState({ id: null, category: 'news', day: '', month: '', year: '2026', text: '' });
    const [carouselFormData, setCarouselFormData] = useState({ id: null, title: '', date: '', image: '', description: '' });
    const [carouselImageFile, setCarouselImageFile] = useState(null);
    const [extraFormData, setExtraFormData] = useState({ id: null, title: '', description: '', image: '', link: '#' });
    const [extraImageFile, setExtraImageFile] = useState(null);
    const [docFormData, setDocFormData] = useState({ id: null, category: 'IIC 2026', title: '', file_url: '#' });
    const [docFile, setDocFile] = useState(null);
    const [studentsPlacedFormData, setStudentsPlacedFormData] = useState({ id: null, category: 'Placement', title: '', file_url: '#' });
    const [studentsPlacedFile, setStudentsPlacedFile] = useState(null);
    const [recruitersFormData, setRecruitersFormData] = useState({ id: null, company_name: '', logo_url: '' });
    const [recruitersImageFile, setRecruitersImageFile] = useState(null);
    const [isUploadingRecruiters, setIsUploadingRecruiters] = useState(false);
    const [showCoeCircularsModal, setShowCoeCircularsModal] = useState(false);
    const [coeCircularsFormData, setCoeCircularsFormData] = useState({ id: null, category: 'Circulars & Notifications', academic_term: '', title: '', file_url: '#' });
    const [coeCircularsFile, setCoeCircularsFile] = useState(null);
        const [useCustomCoeTerm, setUseCustomCoeTerm] = useState(false);
    const [customCoeTerm, setCustomCoeTerm] = useState('');
    const [isUploadingCoeCirculars, setIsUploadingCoeCirculars] = useState(false);
    const [calendarFormData, setCalendarFormData] = useState({ id: null, title: '', file_url: '#', display_order: 0 });
    const [calendarFile, setCalendarFile] = useState(null);
    const [councilMemberFormData, setCouncilMemberFormData] = useState({ id: null, sno: 0, name: '', designation: '', category: '' });
    const [iqacMemberFormData, setIqacMemberFormData] = useState({ id: null, sno: 0, name: '', designation: '', role: '' });
    const [councilMeetingFormData, setCouncilMeetingFormData] = useState({ id: null, title: '', file_url: '#', display_order: 0 });
    const [councilMeetingFile, setCouncilMeetingFile] = useState(null);
    const [conductFormData, setConductFormData] = useState({ id: null, title: '', file_url: '#', display_order: 0 });
    const [conductFile, setConductFile] = useState(null);
    const [showDeptModal, setShowDeptModal] = useState(false);
   const [deptFormData, setDeptFormData] = useState({ id: null, dept_slug: '', dept_name: '', banner_image: '', courses: [], introduction: '', vision: '', mission: [], highlights: [], curriculum: [], peo_pso_po: [], faculty: [], infrastructure: [], advisory: [], activities: [], achievements: [], placements: [], alumni: [], gallery: [] });
const [infraImageFile, setInfraImageFile] = useState(null);
const [facultyImageFile, setFacultyImageFile] = useState(null);
const [deptGalleryFiles, setDeptGalleryFiles] = useState([]);
const [isUploadingDeptGallery, setIsUploadingDeptGallery] = useState(false);
    const [deptBannerFile, setDeptBannerFile] = useState(null);
    const [newCourse, setNewCourse] = useState('');
    const [newMission, setNewMission] = useState('');
    const [newHighlight, setNewHighlight] = useState({ label: '', value: '' });
    const [newCurriculum, setNewCurriculum] = useState({ name: '', file_url: '#' });
    const [newCurriculumFile, setNewCurriculumFile] = useState(null);
    const [isUploadingCurriculum, setIsUploadingCurriculum] = useState(false);
    const [deptModalTab, setDeptModalTab] = useState('curriculum');
        const [deptEdit, setDeptEdit] = useState(null);
    const [newPeo, setNewPeo] = useState({ type: 'PEO', code: '', statement: '' });
    const [newFaculty, setNewFaculty] = useState({ name: '', designation: '', qualification: '', specialization: '', image_url: '/default-avatar.png' });
    const [newInfra, setNewInfra] = useState({ name: '', description: '', image_url: '' });
    const [newActivity, setNewActivity] = useState({ title: '', date: '', description: '', image_url: '' });
    const [activityImageFile, setActivityImageFile] = useState(null);
    const [newAchievement, setNewAchievement] = useState({ title: '', description: '', image_url: '' });
    const [achievementImageFile, setAchievementImageFile] = useState(null);
    const [newPlacement, setNewPlacement] = useState({ academic_year: '', students_placed: '', average_salary: '', image_or_file: '' });
    const [newAlumni, setNewAlumni] = useState({ name: '', batch: '', designation: '', company: '', feedback: '' });
    const [newAdvisory, setNewAdvisory] = useState({ name: '', role: '', designation: '', company: '' });
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordFormData, setPasswordFormData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [isChangingPassword, setIsChangingPassword] = useState(false);



    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) { navigateTo('/admin-login'); return; }
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        setLoading(true);
        try {
            const [resNews, resCarousel, resExtra, resDocs, resCal, resMembers, resMeetings, resConduct, resRecruiters, resDepts, resCoe, resIqac, resIqacSettings, resGallery, resFaculty, resResearchPages, resResearchItems] = await Promise.all([
                fetch(`${API_URL}/api/news`),
                fetch(`${API_URL}/api/our-events`),
                fetch(`${API_URL}/api/extra-curricular`),
                fetch(`${API_URL}/api/documents`),
                fetch(`${API_URL}/api/academic-calendars`),
                fetch(`${API_URL}/api/academic-council/members`),
                fetch(`${API_URL}/api/academic-council/meetings`),
                fetch(`${API_URL}/api/code-of-conduct`),
                fetch(`${API_URL}/api/recruiters`),
                fetch(`${API_URL}/api/departments`),
                fetch(`${API_URL}/api/coe-circulars`),
                fetch(`${API_URL}/api/iqac/members`),
                fetch(`${API_URL}/api/iqac/settings`),
                fetch(`${API_URL}/api/gallery`),
                fetch(`${API_URL}/api/faculty/admin/all`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` } }),
                fetch(`${API_URL}/api/research/pages`),
                fetch(`${API_URL}/api/research/admin/items?page_slug=${selectedResearchSlug}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` } })
            ]);
            const [dataNews, dataCarousel, dataExtra, dataDocs, dataCal, dataMembers, dataMeetings, dataConduct, dataRecruiters, dataDepts, dataCoe, dataIqac, dataIqacSettings, dataGallery, dataFaculty, dataResearchPages, dataResearchItems] = await Promise.all([
                resNews.json(), resCarousel.json(), resExtra.json(), resDocs.json(), resCal.json(), resMembers.json(), resMeetings.json(), resConduct.json(), resRecruiters.json(), resDepts.json(), resCoe.json(), resIqac.json(), resIqacSettings.json(), resGallery.json(), resFaculty.json(), resResearchPages.json(), resResearchItems.json()
            ]);
            if (dataNews.success) setNewsData(dataNews.data);
            if (dataCarousel.success) setCarouselEventsData(dataCarousel.data);
            if (dataExtra.success) setExtraCurricularData(dataExtra.data);
            if (dataDocs.success) setDocumentsData(dataDocs.data);
            if (dataCal.success) setAcademicCalendarData(dataCal.data);
            if (dataMembers.success) setCouncilMembersData(dataMembers.data);
            if (dataIqac.success) setIqacMembersData(dataIqac.data);
            if (dataIqacSettings.success && dataIqacSettings.data.title) setIqacTitle(dataIqacSettings.data.title);
            if (dataMeetings.success) setCouncilMeetingsData(dataMeetings.data);
            if (dataConduct.success) setCodeOfConductData(dataConduct.data);
            if (dataRecruiters.success) setRecruitersData(dataRecruiters.data);
            if (dataDepts.success) { setDepartmentsData(dataDepts.data); if (!selectedDeptSlug && dataDepts.data.length > 0) setSelectedDeptSlug(dataDepts.data[0].dept_slug); }
            if (dataCoe.success) setCoeCircularsData(dataCoe.data);
            if (dataGallery.success) setGalleryData(dataGallery.data);
            if (dataFaculty.success) setFacultyData(dataFaculty.data);
            if (dataResearchPages.success) { setResearchPages(dataResearchPages.data); const p = dataResearchPages.data.find(x => x.slug === selectedResearchSlug); if (p) { setResearchIntro(p.intro || ''); setResearchPageId(p.id); } }
            if (dataResearchItems.success) setResearchData(dataResearchItems.data);
        } catch (err) { console.error('Failed to fetch data:', err); } finally { setLoading(false); }
    };

    const handleLogout = () => { localStorage.removeItem('adminToken'); navigateTo('/'); };


        const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordFormData.newPassword !== passwordFormData.confirmPassword) { alert('New password and confirm password do not match'); return; }
        if (passwordFormData.newPassword.length < 8) { alert('New password must be at least 8 characters'); return; }
        setIsChangingPassword(true);
        try {
            const res = await fetch(`${API_URL}/api/auth/change-password`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` },
                body: JSON.stringify({ currentPassword: passwordFormData.currentPassword, newPassword: passwordFormData.newPassword })
            });
            const data = await res.json();
            if (data.success) { alert('Password changed successfully. Please login again.'); setShowPasswordModal(false); handleLogout(); }
            else alert(data.message || 'Error changing password');
        } catch (err) { alert('Failed to connect to the server.'); }
        finally { setIsChangingPassword(false); }
    };


    const handleOpenModal = (item = null) => {
        setIsEditing(!!item);
        if (activeTab === 'research') {
            if (item) setResearchFormData({ ...item, display_order: item.display_order ?? 999 });
            else setResearchFormData({ id: null, title: '', subtitle: '', description: '', link_url: '', file_url: '', category: '', display_order: 999 });
            setResearchFile(null);
            setShowResearchModal(true);
        } else if (activeTab === 'faculty') {
            if (item) setFacultyFormData({ ...item, display_order: item.display_order ?? 999, is_active: item.is_active !== false });
            else setFacultyFormData({ id: null, name: '', designation: '', department: '', qualification: '', experience: '', email: '', phone: '', photo: '', specialization: '', au_id: '', aicte_id: '', display_order: 999, is_active: true });
            setFacultyPhotoFile(null);
            setShowFacultyModal(true);
        } else if (activeTab === 'carousel_events') {
            if (item) setCarouselFormData(item); else setCarouselFormData({ id: null, title: '', date: '', image: '', description: '' });
            setCarouselImageFile(null); setShowCarouselModal(true);
        } else if (activeTab === 'gallery') {
            if (item) { setGalleryFormData(item); setUseCustomCategory(!["AECOFEST 2026", "Achievers Day 2026", "Sports Day 2026", "Project Expo 2026", "Women's Day 2026", "Republic Day 2026", "Alumni Meet 2026", "Freshers Day 2025", "Graduation Day 2025", "CREATOR 25"].includes(item.category)); setCustomCategory(item.category); }
            else { setGalleryFormData({ id: null, category: 'AECOFEST 2026', media_type: 'photo', media_url: '' }); setUseCustomCategory(false); setCustomCategory(''); }
                        setGalleryImageFile(null); setGalleryImageFiles([]); setShowGalleryModal(true);
        } else if (activeTab === 'extra_curricular') {
            if (item) setExtraFormData(item); else setExtraFormData({ id: null, title: '', description: '', image: '', link: '#' });
            setExtraImageFile(null); setShowExtraModal(true);
        } else if (['documents', 'ugc', 'nisp', 'iic', 'nirf', 'aishe', 'naac', 'mandatory_disclosure', 'aicte_approvals', 'auc_affiliations', 'nba_approval', 'naac_approval', 'autonomous_approval', 'iso_approval'].includes(activeTab)) {
            if (item) setDocFormData(item);
            else { const defaultCategoryMap = { 'documents': 'IIC 2026', 'ugc': 'UGC', 'nisp': 'NISP', 'iic': 'IIC 2026', 'nirf': 'NIRF', 'aishe': 'AISHE', 'naac': 'NAAC', 'mandatory_disclosure': 'Mandatory Disclosure', 'aicte_approvals': 'AICTE Approvals', 'auc_affiliations': 'Anna University Affiliations', 'nba_approval': '【entity-NBA¦canonical_name=NBA】 Approval Order', 'naac_approval': 'NAAC Approval Order', 'autonomous_approval': 'Autonomous Approval Order', 'iso_approval': 'ISO Approval Order' }; setDocFormData({ id: null, category: defaultCategoryMap[activeTab], title: '', file_url: '#' }); }
            setDocFile(null); setShowDocModal(true);
        } else if (activeTab === 'academic_calendar') {
            if (item) setCalendarFormData(item); else setCalendarFormData({ id: null, title: '', file_url: '#', display_order: 0 });
            setCalendarFile(null); setShowCalendarModal(true);
        } else if (activeTab === 'council_members') {
            if (item) setCouncilMemberFormData(item); else setCouncilMemberFormData({ id: null, sno: councilMembersData.length + 1, name: '', designation: '', category: '' });
            setShowCouncilMemberModal(true);
        } else if (activeTab === 'iqac_members') {
            if (item) setIqacMemberFormData(item); else setIqacMemberFormData({ id: null, sno: iqacMembersData.length + 1, name: '', designation: '', role: '' });
            setShowIqacMemberModal(true);
        } else if (activeTab === 'council_meetings') {
            if (item) setCouncilMeetingFormData(item); else setCouncilMeetingFormData({ id: null, title: '', file_url: '#', display_order: 0 });
            setCouncilMeetingFile(null); setShowCouncilMeetingModal(true);
        } else if (activeTab === 'code_of_conduct') {
            if (item) setConductFormData(item); else setConductFormData({ id: null, title: '', file_url: '#', display_order: 0 });
            setConductFile(null); setShowConductModal(true);
        } else if (activeTab === 'students_placed') {
            if (item) setStudentsPlacedFormData(item); else setStudentsPlacedFormData({ id: null, category: 'Placement', title: '', file_url: '#' });
            setStudentsPlacedFile(null); setShowStudentsPlacedModal(true);
        } else if (activeTab === 'list_of_recruiters') {
            if (item) setRecruitersFormData(item); else setRecruitersFormData({ id: null, company_name: '', logo_url: '' });
            setRecruitersImageFile(null); setShowRecruitersModal(true);
                } else if (activeTab === 'coe_circulars') {
            if (item) { setCoeCircularsFormData(item); setUseCustomCoeTerm(false); setCustomCoeTerm(item.academic_term || ''); }
            else { setCoeCircularsFormData({ id: null, category: 'Circulars & Notifications', academic_term: '', title: '', file_url: '#' }); setUseCustomCoeTerm(false); setCustomCoeTerm(''); }
            setCoeCircularsFile(null); setShowCoeCircularsModal(true);
        } else if (activeTab === 'coe_timetable') {
            if (item) { setCoeCircularsFormData(item); setUseCustomCoeTerm(false); setCustomCoeTerm(item.academic_term || ''); }
            else { setCoeCircularsFormData({ id: null, category: 'Exam Time Table', academic_term: '', title: '', file_url: '#' }); setUseCustomCoeTerm(false); setCustomCoeTerm(''); }
            setCoeCircularsFile(null); setShowCoeCircularsModal(true);
        } else if (activeTab === 'departments') {
            if (item) setDeptFormData({ ...item, courses: item.courses || [], mission: item.mission || [], highlights: item.highlights || [], curriculum: item.curriculum || [], peo_pso_po: item.peo_pso_po || [], faculty: item.faculty || [], infrastructure: item.infrastructure || [], advisory: item.advisory || [], activities: item.activities || [], achievements: item.achievements || [], placements: item.placements || [], alumni: item.alumni || [], gallery: item.gallery || [] });
            else setDeptFormData({ id: null, dept_slug: '', dept_name: '', banner_image: '', courses: [], introduction: '', vision: '', mission: [], highlights: [], curriculum: [], peo_pso_po: [], faculty: [], infrastructure: [], advisory: [], activities: [], achievements: [], placements: [], alumni: [], gallery: [] });
            setDeptBannerFile(null); setNewCourse(''); setNewMission(''); setNewHighlight({ label: '', value: '' }); setNewCurriculum({ name: '', file_url: '#' }); setNewCurriculumFile(null); setIsUploadingCurriculum(false); setNewPeo({ type: 'PEO', code: '', statement: '' }); setNewFaculty({ name: '', designation: '', qualification: '', specialization: '', image_url: '/default-avatar.png' }); setNewInfra({ name: '', description: '', image_url: '' }); setNewActivity({ title: '', date: '', description: '', image_url: '' }); setActivityImageFile(null); setNewAchievement({ title: '', description: '', image_url: '' }); setAchievementImageFile(null); setNewPlacement({ academic_year: '', students_placed: '', average_salary: '', image_or_file: '' }); setNewAlumni({ name: '', batch: '', designation: '', company: '', feedback: '' });
            setNewAdvisory({ name: '', role: '', designation: '', company: '' });
            setInfraImageFile(null); setDeptGalleryFiles([]);
            setDeptEdit(null); setDeptModalTab('highlights'); setShowDeptModal(true);
        } else {
            if (item) setNewsFormData(item); else setNewsFormData({ id: null, category: activeTab, day: '', month: '', year: new Date().getFullYear().toString(), text: '' });
            setShowNewsModal(true);
        }
    };

    const handleCloseModal = () => {
        setShowNewsModal(false); setShowCarouselModal(false); setShowExtraModal(false); setShowDocModal(false); setShowCalendarModal(false); setShowCouncilMemberModal(false); setShowIqacMemberModal(false); setShowCouncilMeetingModal(false); setShowConductModal(false); setShowStudentsPlacedModal(false); setShowRecruitersModal(false); setShowDeptModal(false); setShowGalleryModal(false); setShowFacultyModal(false); setShowCoeCircularsModal(false); setShowResearchModal(false);
    };

    const handleSaveNews = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken');
        const url = isEditing ? `${API_URL}/api/news/${newsFormData.id}` : `${API_URL}/api/news`; const method = isEditing ? 'PUT' : 'POST';
        try { const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(newsFormData) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving item'); } catch (err) { console.error('Error saving item:', err); alert('Failed to connect to the server.'); }
    };

    const handleSaveFaculty = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let photoUrl = facultyFormData.photo;
        try {
            if (facultyPhotoFile) {
                const uploadData = new FormData(); uploadData.append('file', facultyPhotoFile);
                const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData });
                const uploadJson = await uploadRes.json();
                if (uploadJson.success) photoUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading photo'); return; }
            }
            const url = isEditing ? `${API_URL}/api/faculty/${facultyFormData.id}` : `${API_URL}/api/faculty`; const method = isEditing ? 'PUT' : 'POST';
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ ...facultyFormData, photo: photoUrl }) });
            const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving faculty');
        } catch (err) { console.error('Error saving faculty:', err); alert('Failed to connect to the server.'); }
    };

    const handleChangeResearchPage = async (slug) => {
        setSelectedResearchSlug(slug);
        const token = localStorage.getItem('adminToken');
        const res = await fetch(`${API_URL}/api/research/admin/items?page_slug=${slug}`, { headers: { 'Authorization': `Bearer ${token}` } });
        const d = await res.json(); if (d.success) setResearchData(d.data);
        const p = researchPages.find(x => x.slug === slug);
        if (p) { setResearchIntro(p.intro || ''); setResearchPageId(p.id); }
    };
    const handleSaveResearchIntro = async () => {
        const token = localStorage.getItem('adminToken');
        const res = await fetch(`${API_URL}/api/research/pages/${researchPageId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ intro: researchIntro }) });
        const d = await res.json(); if (d.success) alert('Intro saved'); else alert(d.message || 'Error');
    };
    const handleSaveResearch = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = researchFormData.file_url;
        try {
            if (researchFile) {
                const uploadData = new FormData(); uploadData.append('file', researchFile);
                const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData });
                const uploadJson = await uploadRes.json();
                if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading file'); return; }
            }
            const url = isEditing ? `${API_URL}/api/research/items/${researchFormData.id}` : `${API_URL}/api/research/items`; const method = isEditing ? 'PUT' : 'POST';
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ ...researchFormData, file_url: fileUrl, page_slug: selectedResearchSlug }) });
            const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving research');
        } catch (err) { console.error('Error saving research:', err); alert('Failed to connect to the server.'); }
    };
    const handleToggleResearch = async (id) => {
        const token = localStorage.getItem('adminToken');
        try { const res = await fetch(`${API_URL}/api/research/items/${id}/toggle`, { method: 'PUT', headers: { 'Authorization': `Bearer ${token}` } }); const data = await res.json(); if (data.success) fetchAllData(); else alert(data.message || 'Error toggling research'); } catch (err) { alert('Failed to connect to the server.'); }
    };
    const handleToggleFaculty = async (id) => {
        const token = localStorage.getItem('adminToken');
        try { const res = await fetch(`${API_URL}/api/faculty/${id}/toggle`, { method: 'PUT', headers: { 'Authorization': `Bearer ${token}` } }); const data = await res.json(); if (data.success) fetchAllData(); else alert(data.message || 'Error toggling faculty'); } catch (err) { alert('Failed to connect to the server.'); }
    };
        const handleSaveGallery = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('adminToken');
        const finalCategory = useCustomCategory ? customCategory : galleryFormData.category;
        if (!finalCategory) { alert('Please specify a category.'); return; }
        try {
            setIsUploadingGallery(true);
            if (galleryFormData.media_type === 'video') {
                if (!galleryFormData.media_url) { alert('Please enter a video URL.'); return; }
                const url = isEditing ? `${API_URL}/api/gallery/${galleryFormData.id}` : `${API_URL}/api/gallery`;
                const res = await fetch(url, { method: isEditing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ ...galleryFormData, category: finalCategory }) });
                const data = await res.json();
                if (data.success) { await fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving gallery item');
                return;
            }
            const files = galleryImageFiles.length ? galleryImageFiles : (galleryImageFile ? [galleryImageFile] : []);
            if (!files.length && !isEditing) { alert('Please select image(s) to upload.'); return; }
            if (!files.length && isEditing) {
                const res = await fetch(`${API_URL}/api/gallery/${galleryFormData.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ ...galleryFormData, category: finalCategory }) });
                const data = await res.json();
                if (data.success) { await fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving gallery item');
                return;
            }

            let done = 0;
            let failed = 0;
            setGalleryUploadProgress(`Uploading 0 / ${files.length}`);

            const uploadOne = async (file, index) => {
                const uploadData = new FormData();
                uploadData.append('file', file);
                const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData });
                const uploadJson = await uploadRes.json();
                if (!uploadJson.success) throw new Error(uploadJson.message || 'Upload failed: ' + file.name);
                const isFirstEdit = isEditing && index === 0;
                const url = isFirstEdit ? `${API_URL}/api/gallery/${galleryFormData.id}` : `${API_URL}/api/gallery`;
                const res = await fetch(url, {
                    method: isFirstEdit ? 'PUT' : 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ category: finalCategory, media_type: 'photo', media_url: uploadJson.data.url })
                });
                const data = await res.json();
                if (!data.success) throw new Error(data.message || 'Save failed: ' + file.name);
            };

            // 3 parallel at a time - safe for 15, 30, 50 images
            for (let i = 0; i < files.length; i += 3) {
                const batch = files.slice(i, i + 3);
                const results = await Promise.allSettled(batch.map((file, j) => uploadOne(file, i + j)));
                results.forEach(r => { if (r.status === 'fulfilled') done++; else { failed++; console.error(r.reason); } });
                setGalleryUploadProgress(`Uploading ${done + failed} / ${files.length}`);
            }

            alert(done + ' image(s) uploaded to ' + finalCategory + (failed ? '\n' + failed + ' failed - check file size' : ''));
            await fetchAllData();
            if (!failed) handleCloseModal();
        } catch (err) {
            console.error('Error saving gallery item:', err);
            alert(err.message || 'Failed to connect to the server.');
        } finally {
            setIsUploadingGallery(false);
            setGalleryUploadProgress('');
        }
    };
    const handleSaveCarousel = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let imageUrl = carouselFormData.image;
        try {
            if (carouselImageFile) { const uploadData = new FormData(); uploadData.append('file', carouselImageFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) imageUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading image'); return; } }
            else if (!imageUrl && !isEditing) { alert('Please select an image to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/our-events/${carouselFormData.id}` : `${API_URL}/api/our-events`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...carouselFormData, image: imageUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving item');
        } catch (err) { console.error('Error saving item:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveExtra = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let imageUrl = extraFormData.image;
        try {
            if (extraImageFile) { const uploadData = new FormData(); uploadData.append('file', extraImageFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) imageUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading image'); return; } }
            else if (!imageUrl && !isEditing) { alert('Please select an image to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/extra-curricular/${extraFormData.id}` : `${API_URL}/api/extra-curricular`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...extraFormData, image: imageUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving item');
        } catch (err) { console.error('Error saving item:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveDoc = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = docFormData.file_url;
        try {
            if (docFile) { const uploadData = new FormData(); uploadData.append('file', docFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading PDF'); return; } }
            else if (!fileUrl && !isEditing) { alert('Please select a PDF file to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/documents/${docFormData.id}` : `${API_URL}/api/documents`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...docFormData, file_url: fileUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving document');
        } catch (err) { console.error('Error saving document:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveCalendar = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = calendarFormData.file_url;
        try {
            if (calendarFile) { const uploadData = new FormData(); uploadData.append('file', calendarFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading PDF'); return; } }
            else if (!fileUrl && !isEditing) { alert('Please select a PDF file to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/academic-calendars/${calendarFormData.id}` : `${API_URL}/api/academic-calendars`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...calendarFormData, file_url: fileUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving academic calendar');
        } catch (err) { console.error('Error saving academic calendar:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveCouncilMember = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); const url = isEditing ? `${API_URL}/api/academic-council/members/${councilMemberFormData.id}` : `${API_URL}/api/academic-council/members`; const method = isEditing ? 'PUT' : 'POST';
        try { const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(councilMemberFormData) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving member'); } catch (err) { console.error('Error saving member:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveIqacMember = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); const url = isEditing ? `${API_URL}/api/iqac/members/${iqacMemberFormData.id}` : `${API_URL}/api/iqac/members`; const method = isEditing ? 'PUT' : 'POST';
        try { const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(iqacMemberFormData) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving member'); } catch (err) { console.error('Error saving member:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveIqacSettings = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken');
        try { const res = await fetch(`${API_URL}/api/iqac/settings`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ title: iqacTitle }) }); const data = await res.json(); if (data.success) { alert('IQAC settings updated successfully!'); fetchAllData(); } else alert(data.message || 'Failed to update settings'); } catch (err) { console.error('Error saving settings:', err); alert('Failed to save settings'); }
    };
    const handleSaveCouncilMeeting = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = councilMeetingFormData.file_url;
        try {
            if (councilMeetingFile) { const uploadData = new FormData(); uploadData.append('file', councilMeetingFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading PDF'); return; } }
            else if (!fileUrl && !isEditing) { alert('Please select a PDF file to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/academic-council/meetings/${councilMeetingFormData.id}` : `${API_URL}/api/academic-council/meetings`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...councilMeetingFormData, file_url: fileUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving meeting');
        } catch (err) { console.error('Error saving meeting:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveConduct = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = conductFormData.file_url;
        try {
            if (conductFile) { const uploadData = new FormData(); uploadData.append('file', conductFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading PDF'); return; } }
            else if (!fileUrl && !isEditing) { alert('Please select a PDF file to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/code-of-conduct/${conductFormData.id}` : `${API_URL}/api/code-of-conduct`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...conductFormData, file_url: fileUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving entry');
        } catch (err) { console.error('Error saving entry:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveStudentsPlaced = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = studentsPlacedFormData.file_url;
        try {
            if (studentsPlacedFile) { const uploadData = new FormData(); uploadData.append('file', studentsPlacedFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading PDF'); return; } }
            else if (!fileUrl && !isEditing) { alert('Please select a PDF file to upload.'); return; }
            const url = isEditing ? `${API_URL}/api/documents/${studentsPlacedFormData.id}` : `${API_URL}/api/documents`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...studentsPlacedFormData, category: 'Placement', file_url: fileUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving document');
        } catch (err) { console.error('Error saving document:', err); alert('Failed to connect to the server.'); }
    };
    const handleSaveRecruiter = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let logoUrl = recruitersFormData.logo_url;
        try {
            if (recruitersImageFile) { const uploadData = new FormData(); uploadData.append('file', recruitersImageFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) logoUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading logo'); return; } }
            const url = isEditing ? `${API_URL}/api/recruiters/${recruitersFormData.id}` : `${API_URL}/api/recruiters`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...recruitersFormData, logo_url: logoUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving recruiter');
        } catch (err) { console.error('Error saving recruiter:', err); alert('Failed to connect to the server.'); }
    };
        const handleSaveCoeCirculars = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let fileUrl = coeCircularsFormData.file_url;
        const finalTerm = useCustomCoeTerm ? customCoeTerm.trim() : coeCircularsFormData.academic_term;
        if (!finalTerm) { alert('Please select or add Academic Term'); return; }
        try {
            if (coeCircularsFile) { const uploadData = new FormData(); uploadData.append('file', coeCircularsFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) fileUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading file'); return; } }
            const url = isEditing ? `${API_URL}/api/coe-circulars/${coeCircularsFormData.id}` : `${API_URL}/api/coe-circulars`; const method = isEditing ? 'PUT' : 'POST';
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ ...coeCircularsFormData, academic_term: finalTerm, file_url: fileUrl }) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving entry');
        } catch (err) { console.error('Error saving entry:', err); }
    };
    const updateDeptField = (field, value) => setDeptFormData(prev => ({ ...prev, [field]: value }));
        const addToDeptArray = (field, item, reset) => {
        if (!item || (typeof item === 'string' && !item.trim())) return;
        setDeptFormData(prev => {
            const arr = [...(prev[field] || [])];
            if (deptEdit && deptEdit.field === field) arr[deptEdit.index] = item;
            else arr.push(item);
            return { ...prev, [field]: arr };
        });
        setDeptEdit(null);
        if (reset) reset();
    };
    const startDeptEdit = (field, index, item, setter) => { setDeptEdit({ field, index }); setter(item); };
    const removeFromDeptArray = (field, index) => {
        setDeptFormData(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }));
    };
    const handleUploadDeptFile = async (file, onUrl) => {
        if (!file) return;
        const token = localStorage.getItem('adminToken');
        const fd = new FormData(); fd.append('file', file);
        const r = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: fd });
        const j = await r.json();
        if (j.success) onUrl(j.data.url); else alert(j.message || 'Upload failed');
    };
    const handleSaveDept = async (e) => {
        e.preventDefault(); const token = localStorage.getItem('adminToken'); let bannerUrl = deptFormData.banner_image;
        try {
            if (deptBannerFile) { const uploadData = new FormData(); uploadData.append('file', deptBannerFile); const uploadRes = await fetch(`${API_URL}/api/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: uploadData }); const uploadJson = await uploadRes.json(); if (uploadJson.success) bannerUrl = uploadJson.data.url; else { alert(uploadJson.message || 'Error uploading banner image'); return; } }
            const url = isEditing ? `${API_URL}/api/departments/${deptFormData.id}` : `${API_URL}/api/departments`; const method = isEditing ? 'PUT' : 'POST'; const payload = { ...deptFormData, banner_image: bannerUrl };
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(payload) }); const data = await res.json(); if (data.success) { fetchAllData(); handleCloseModal(); } else alert(data.message || 'Error saving department');
        } catch (err) { console.error('Error saving department:', err); alert('Failed to connect to the server.'); }
    };
    const handleDelete = async (id, type) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return; const token = localStorage.getItem('adminToken'); let endpoint = 'news';
        if (type === 'carousel_events') endpoint = 'our-events';
        else if (type === 'extra_curricular') endpoint = 'extra-curricular';
        else if (type === 'gallery') endpoint = 'gallery';
        else if (type === 'faculty') endpoint = 'faculty';
        else if (type === 'research') endpoint = 'research/items';
        else if (['documents', 'ugc', 'nisp', 'iic', 'nirf', 'students_placed', 'aishe', 'naac', 'mandatory_disclosure', 'aicte_approvals', 'auc_affiliations', 'nba_approval', 'naac_approval', 'autonomous_approval', 'iso_approval'].includes(type)) endpoint = 'documents';
        else if (type === 'academic_calendar') endpoint = 'academic-calendars';
        else if (type === 'council_members') endpoint = 'academic-council/members';
        else if (type === 'iqac_members') endpoint = 'iqac/members';
        else if (type === 'council_meetings') endpoint = 'academic-council/meetings';
        else if (type === 'code_of_conduct') endpoint = 'code-of-conduct';
        else if (type === 'list_of_recruiters') endpoint = 'recruiters';
        else if (type === 'coe_circulars' || type === 'coe_timetable') endpoint = 'coe-circulars';
        else if (type === 'departments') endpoint = 'departments';
        try { const res = await fetch(`${API_URL}/api/${endpoint}/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } }); const data = await res.json(); if (data.success) fetchAllData(); else alert(data.message || 'Error deleting item'); } catch (err) { console.error('Error deleting item:', err); alert('Failed to connect to the server.'); }
    };
    const getActiveData = () => {
        if (activeTab === 'faculty') return facultyData;
        if (activeTab === 'research') return researchData;
        if (activeTab === 'carousel_events') return carouselEventsData;
        if (activeTab === 'extra_curricular') return extraCurricularData;
        if (activeTab === 'gallery') return galleryData;
        if (activeTab === 'documents') return documentsData.filter(d => !['Placement', 'Mandatory Disclosure', 'AICTE Approvals', 'Anna University Affiliations', 'NBA Approval Order', 'NAAC Approval Order', 'Autonomous Approval Order', 'ISO Approval Order', 'UGC', 'NISP', 'IIC 2026', 'NIRF'].includes(d.category));
        if (activeTab === 'students_placed') return documentsData.filter(d => d.category === 'Placement');
        if (activeTab === 'ugc') return documentsData.filter(d => d.category === 'UGC');
        if (activeTab === 'nisp') return documentsData.filter(d => d.category === 'NISP');
        if (activeTab === 'iic') return documentsData.filter(d => d.category.toLowerCase().includes('iic'));
        if (activeTab === 'nirf') return documentsData.filter(d => d.category.toLowerCase().includes('nirf'));
                if (activeTab === 'aishe') return documentsData.filter(d => d.category === 'AISHE');
        if (activeTab === 'naac') return documentsData.filter(d => d.category === 'NAAC');
        if (['ugc', 'nisp', 'mandatory_disclosure', 'aicte_approvals', 'auc_affiliations', 'nba_approval', 'naac_approval', 'autonomous_approval', 'iso_approval'].includes(activeTab)) { const categoryMap = { 'ugc': 'UGC', 'nisp': 'NISP', 'mandatory_disclosure': 'Mandatory Disclosure', 'aicte_approvals': 'AICTE Approvals', 'auc_affiliations': 'Anna University Affiliations', 'nba_approval': 'NBA Approval Order', 'naac_approval': 'NAAC Approval Order', 'autonomous_approval': 'Autonomous Approval Order', 'iso_approval': 'ISO Approval Order' }; return documentsData.filter(d => d.category === categoryMap[activeTab]); }
        if (activeTab === 'academic_calendar') return academicCalendarData;
        if (activeTab === 'council_members') return councilMembersData;
        if (activeTab === 'iqac_members') return iqacMembersData;
        if (activeTab === 'council_meetings') return councilMeetingsData;
        if (activeTab === 'code_of_conduct') return codeOfConductData;
        if (activeTab === 'list_of_recruiters') return recruitersData;
        if (activeTab === 'coe_circulars') return coeCircularsData.filter(item => item.category === 'Circulars & Notifications');
        if (activeTab === 'coe_timetable') return coeCircularsData.filter(item => item.category === 'Exam Time Table');
        if (activeTab === 'departments') return departmentsData;
        return newsData.filter(item => item.category === activeTab);
    };
    const activeData = getActiveData();
    const menuGroups = [
        { group: 'General', items: [{ id: 'news', label: 'News', icon: '📰' }, { id: 'events', label: 'Events', icon: '📅' }, { id: 'achievements', label: 'Achievements', icon: '🏆' }, { id: 'carousel_events', label: 'Carousel', icon: '🎢' }, { id: 'extra_curricular', label: 'Extra-Curricular', icon: '🎨' }, { id: 'gallery', label: 'Gallery', icon: '🖼' }] },
        { group: 'About', items: [{ id: 'council_members', label: 'Council Members', icon: '👥' }, { id: 'council_meetings', label: 'Council Meetings', icon: '🗓' }, { id: 'academic_calendar', label: 'Academic Calendar', icon: '📅' }, { id: 'code_of_conduct', label: 'Code of Conduct', icon: '📜' }] },
        { group: 'Placement', items: [{ id: 'students_placed', label: 'Students Placed', icon: '🎓' }, { id: 'list_of_recruiters', label: 'List of Recruiters', icon: '🏢' }] },
        { group: 'M Disclosures', items: [{ id: 'mandatory_disclosure', label: 'Mandatory Disclosure', icon: '📜' }, { id: 'aicte_approvals', label: 'AICTE Approvals', icon: '🏛' }, { id: 'auc_affiliations', label: 'Anna Univ Affiliations', icon: '🎓' }, { id: 'nba_approval', label: 'NBA Approval', icon: '🏆' }, { id: 'naac_approval', label: 'NAAC Approval', icon: '🌟' }, { id: 'autonomous_approval', label: 'Autonomous Approval', icon: '🏢' }, { id: 'iso_approval', label: 'ISO Approval', icon: '✅' }] },
        { group: 'COE', items: [{ id: 'coe_circulars', label: 'Circulars & Notifications', icon: '📢' }, { id: 'coe_timetable', label: 'Exam Time Table', icon: '📅' }] },
        { group: 'Academics', items: [{ id: 'departments', label: 'Departments', icon: '🏛' }, { id: 'faculty', label: 'Faculty', icon: '🧑' }] },
        { group: 'Research', items: [{ id: 'research', label: 'Research', icon: '🔬' }] },
        { group: 'Top Nav Links', items: [{ id: 'ugc', label: 'UGC Documents', icon: '🎓' }, { id: 'nisp', label: 'NISP Documents', icon: '🚀' }, { id: 'iic', label: 'IIC Documents', icon: '💡' }, { id: 'nirf', label: 'NIRF Documents', icon: '📊' }, { id: 'aishe', label: 'AISHE Documents', icon: '🏛' }, { id: 'naac', label: 'NAAC Documents', icon: '🌟' }, { id: 'iqac_members', label: 'IQAC Members', icon: '👥' }] }
    ];

    const RESEARCH_LABELS = {
        'research-advisory-committee': { title: 'Faculty Name *', subtitle: 'Designation / Department', description: 'Position', category: null, link_url: null },
        'research-centres': { title: 'Department *', subtitle: 'Code', description: 'Affiliating Body', category: null, link_url: null },
        'recognized-supervisor-list': { title: 'Name *', subtitle: 'Department', description: 'Research Area', category: 'Email', link_url: 'Ref. No' },
        'funded-projects': { title: 'Title of Research Project *', subtitle: 'Project Duration', description: 'Amount (Rs.)', category: 'Funding Agency', link_url: 'Principal Investigator' },
        'patent': { title: 'Patent Application No. *', subtitle: 'Status of Patent (Published / Granted)', description: 'Inventor/s Name', category: 'Title of Patent', link_url: 'Year' },
        'publication': { title: 'Publication Full Line *', subtitle: null, description: null, category: null, link_url: null },
        'memorandum-of-understanding': { title: 'MOU Full Line *', subtitle: null, description: null, category: null, link_url: null },
        'book-book-chapter': { title: 'BOOK / BOOK CHAPTER Full Line *', subtitle: null, description: null, category: null, link_url: null },
        'about-research': { title: 'Title *', subtitle: null, description: null, category: null, link_url: null },
    };
    const R_LABEL = RESEARCH_LABELS[selectedResearchSlug] || RESEARCH_LABELS['about-research'];

    const activeMenu = menuGroups.flatMap(g => g.items).find(i => i.id === activeTab) || menuGroups[0].items[0];

    return (
        <div className="flex h-screen bg-[#f1f5f9] text-slate-800 font-sans overflow-hidden">
            <aside className="w-72 bg-gradient-to-b from-[#001a66] via-[#0b2a8a] to-[#001450] text-white flex flex-col flex-shrink-0 z-30 shadow-2xl">
                <div className="h-24 shrink-0 flex flex-col justify-center px-8 border-b border-white/10 bg-white/5"><h1 className="text-xl font-black tracking-tight flex items-center gap-2"><span className="bg-gradient-to-br from-[#facc15] to-[#f59e0b] text-[#001a66] w-9 h-9 flex items-center justify-center rounded-xl shadow-lg shadow-yellow-500/30 text-lg">A</span>Admin Portal</h1><p className="text-blue-300/60 text- mt-1 font-medium tracking-widest uppercase pl-11">Content Manager</p></div>
                <nav className="flex-1 overflow-y-auto p-4 space-y-4">
                    {menuGroups.map((group, gIndex) => (
                        <div key={gIndex} className="space-y-2">
                            <button onClick={() => { const n = { ...expandedGroups }; n[group.group] = !n[group.group]; setExpandedGroups(n); }} className="w-full flex items-center justify-between text-xs font-black text-blue-300/50 uppercase tracking-[0.2em] px-4 mb-2"><span>{group.group}</span><span>{expandedGroups[group.group] ? '▲' : '▼'}</span></button>
                            {expandedGroups[group.group] && (
                                <div className="space-y-2">
                                    {group.items.map((item) => (
                                        <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${activeTab === item.id ? 'bg-white/10 text-white border border-white/10' : 'text-blue-200/70 hover:bg-white/5 hover:text-white'}`}><span className="text-xl">{item.icon}</span><span className="font-bold text-sm">{item.label}</span></button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
                
                <div className="p-6 border-t border-white/10 bg-[#001450] space-y-3">
                    <button onClick={() => { setPasswordFormData({ currentPassword: '', newPassword: '', confirmPassword: '' }); setShowPasswordModal(true); }} className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"><span>🔑</span> Change Password</button>
                    <button onClick={handleLogout} className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"><span>🚪</span> Logout</button>
                </div>


            </aside>
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="bg-white/90 backdrop-blur border-b border-slate-200 h-24 flex items-center justify-between px-8 lg:px-12 flex-shrink-0 z-20 shadow-sm">
                    <div><h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3"><span className="text-blue-600">{activeMenu.icon}</span>{activeMenu.label}</h2><p className="text-slate-500 text-sm font-medium mt-1">Manage your campus {activeMenu.label.toLowerCase()} content.</p></div>
                    <button onClick={() => handleOpenModal()} className="bg-gradient-to-r from-[#001a66] to-[#2563eb] hover:from-[#0b2a8a] hover:to-[#1d4ed8] text-white px-8 py-3.5 rounded-2xl font-black shadow-xl shadow-blue-900/30 transition-all hover:-translate-y-1 active:translate-y-0 flex items-center gap-3"><span className="text-2xl leading-none">+</span><span className="uppercase tracking-widest text-xs">Add New Entry</span></button>
                </header>
                <main className="flex-1 overflow-y-auto p-8 lg:p-12 bg-[#f8fafc]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl border border-blue-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"><p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">📊 Total Entries</p><h4 className="text-4xl font-black text-[#001a66]">{activeData.length}</h4><p className="text-xs text-slate-400 mt-1">in {activeMenu.label}</p></div>
                        <div className="bg-gradient-to-br from-white to-green-50 p-6 rounded-2xl border border-green-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"><p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">🟢 Live Status</p><h4 className="text-3xl font-black text-green-600 flex items-center gap-2">Active <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span></h4><p className="text-xs text-slate-400 mt-1">Website is live</p></div>
                        <div className="bg-gradient-to-br from-[#001a66] to-[#0b2a8a] p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all text-white"><p className="text-blue-200 text-xs font-black uppercase tracking-widest mb-1">✨ Admin Portal</p><h4 className="text-xl font-black">Welcome Back</h4><p className="text-xs text-blue-200 mt-1">Manage all campus content here</p></div>
                    </div>
                    {activeTab === 'departments' && (() => { const selectedDept = departmentsData.find(d => d.dept_slug === selectedDeptSlug); return (<div className="space-y-8 mb-10"><div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8"><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Select Department</label><select className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 focus:border-blue-500 focus:bg-white outline-none transition-all font-bold text-slate-700 text-lg appearance-none cursor-pointer" value={selectedDeptSlug} onChange={(e) => setSelectedDeptSlug(e.target.value)}>{departmentsData.map(d => (<option key={d.dept_slug} value={d.dept_slug}>{d.dept_name}</option>))}</select></div>{selectedDept && (<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6"><div className="flex items-center justify-between border-b border-slate-100 pb-4"><h3 className="text-xl font-black text-slate-900">📝 Edit: {selectedDept.dept_name}</h3><div className="flex gap-3"><button onClick={() => handleOpenModal(selectedDept)} className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">Edit Full Details</button><button onClick={() => handleDelete(selectedDept.id, 'departments')} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">Delete</button></div></div><div className="grid grid-cols-2 gap-6"><div><p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Slug</p><p className="font-bold text-slate-700">{selectedDept.dept_slug}</p></div><div><p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Banner</p><p className="font-bold text-slate-700 truncate">{selectedDept.banner_image || '—'}</p></div></div><div><p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Introduction</p><p className="text-slate-600 text-sm leading-relaxed line-clamp-4">{selectedDept.introduction || <span className="italic text-slate-400">Not set</span>}</p></div></div>)}</div>); })()}
                    {activeTab === 'research' && (<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8 space-y-4"><h3 className="text-lg font-black">Research Page</h3><div><label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Select Page</label><select className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={selectedResearchSlug} onChange={(e) => handleChangeResearchPage(e.target.value)}>{researchPages.map(p => (<option key={p.slug} value={p.slug}>{p.title} ({p.slug})</option>))}</select></div><div><label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Page Intro - for About Research</label><textarea rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold" value={researchIntro} onChange={(e) => setResearchIntro(e.target.value)} placeholder="About Research intro text..." /></div><button onClick={handleSaveResearchIntro} className="bg-[#001a66] text-white px-8 py-3 font-black rounded-2xl uppercase text-xs">Save Intro</button></div>)}
                    {activeTab === 'iqac_members' && (<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8"><h3 className="text-lg font-black text-slate-900 mb-2">IQAC Page Header &amp; Year Settings</h3><form onSubmit={handleSaveIqacSettings} className="flex gap-4 items-end"><div className="flex-1"><label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Page Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 focus:border-blue-500 focus:bg-white outline-none transition-all font-bold" value={iqacTitle} onChange={(e) => setIqacTitle(e.target.value)} /></div><button type="submit" className="bg-[#001a66] hover:bg-[#0b2a8a] text-white px-8 py-4 font-black rounded-2xl shadow-xl shadow-blue-900/20 transition-all uppercase tracking-widest text-xs h-12">Update Title</button></form></div>)}
                    {activeTab !== 'departments' && <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        {loading ? (<div className="p-24 text-center flex flex-col items-center gap-4"><div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div><p className="text-slate-400 font-black uppercase tracking-widest text-xs">Synchronizing...</p></div>) : activeData.length === 0 ? (<div className="p-24 text-center"><div className="text-4xl mb-4 opacity-20">📁</div><p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No entries found for {activeMenu.label}</p><button onClick={() => handleOpenModal()} className="mt-6 text-blue-600 font-black uppercase tracking-widest text-xs hover:underline">Create the first one →</button></div>) : (
                            <div className="overflow-x-auto"><table className="w-full text-left border-collapse"><thead><tr className="bg-gradient-to-r from-[#001a66] to-[#0b2a8a] text-white text-xs font-black uppercase tracking-[0.2em] border-b border-slate-100">
                                {activeTab === 'research' ? (<><th className="p-8">Title</th><th className="p-8">Category</th><th className="p-8">Status</th><th className="p-8 text-right">Actions</th></>) : activeTab === 'faculty' ? (<><th className="p-8">Order</th><th className="p-8">Photo</th><th className="p-8">Name / Designation</th><th className="p-8">Department</th><th className="p-8">AU / AICTE ID</th><th className="p-8">Status</th><th className="p-8 text-right">Actions</th></>) : activeTab === 'council_members' || activeTab === 'iqac_members' ? (<><th className="p-8 w-20">S.No</th><th className="p-8">Name</th><th className="p-8">Designation</th><th className="p-8">{activeTab === 'council_members' ? 'Category' : 'Role'}</th><th className="p-8 text-right">Actions</th></>) : (<><th className="p-8">Preview</th><th className="p-8">Information</th><th className="p-8 text-right">Actions</th></>)}
                            </tr></thead>
                            <tbody className="divide-y divide-slate-50">{activeData.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                    {activeTab === 'research' ? (<><td className="p-8"><h5 className="font-black text-lg text-slate-900">{item.title}</h5><p className="text-slate-500 text-sm">{item.subtitle || ''}</p><p className="text-slate-400 text-xs">{item.description || ''}</p>{item.file_url && <a href={item.file_url} target="_blank" rel="noreferrer" className="text-blue-600 text-xs font-black uppercase">View File</a>}</td><td className="p-8"><span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg font-bold text-xs">{item.category || '—'}</span></td><td className="p-8"><span className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase ${item.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>{item.is_active ? 'Visible' : 'Hidden'}</span></td></>) : activeTab === 'faculty' ? (<><td className="p-8"><span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#001a66] text-white font-black">{item.display_order ?? 999}</span></td><td className="p-8">{item.photo ? <img src={item.photo} alt={item.name} className="w-16 h-16 object-cover rounded-2xl border" /> : <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl">🧑🏫</div>}</td><td className="p-8"><h5 className="font-black text-lg text-slate-900">{item.name}</h5><p className="text-slate-500 text-sm">{item.designation} {item.qualification ? `• ${item.qualification}` : ''}</p><p className="text-slate-400 text-xs">{item.email || ''} {item.phone ? `• ${item.phone}` : ''}</p></td><td className="p-8"><span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg font-bold text-xs">{item.department}</span><p className="text-slate-500 text-xs mt-1">{item.specialization || ''}</p></td><td className="p-8 text-sm font-bold text-slate-600"><p>AU: {item.au_id || '—'}</p><p>AICTE: {item.aicte_id || '—'}</p></td><td className="p-8"><span className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase ${item.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>{item.is_active ? 'Visible' : 'Hidden'}</span></td></>) : activeTab === 'council_members' || activeTab === 'iqac_members' ? (<><td className="p-8 w-20 text-center font-black text-slate-700">{item.sno}</td><td className="p-8"><h5 className="font-black text-lg text-slate-900">{item.name}</h5></td><td className="p-8"><p className="text-slate-600 text-sm">{item.designation}</p></td><td className="p-8"><span className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg font-bold text-xs uppercase">{activeTab === 'council_members' ? item.category : item.role}</span></td></>) : (<>
<td className="p-8 w-56">
  {item.image || item.logo_url || item.media_url ? (
    <img src={item.image || item.logo_url || item.media_url} alt="" className="w-40 h-24 object-cover rounded-2xl border" />
  ) : item.day ? (
    <div className="w-40 h-24 rounded-2xl bg-[#001a66] text-white flex flex-col items-center justify-center">
      <span className="text-2xl font-black leading-none">{item.day}</span>
      <span className="text-xs font-black tracking-widest mt-1">{item.month} {item.year}</span>
    </div>
  ) : (
    <div className="w-40 h-24 rounded-2xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">No Image</div>
  )}
</td>
<td className="p-8">
  <h5 className="font-black text-xl text-slate-900">
    {item.title || item.company_name || item.text || item.category || ''}
  </h5>
  {item.description && <p className="text-slate-500 text-sm mt-2 line-clamp-2">{item.description}</p>}
  {item.text && item.title && <p className="text-slate-500 text-sm mt-2 line-clamp-2">{item.text}</p>}
  {item.date && <p className="text-slate-400 text-xs font-bold mt-2">{item.date}</p>}
  {item.academic_term && <p className="text-slate-400 text-xs font-bold mt-2">{item.academic_term}</p>}
  {item.file_url && item.file_url !== '#' && <a href={item.file_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-xs font-black uppercase">View Document</a>}
</td>
</>)}
                                    <td className="p-8 text-right w-64"><div className="flex justify-end gap-3">{activeTab === 'research' && <button onClick={() => handleToggleResearch(item.id)} className="bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">{item.is_active ? 'Hide' : 'Show'}</button>}{activeTab === 'faculty' && <button onClick={() => handleToggleFaculty(item.id)} className="bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">{item.is_active ? 'Hide' : 'Show'}</button>}<button onClick={() => handleOpenModal(item)} className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">Edit</button><button onClick={() => handleDelete(item.id, activeTab)} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all">Delete</button></div></td>
                                </tr>))}
                            </tbody></table></div>)}
                    </div>}
                </main>
            </div>

            {/* RESEARCH MODAL - FIXED */}
            {showResearchModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-start justify-center p-4 overflow-y-auto"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-4 overflow-hidden flex flex-col"><div className="p-8 border-b border-slate-100 flex justify-between items-center"><div><h3 className="text-2xl font-black text-slate-900">{isEditing ? 'Edit Research' : 'New Research'}</h3><p className="text-slate-500 text-sm mt-1">Page: {selectedResearchSlug}</p></div><button onClick={handleCloseModal} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 text-2xl">&times;</button></div>
            <form onSubmit={handleSaveResearch} className="p-8 space-y-4 overflow-y-auto flex-1 min-h-0">
                <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{R_LABEL.title}</label><input required placeholder={R_LABEL.title} className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={researchFormData.title} onChange={(e) => setResearchFormData({ ...researchFormData, title: e.target.value })} /></div>
                {R_LABEL.link_url && <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{R_LABEL.link_url}</label><input placeholder={R_LABEL.link_url} className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={researchFormData.link_url} onChange={(e) => setResearchFormData({ ...researchFormData, link_url: e.target.value })} /></div>}
                {R_LABEL.subtitle && <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{R_LABEL.subtitle}</label><input placeholder={R_LABEL.subtitle} className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={researchFormData.subtitle} onChange={(e) => setResearchFormData({ ...researchFormData, subtitle: e.target.value })} /></div>}
                {R_LABEL.description && <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{R_LABEL.description}</label><textarea rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={researchFormData.description} onChange={(e) => setResearchFormData({ ...researchFormData, description: e.target.value })} /></div>}
                {R_LABEL.category && <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{R_LABEL.category}</label><input placeholder={R_LABEL.category} className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={researchFormData.category} onChange={(e) => setResearchFormData({ ...researchFormData, category: e.target.value })} /></div>}
                <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">File / PDF Upload</label><input type="file" accept=".pdf,.doc,.docx,.jpg,.png" onChange={(e) => setResearchFile(e.target.files[0])} className="w-full border-2 border-dashed border-slate-200 rounded-2xl p-3 bg-slate-50" />{researchFormData.file_url && <p className="text-xs text-blue-600 mt-1 truncate">{researchFormData.file_url}</p>}</div>
                <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Order</label><input type="number" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={researchFormData.display_order} onChange={(e) => setResearchFormData({ ...researchFormData, display_order: parseInt(e.target.value) || 999 })} /></div>
                <div className="flex gap-4 pt-2"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl">Save Research</button></div>
            </form></div></div>)}

            {showFacultyModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden max-h-full flex flex-col"><div className="p-8 border-b border-slate-100 flex justify-between items-center"><div><h3 className="text-2xl font-black text-slate-900">{isEditing ? 'Edit Faculty' : 'New Faculty'}</h3><p className="text-slate-500 text-sm mt-1">Faculty details for website.</p></div><button onClick={handleCloseModal} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveFaculty} className="p-8 space-y-4 overflow-y-auto"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Name *</label><input required placeholder="Dr. A. Kumar" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.name} onChange={(e) => setFacultyFormData({ ...facultyFormData, name: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Designation *</label><input required placeholder="Professor" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.designation} onChange={(e) => setFacultyFormData({ ...facultyFormData, designation: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Department *</label><input required placeholder="CSE" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.department} onChange={(e) => setFacultyFormData({ ...facultyFormData, department: e.target.value })} /></div></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Qualification</label><input placeholder="M.E., Ph.D." className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.qualification} onChange={(e) => setFacultyFormData({ ...facultyFormData, qualification: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Experience</label><input placeholder="10 Years" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.experience} onChange={(e) => setFacultyFormData({ ...facultyFormData, experience: e.target.value })} /></div></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Email</label><input placeholder="name@arunai.edu.in" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.email} onChange={(e) => setFacultyFormData({ ...facultyFormData, email: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Phone</label><input placeholder="98765 43210" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.phone} onChange={(e) => setFacultyFormData({ ...facultyFormData, phone: e.target.value })} /></div></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">AU ID</label><input placeholder="AU ID" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.au_id} onChange={(e) => setFacultyFormData({ ...facultyFormData, au_id: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">AICTE ID</label><input placeholder="AICTE ID" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.aicte_id} onChange={(e) => setFacultyFormData({ ...facultyFormData, aicte_id: e.target.value })} /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Order *</label><input type="number" required placeholder="1 = First, 2 = Second..." className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.display_order} onChange={(e) => setFacultyFormData({ ...facultyFormData, display_order: parseInt(e.target.value) || 999 })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Specialization</label><input placeholder="AI, ML" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={facultyFormData.specialization} onChange={(e) => setFacultyFormData({ ...facultyFormData, specialization: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Photo</label><input type="file" accept="image/*" onChange={(e) => setFacultyPhotoFile(e.target.files[0])} className="w-full border-2 border-dashed border-slate-200 rounded-2xl p-3 bg-slate-50" />{facultyFormData.photo && <img src={facultyFormData.photo} alt="" className="w-20 h-20 object-cover rounded-xl mt-2" />}</div><label className="flex items-center gap-2 font-bold text-sm"><input type="checkbox" checked={facultyFormData.is_active} onChange={(e) => setFacultyFormData({ ...facultyFormData, is_active: e.target.checked })} /> Show on website</label><div className="flex gap-4 pt-2"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl">Save Faculty</button></div></form></div></div>)}
            {showNewsModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center bg-slate-50/50"><div><h3 className="text-2xl font-black">{isEditing ? 'Edit Entry' : 'New Entry'}</h3><p className="text-slate-500 text-sm mt-1">Fill in the details below.</p></div><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveNews} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Category</label><select className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={newsFormData.category} onChange={(e) => setNewsFormData({ ...newsFormData, category: e.target.value })}><option value="news">News &amp; Announcements</option><option value="events">Events Upcoming</option><option value="achievements">Achievements</option></select></div><div className="grid grid-cols-3 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Day</label><input type="text" required placeholder="15th" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={newsFormData.day} onChange={(e) => setNewsFormData({ ...newsFormData, day: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Month</label><input type="text" required placeholder="APRIL" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold uppercase" value={newsFormData.month} onChange={(e) => setNewsFormData({ ...newsFormData, month: e.target.value.toUpperCase() })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Year</label><input type="text" required placeholder="2026" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={newsFormData.year} onChange={(e) => setNewsFormData({ ...newsFormData, year: e.target.value })} /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Announcement Content</label><textarea required rows="4" placeholder="Type your announcement here..." className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={newsFormData.text} onChange={(e) => setNewsFormData({ ...newsFormData, text: e.target.value })}></textarea></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 px-6 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white px-8 py-4 font-black rounded-2xl uppercase text-xs">{isEditing ? 'Update Entry' : 'Create Entry'}</button></div></form></div></div>)}
            {showCarouselModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">{isEditing ? 'Edit Carousel' : 'New Carousel'}</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveCarousel} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Event Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={carouselFormData.title} onChange={(e) => setCarouselFormData({ ...carouselFormData, title: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Date String</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={carouselFormData.date} onChange={(e) => setCarouselFormData({ ...carouselFormData, date: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Media Upload</label><input type="file" accept="image/*" onChange={(e) => setCarouselImageFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Description</label><textarea required rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={carouselFormData.description} onChange={(e) => setCarouselFormData({ ...carouselFormData, description: e.target.value })}></textarea></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Carousel</button></div></form></div></div>)}
            {showExtraModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">{isEditing ? 'Edit Activity' : 'New Activity'}</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveExtra} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Activity Name</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={extraFormData.title} onChange={(e) => setExtraFormData({ ...extraFormData, title: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Media Upload</label><input type="file" accept="image/*" onChange={(e) => setExtraImageFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Link</label><input type="text" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={extraFormData.link} onChange={(e) => setExtraFormData({ ...extraFormData, link: e.target.value })} /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Description</label><textarea required rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={extraFormData.description} onChange={(e) => setExtraFormData({ ...extraFormData, description: e.target.value })}></textarea></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Activity</button></div></form></div></div>)}
            {showDocModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">{isEditing ? 'Edit Document' : 'New Document'}</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveDoc} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Category</label><select className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={docFormData.category} onChange={(e) => setDocFormData({ ...docFormData, category: e.target.value })}><option value="IIC 2026">IIC 2026</option><option value="NIRF">NIRF</option><option value="NISP">NISP</option><option value="AISHE">AISHE</option><option value="NAAC">NAAC</option><option value="UGC">UGC</option><option value="Mandatory Disclosure">Mandatory Disclosure</option><option value="AICTE Approvals">AICTE Approvals</option><option value="Anna University Affiliations">Anna University Affiliations</option><option value="NBA Approval Order">NBA Approval Order</option><option value="NAAC Approval Order">NAAC Approval Order</option><option value="Autonomous Approval Order">Autonomous Approval Order</option><option value="ISO Approval Order">ISO Approval Order</option></select></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Document Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={docFormData.title} onChange={(e) => setDocFormData({ ...docFormData, title: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">PDF Upload</label><input type="file" accept=".pdf" onChange={(e) => setDocFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Document</button></div></form></div></div>)}
            {showStudentsPlacedModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Placement Record</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveStudentsPlaced} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Record Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={studentsPlacedFormData.title} onChange={(e) => setStudentsPlacedFormData({ ...studentsPlacedFormData, title: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">PDF Upload</label><input type="file" accept=".pdf" onChange={(e) => setStudentsPlacedFile(e.target.files[0])} className="w-full bg-slate-50 border rounded-xl px-5 py-4" /></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Record</button></div></form></div></div>)}
            {showCalendarModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Calendar Entry</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveCalendar} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Calendar Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={calendarFormData.title} onChange={(e) => setCalendarFormData({ ...calendarFormData, title: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Order</label><input type="number" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={calendarFormData.display_order} onChange={(e) => setCalendarFormData({ ...calendarFormData, display_order: parseInt(e.target.value) || 0 })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">PDF Upload</label><input type="file" accept=".pdf" onChange={(e) => setCalendarFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Calendar</button></div></form></div></div>)}
            {showCouncilMemberModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Council Member</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveCouncilMember} className="p-8 space-y-6"><div className="grid grid-cols-4 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">S.No</label><input type="number" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={councilMemberFormData.sno} onChange={(e) => setCouncilMemberFormData({ ...councilMemberFormData, sno: parseInt(e.target.value) || 0 })} /></div><div className="col-span-3"><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Name</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={councilMemberFormData.name} onChange={(e) => setCouncilMemberFormData({ ...councilMemberFormData, name: e.target.value })} /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Designation</label><textarea required rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={councilMemberFormData.designation} onChange={(e) => setCouncilMemberFormData({ ...councilMemberFormData, designation: e.target.value })}></textarea></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Category</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={councilMemberFormData.category} onChange={(e) => setCouncilMemberFormData({ ...councilMemberFormData, category: e.target.value })} /></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Member</button></div></form></div></div>)}
            {showIqacMemberModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">IQAC Member</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveIqacMember} className="p-8 space-y-6"><div className="grid grid-cols-4 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">S.No</label><input type="number" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={iqacMemberFormData.sno} onChange={(e) => setIqacMemberFormData({ ...iqacMemberFormData, sno: parseInt(e.target.value) || 0 })} /></div><div className="col-span-3"><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Name</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={iqacMemberFormData.name} onChange={(e) => setIqacMemberFormData({ ...iqacMemberFormData, name: e.target.value })} /></div></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Designation</label><textarea required rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold resize-none" value={iqacMemberFormData.designation} onChange={(e) => setIqacMemberFormData({ ...iqacMemberFormData, designation: e.target.value })}></textarea></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Role</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={iqacMemberFormData.role} onChange={(e) => setIqacMemberFormData({ ...iqacMemberFormData, role: e.target.value })} /></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Member</button></div></form></div></div>)}
            {showCouncilMeetingModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Council Meeting</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveCouncilMeeting} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Meeting Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={councilMeetingFormData.title} onChange={(e) => setCouncilMeetingFormData({ ...councilMeetingFormData, title: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Order</label><input type="number" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={councilMeetingFormData.display_order} onChange={(e) => setCouncilMeetingFormData({ ...councilMeetingFormData, display_order: parseInt(e.target.value) || 0 })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">PDF Upload</label><input type="file" accept=".pdf" onChange={(e) => setCouncilMeetingFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Meeting</button></div></form></div></div>)}
            {showConductModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Code of Conduct</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveConduct} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Title</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={conductFormData.title} onChange={(e) => setConductFormData({ ...conductFormData, title: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Display Order</label><input type="number" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={conductFormData.display_order} onChange={(e) => setConductFormData({ ...conductFormData, display_order: parseInt(e.target.value) || 0 })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">PDF Upload</label><input type="file" accept=".pdf" onChange={(e) => setConductFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Document</button></div></form></div></div>)}
            {showRecruitersModal && (<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"><div className="p-8 border-b flex justify-between items-center"><h3 className="text-2xl font-black">Recruiter</h3><button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button></div><form onSubmit={handleSaveRecruiter} className="p-8 space-y-6"><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Company Name</label><input type="text" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={recruitersFormData.company_name} onChange={(e) => setRecruitersFormData({ ...recruitersFormData, company_name: e.target.value })} /></div><div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Company Logo</label><input type="file" accept="image/*" onChange={(e) => setRecruitersImageFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" /></div><div className="flex gap-4 pt-4"><button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button><button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Recruiter</button></div></form></div></div>)}


                       {showGalleryModal && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h- overflow-y-auto">
                    <div className="p-5 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                        <div>
                            <h3 className="text-xl font-black">{isEditing ? 'Edit Gallery' : 'New Gallery'}</h3>
                            <p className="text-slate-500 text-xs mt-0.5">Photo or video for gallery page.</p>
                        </div>
                        <button onClick={handleCloseModal} className="w-9 h-9 rounded-full hover:bg-slate-200 text-2xl">&times;</button>
                    </div>

                    <form onSubmit={handleSaveGallery} className="p-5 space-y-3">
                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Category</label>
                            {!useCustomCategory ? (
                                <select className="w-full border-2 border-slate-100 rounded-xl p-2.5 bg-slate-50 font-bold"
                                    value={galleryFormData.category}
                                    onChange={(e) => {
                                        if (e.target.value === '__custom__') { setUseCustomCategory(true); setCustomCategory(''); }
                                        else setGalleryFormData({ ...galleryFormData, category: e.target.value });
                                    }}>
                                    <option value="AECOFEST 2026">AECOFEST 2026</option>
                                    <option value="Achievers Day 2026">Achievers Day 2026</option>
                                    <option value="Sports Day 2026">Sports Day 2026</option>
                                    <option value="Project Expo 2026">Project Expo 2026</option>
                                    <option value="Women's Day 2026">Women's Day 2026</option>
                                    <option value="Republic Day 2026">Republic Day 2026</option>
                                    <option value="Alumni Meet 2026">Alumni Meet 2026</option>
                                    <option value="Freshers Day 2025">Freshers Day 2025</option>
                                    <option value="Graduation Day 2025">Graduation Day 2025</option>
                                    <option value="CREATOR 25">CREATOR 25</option>
                                    <option value="__custom__">+ New Category...</option>
                                </select>
                            ) : (
                                <div className="flex gap-2">
                                    <input type="text" required placeholder="Type new category name"
                                        className="flex-1 border-2 border-slate-100 rounded-xl p-2.5 bg-slate-50 font-bold"
                                        value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} />
                                    <button type="button" onClick={() => setUseCustomCategory(false)}
                                        className="px-4 rounded-xl bg-slate-100 font-black text-xs uppercase">List</button>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Media Type</label>
                            <select className="w-full border-2 border-slate-100 rounded-xl p-2.5 bg-slate-50 font-bold"
                                value={galleryFormData.media_type}
                                onChange={(e) => setGalleryFormData({ ...galleryFormData, media_type: e.target.value })}>
                                <option value="photo">Photo</option>
                                <option value="video">Video</option>
                            </select>
                        </div>

                        {galleryFormData.media_type === 'photo' ? (
                            <div>
                                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Photo Upload - Multiple Allowed</label>
                                <input type="file" accept="image/*" multiple
                                    onChange={(e) => { const files = Array.from(e.target.files); setGalleryImageFiles(files); setGalleryImageFile(files[0] || null); }}
                                    className="w-full border-2 border-dashed rounded-xl p-2.5 bg-slate-50" />
                                {galleryImageFiles.length > 0 && (
                                    <p className="text-xs font-black text-blue-600 mt-1">{galleryImageFiles.length} image(s) selected</p>
                                )}
                                {galleryFormData.media_url && galleryImageFiles.length === 0 && (
                                    <img src={galleryFormData.media_url} alt="" className="w-full h-28 object-cover rounded-xl mt-2 border" />
                                )}
                            </div>
                        ) : (
                            <div>
                                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Video URL</label>
                                <input type="text" required placeholder="https://youtube.com/..."
                                    className="w-full border-2 border-slate-100 rounded-xl p-2.5 bg-slate-50 font-bold"
                                    value={galleryFormData.media_url}
                                    onChange={(e) => setGalleryFormData({ ...galleryFormData, media_url: e.target.value })} />
                            </div>
                        )}

                        <div className="flex gap-3 pt-2 sticky bottom-0 bg-white pb-1">
                            <button type="button" onClick={handleCloseModal} className="flex-1 py-3 font-black rounded-xl bg-slate-100 uppercase text-xs">Cancel</button>
                            <button type="submit" disabled={isUploadingGallery} className="flex-[2] bg-[#001a66] text-white py-3 font-black rounded-xl uppercase text-xs disabled:opacity-50">
                                {isUploadingGallery ? (galleryUploadProgress || 'Uploading...') : isEditing ? 'Update Gallery' : 'Save Gallery'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            )}

            {showPasswordModal && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                    <div className="p-8 border-b flex justify-between items-center">
                        <h3 className="text-2xl font-black">Change Password</h3>
                        <button onClick={() => setShowPasswordModal(false)} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button>
                    </div>
                    <form onSubmit={handleChangePassword} className="p-8 space-y-5">
                        <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Current Password</label>
                        <input type="password" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={passwordFormData.currentPassword} onChange={(e) => setPasswordFormData({ ...passwordFormData, currentPassword: e.target.value })} /></div>
                        <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">New Password (min 8)</label>
                        <input type="password" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={passwordFormData.newPassword} onChange={(e) => setPasswordFormData({ ...passwordFormData, newPassword: e.target.value })} /></div>
                        <div><label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Confirm New Password</label>
                        <input type="password" required className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={passwordFormData.confirmPassword} onChange={(e) => setPasswordFormData({ ...passwordFormData, confirmPassword: e.target.value })} /></div>
                        <div className="flex gap-4 pt-2">
                            <button type="button" onClick={() => setShowPasswordModal(false)} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button>
                            <button type="submit" disabled={isChangingPassword} className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs disabled:opacity-50">{isChangingPassword ? 'Changing...' : 'Change Password'}</button>
                        </div>
                    </form>
                </div>
            </div>
            )}


            {showCoeCircularsModal && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                    <div className="p-8 border-b flex justify-between items-center">
                        <h3 className="text-2xl font-black">{isEditing ? 'Edit COE Entry' : 'New COE Entry'}</h3>
                        <button onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button>
                    </div>
                    <form onSubmit={handleSaveCoeCirculars} className="p-8 space-y-6">
                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Category</label>
                            <select className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={coeCircularsFormData.category} onChange={(e) => setCoeCircularsFormData({ ...coeCircularsFormData, category: e.target.value })}>
                                <option value="Circulars & Notifications">Circulars & Notifications</option>
                                <option value="Exam Time Table">Exam Time Table</option>
                            </select>
                        </div>
                                                <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Academic Term</label>
                            {!useCustomCoeTerm ? (
                                <select className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={coeCircularsFormData.academic_term || ''} onChange={(e) => {
                                    if (e.target.value === '__custom__') { setUseCustomCoeTerm(true); setCustomCoeTerm(''); }
                                    else setCoeCircularsFormData({ ...coeCircularsFormData, academic_term: e.target.value });
                                }}>
                                    <option value="">Select Academic Term</option>
                                    {[...new Set(coeCircularsData.filter(i => i.category === coeCircularsFormData.category && i.academic_term).map(i => i.academic_term))].map(term => (
                                        <option key={term} value={term}>{term}</option>
                                    ))}
                                    <option value="__custom__">+ New Academic Term...</option>
                                </select>
                            ) : (
                                <div className="flex gap-2">
                                    <input type="text" required placeholder="e.g. Odd Semester 2026-27" className="flex-1 border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={customCoeTerm} onChange={(e) => setCustomCoeTerm(e.target.value)} />
                                    <button type="button" onClick={() => setUseCustomCoeTerm(false)} className="px-4 rounded-2xl bg-slate-100 font-black text-xs uppercase">List</button>
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Title *</label>
                            <input type="text" required placeholder="Enter title" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={coeCircularsFormData.title} onChange={(e) => setCoeCircularsFormData({ ...coeCircularsFormData, title: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">File Upload (PDF)</label>
                            <input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => setCoeCircularsFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" />
                            {coeCircularsFormData.file_url && coeCircularsFormData.file_url !== '#' && <p className="text-xs text-blue-600 mt-1 truncate">{coeCircularsFormData.file_url}</p>}
                        </div>
                        <div className="flex gap-4 pt-4">
                            <button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button>
                            <button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Entry</button>
                        </div>
                    </form>
                </div>
            </div>
            )}
            {showDeptModal && (
<div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-start justify-center p-4 overflow-y-auto">
<div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-4 overflow-hidden">
<div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
<h3 className="text-2xl font-black">{isEditing ? 'Edit Department' : 'New Department'}</h3>
<button type="button" onClick={handleCloseModal} className="w-10 h-10 rounded-full hover:bg-slate-200 text-2xl">&times;</button>
</div>

<form onSubmit={handleSaveDept} className="p-6 space-y-5">
<div className="grid grid-cols-2 gap-4">
<div><label className="block text-xs font-black uppercase mb-2">Dept Slug *</label>
<input required placeholder="cse" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={deptFormData.dept_slug} onChange={e=>updateDeptField('dept_slug',e.target.value)} /></div>
<div><label className="block text-xs font-black uppercase mb-2">Dept Name *</label>
<input required placeholder="Computer Science & Engineering" className="w-full border-2 border-slate-100 rounded-2xl p-3.5 bg-slate-50 font-bold" value={deptFormData.dept_name} onChange={e=>updateDeptField('dept_name',e.target.value)} /></div>
</div>

<div><label className="block text-xs font-black uppercase mb-2">Banner Image</label>
<input type="file" accept="image/*" onChange={e=>setDeptBannerFile(e.target.files[0])} className="w-full border-2 border-dashed rounded-2xl p-3 bg-slate-50" />
{deptFormData.banner_image && <p className="text-xs text-blue-600 truncate mt-1">{deptFormData.banner_image}</p>}</div>

<div><label className="block text-xs font-black uppercase mb-2">Courses</label>
<div className="flex gap-2"><input className="flex-1 border-2 border-slate-100 rounded-2xl p-3 bg-slate-50 font-bold" value={newCourse} onChange={e=>setNewCourse(e.target.value)} placeholder="B.E., Computer Science & Engineering" />
<button type="button" onClick={()=>addToDeptArray('courses',newCourse,()=>setNewCourse(''))} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button></div>
{(deptFormData.courses||[]).map((c,i)=>(<div key={i} className="flex justify-between bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm"><span>{c}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('courses',i,c,setNewCourse)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('courses',i)} className="text-red-600">Delete</button></span> </div>))}
</div>

<div><label className="block text-xs font-black uppercase mb-2">Introduction</label>
<textarea rows="5" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold" value={deptFormData.introduction||''} onChange={e=>updateDeptField('introduction',e.target.value)} /></div>

<div><label className="block text-xs font-black uppercase mb-2">Vision</label>
<textarea rows="3" className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 font-bold" value={deptFormData.vision||''} onChange={e=>updateDeptField('vision',e.target.value)} /></div>

<div><label className="block text-xs font-black uppercase mb-2">Mission</label>
<div className="flex gap-2"><input className="flex-1 border-2 border-slate-100 rounded-2xl p-3 bg-slate-50 font-bold" value={newMission} onChange={e=>setNewMission(e.target.value)} />
<button type="button" onClick={()=>addToDeptArray('mission',newMission,()=>setNewMission(''))} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button></div>
{(deptFormData.mission||[]).map((c,i)=>(<div key={i} className="flex justify-between bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm"><span>{c}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('mission',i,c,setNewMission)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('mission',i)} className="text-red-600">Delete</button></span></div>))}
</div>

<div className="flex gap-2 flex-wrap">
{[
  { id: 'highlights', label: 'Highlights' },
  { id: 'curriculum', label: 'Curriculum & Syllabus' },
  { id: 'peo_pso_po', label: "PEO's, PSO's & PO's" },
  { id: 'faculty', label: 'Faculty' },
  { id: 'infrastructure', label: 'Facilities' },
  { id: 'activities', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
].map(t=>(
<button key={t.id} type="button" onClick={()=>{setDeptEdit(null);setDeptModalTab(t.id);}} className={`px-4 py-2 rounded-xl font-black text-xs uppercase ${deptModalTab===t.id?'bg-[#001a66] text-white':'bg-slate-100'}`}>{t.label}</button>))}
</div>

{deptModalTab==='curriculum' && <div>
<div className="flex gap-2"><input placeholder="Curriculum name" className="flex-1 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newCurriculum.name} onChange={e=>setNewCurriculum({...newCurriculum,name:e.target.value})} />
<input type="file" className="flex-1 border-2 border-dashed rounded-2xl p-3 bg-slate-50" onChange={async e=>{const f=e.target.files[0]; if(f) await handleUploadDeptFile(f,url=>setNewCurriculum(prev=>({...prev,file_url:url})));}} />
<button type="button" onClick={()=>addToDeptArray('curriculum',newCurriculum,()=>setNewCurriculum({name:'',file_url:'#'}))} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button></div>
{(deptFormData.curriculum||[]).map((c,i)=>(<div key={i} className="flex justify-between bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm"><span>{c.name} - {c.file_url}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('curriculum',i,c,setNewCurriculum)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('curriculum',i)} className="text-red-600">Delete</button></span></div>))}
</div>}

{deptModalTab==='highlights' && <div>
<div className="flex gap-2"><input placeholder="Label" className="flex-1 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newHighlight.label} onChange={e=>setNewHighlight({...newHighlight,label:e.target.value})} />
<input placeholder="Value" className="flex-1 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newHighlight.value} onChange={e=>setNewHighlight({...newHighlight,value:e.target.value})} />
<button type="button" onClick={()=>addToDeptArray('highlights',newHighlight,()=>setNewHighlight({label:'',value:''}))} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button></div>
{(deptFormData.highlights||[]).map((c,i)=>(<div key={i} className="flex justify-between bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm"><span>{c.label}: {c.value}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('highlights',i,c,setNewHighlight)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('highlights',i)} className="text-red-600">Delete</button></span></div>))}
</div>}

{deptModalTab==='peo_pso_po' && <div>
<div className="flex gap-2"><select className="border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newPeo.type} onChange={e=>setNewPeo({...newPeo,type:e.target.value})}><option>PEO</option><option>PSO</option><option>PO</option></select>
<input placeholder="Code" className="w-28 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newPeo.code} onChange={e=>setNewPeo({...newPeo,code:e.target.value})} />
<input placeholder="Statement" className="flex-1 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newPeo.statement} onChange={e=>setNewPeo({...newPeo,statement:e.target.value})} />
<button type="button" onClick={()=>addToDeptArray('peo_pso_po',newPeo,()=>setNewPeo({type:'PEO',code:'',statement:''}))} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button></div>
{(deptFormData.peo_pso_po||[]).map((c,i)=>(<div key={i} className="flex justify-between bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm"><span>{c.type} {c.code}: {c.statement}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('peo_pso_po',i,c,setNewPeo)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('peo_pso_po',i)} className="text-red-600">Delete</button></span></div>))}
</div>}


{deptModalTab==='faculty' && <div>
<div className="flex gap-2 flex-wrap">
<input placeholder="Faculty name *" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newFaculty.name} onChange={e=>setNewFaculty({...newFaculty,name:e.target.value})} />
<input placeholder="Designation" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newFaculty.designation} onChange={e=>setNewFaculty({...newFaculty,designation:e.target.value})} />
<input placeholder="Qualification" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newFaculty.qualification} onChange={e=>setNewFaculty({...newFaculty,qualification:e.target.value})} />
<input placeholder="Specialization" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newFaculty.specialization} onChange={e=>setNewFaculty({...newFaculty,specialization:e.target.value})} />
<input type="file" accept="image/*" className="flex-1 min-w- border-2 border-dashed rounded-2xl p-3 bg-slate-50" onChange={e=>setFacultyImageFile(e.target.files[0])} />
<button type="button" onClick={async()=>{
  if(!newFaculty.name.trim()){alert('Enter faculty name');return;}
  let img=newFaculty.image_url;
  if(facultyImageFile){ await handleUploadDeptFile(facultyImageFile,url=>{img=url;}); }
  addToDeptArray('faculty',{...newFaculty,image_url:img},()=>{setNewFaculty({name:'',designation:'',qualification:'',specialization:'',image_url:'/default-avatar.png'});setFacultyImageFile(null);});
}} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button>
</div>
<p className="text-xs font-bold text-slate-400 mt-2">Add click pannitu, keezha Save Department click pannanum. Appo dhaan website la varum.</p>
{(deptFormData.faculty||[]).map((c,i)=>(<div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm">{(c.image_url||c.photo) && <img src={c.image_url||c.photo} alt="" className="w-14 h-14 object-cover rounded-xl mr-3" />}<span className="flex-1">{c.name} {c.designation?'- '+c.designation:''} {c.qualification?'• '+c.qualification:''} {c.specialization?'• '+c.specialization:''}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('faculty',i,{name:c.name||'',designation:c.designation||'',qualification:c.qualification||'',specialization:c.specialization||'',image_url:c.image_url||c.photo||'/default-avatar.png'},setNewFaculty)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('faculty',i)} className="text-red-600">Delete</button></span></div>))}
</div>}



{deptModalTab==='infrastructure' && <div>
<div className="flex gap-2 flex-wrap">
<input placeholder="Facility name" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newInfra.name} onChange={e=>setNewInfra({...newInfra,name:e.target.value})} />
<input placeholder="Description" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newInfra.description} onChange={e=>setNewInfra({...newInfra,description:e.target.value})} />
<input type="file" accept="image/*" className="flex-1 min-w- border-2 border-dashed rounded-2xl p-3 bg-slate-50" onChange={e=>setInfraImageFile(e.target.files[0])} />
<button type="button" onClick={async()=>{
  if(!newInfra.name.trim()){alert('Enter facility name');return;}
  let img=newInfra.image_url;
  if(infraImageFile){ await handleUploadDeptFile(infraImageFile,url=>{img=url;}); }
  addToDeptArray('infrastructure',{...newInfra,image_url:img},()=>{setNewInfra({name:'',description:'',image_url:''});setInfraImageFile(null);});
}} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button>
</div>
{(deptFormData.infrastructure||[]).map((c,i)=>(<div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm">{c.image_url && <img src={c.image_url} alt="" className="w-16 h-12 object-cover rounded-lg mr-3" />}<span className="flex-1">{c.name} {c.description?'- '+c.description:''}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('infrastructure',i,c,setNewInfra)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('infrastructure',i)} className="text-red-600">Delete</button></span></div>))}
</div>}

{deptModalTab==='activities' && <div>
<div className="flex gap-2 flex-wrap">
<input placeholder="Event title" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newActivity.title} onChange={e=>setNewActivity({...newActivity,title:e.target.value})} />
<input placeholder="Date" className="w-36 border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newActivity.date} onChange={e=>setNewActivity({...newActivity,date:e.target.value})} />
<input placeholder="Description" className="flex-1 min-w- border-2 rounded-2xl p-3 bg-slate-50 font-bold" value={newActivity.description} onChange={e=>setNewActivity({...newActivity,description:e.target.value})} />
<input type="file" accept="image/*" className="flex-1 min-w- border-2 border-dashed rounded-2xl p-3 bg-slate-50" onChange={e=>setActivityImageFile(e.target.files[0])} />
<button type="button" onClick={async()=>{
  if(!newActivity.title.trim()){alert('Enter event title');return;}
  let img=newActivity.image_url;
  if(activityImageFile){ await handleUploadDeptFile(activityImageFile,url=>{img=url;}); }
  addToDeptArray('activities',{...newActivity,image_url:img},()=>{setNewActivity({title:'',date:'',description:'',image_url:''});setActivityImageFile(null);});
}} className="px-5 bg-[#001a66] text-white rounded-2xl font-black">Add</button>
</div>
{(deptFormData.activities||[]).map((c,i)=>(<div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mt-2 font-bold text-sm">{c.image_url && <img src={c.image_url} alt="" className="w-16 h-12 object-cover rounded-lg mr-3" />}<span className="flex-1">{c.title} {c.date?'- '+c.date:''}</span><span className="flex gap-3"><button type="button" onClick={()=>startDeptEdit('activities',i,c,setNewActivity)} className="text-blue-600">Edit</button><button type="button" onClick={()=>removeFromDeptArray('activities',i)} className="text-red-600">Delete</button></span></div>))}
</div>}

{deptModalTab==='gallery' && <div>
<div className="flex gap-2">
<input type="file" accept="image/*" multiple className="flex-1 border-2 border-dashed rounded-2xl p-3 bg-slate-50" onChange={e=>setDeptGalleryFiles(Array.from(e.target.files))} />
<button type="button" disabled={isUploadingDeptGallery} onClick={async()=>{
  if(!deptGalleryFiles.length){alert('Select image(s)');return;}
  setIsUploadingDeptGallery(true);
  for(const f of deptGalleryFiles){
    await handleUploadDeptFile(f,url=>{
      setDeptFormData(prev=>({...prev,gallery:[...(prev.gallery||[]),{image_url:url}]}));
    });
  }
  setDeptGalleryFiles([]); setIsUploadingDeptGallery(false);
}} className="px-5 bg-[#001a66] text-white rounded-2xl font-black disabled:opacity-50">{isUploadingDeptGallery?'Uploading...':'Add'}</button>
</div>
{deptGalleryFiles.length>0 && <p className="text-xs font-black text-blue-600 mt-2">{deptGalleryFiles.length} image(s) selected</p>}
<div className="grid grid-cols-4 gap-3 mt-3">
{(Array.isArray(deptFormData.gallery)?deptFormData.gallery:[]).map((c,i)=>{const src=typeof c==='string'?c:(c.image_url||c.media_url||c.url);return(<div key={i} className="bg-slate-50 p-2 rounded-xl">{src && <img src={src} alt="" className="w-full h-24 object-cover rounded-lg" />}<div className="flex gap-3 mt-2"><label className="text-blue-600 font-black text-xs cursor-pointer">Replace<input type="file" accept="image/*" className="hidden" onChange={async e=>{const f=e.target.files[0]; if(f) await handleUploadDeptFile(f,url=>setDeptFormData(prev=>{const g=[...(prev.gallery||[])]; g[i]={image_url:url}; return {...prev,gallery:g};}));}} /></label><button type="button" onClick={()=>removeFromDeptArray('gallery',i)} className="text-red-600 font-black text-xs">Delete</button></div></div>);})}
</div>
</div>}

<div className="flex gap-4 pt-2 sticky bottom-0 bg-white pb-2">
<button type="button" onClick={handleCloseModal} className="flex-1 py-4 font-black rounded-2xl bg-slate-100 uppercase text-xs">Cancel</button>
<button type="submit" className="flex-[2] bg-[#001a66] text-white py-4 font-black rounded-2xl uppercase text-xs">Save Department</button>
</div>
</form>
</div>
</div>
)}
            {/* NOTE: Dept / COE / Gallery modals are unchanged from your original file — keep them as they were. If you replaced the whole file with this version, re-add those 3 modals from your backup file before saving. */}
        </div>
    );
};
export default AdminDashboard;