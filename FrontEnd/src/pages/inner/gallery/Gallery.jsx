import { API_URL } from "../../../utils/api";
import React, { useState, useEffect } from "react";

// Fallback images in case server is loading/empty
const fallbackGallery = [
  { id: 101, category: "AECOFEST 2026", media_type: "photo", media_url: "/uploads/lighting_lamp_event.png" },
  { id: 102, category: "AECOFEST 2026", media_type: "photo", media_url: "/uploads/college_award_ceremony.png" },
  { id: 103, category: "AECOFEST 2026", media_type: "video", media_url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 104, category: "Achievers Day 2026", media_type: "photo", media_url: "/uploads/college_award_ceremony.png" },
  { id: 105, category: "Sports Day 2026", media_type: "photo", media_url: "/uploads/college_sports_day.png" },
  { id: 106, category: "Project Expo 2026", media_type: "photo", media_url: "/uploads/project_expo_presentation.png" },
  { id: 107, category: "Women's Day 2026", media_type: "photo", media_url: "/uploads/lighting_lamp_event.png" },
  { id: 108, category: "Republic Day 2026", media_type: "photo", media_url: "/uploads/college_sports_day.png" },
  { id: 109, category: "Alumni Meet 2026", media_type: "photo", media_url: "/uploads/college_award_ceremony.png" },
  { id: 110, category: "Freshers Day 2025", media_type: "photo", media_url: "/uploads/lighting_lamp_event.png" },
  { id: 111, category: "Graduation Day 2025", media_type: "photo", media_url: "/uploads/college_graduation_day.png" },
  { id: 112, category: "CREATOR 25", media_type: "photo", media_url: "/uploads/project_expo_presentation.png" }
];

const categories = [
  "AECOFEST 2026",
  "Achievers Day 2026",
  "Sports Day 2026",
  "Project Expo 2026",
  "Women's Day 2026",
  "Republic Day 2026",
  "Alumni Meet 2026",
  "Freshers Day 2025",
  "Graduation Day 2025",
  "CREATOR 25"
];

const Gallery = () => {
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("");
  const [activeType, setActiveType] = useState("photo"); // 'photo' or 'video'
  const [selectedImage, setSelectedImage] = useState(null); // Lightbox state
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_URL}/api/gallery`);
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          setMediaItems(json.data);
          const firstCat = json.data[0]?.category;
          if (firstCat) {
            setActiveCategory(firstCat);
          }
        } else {
          setMediaItems(fallbackGallery);
          if (fallbackGallery.length > 0) {
            setActiveCategory(fallbackGallery[0].category);
          }
        }
      } catch (err) {
        console.error("Error fetching gallery:", err);
        setMediaItems(fallbackGallery);
        if (fallbackGallery.length > 0) {
          setActiveCategory(fallbackGallery[0].category);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Filter items based on active category and active media type
  const filteredItems = mediaItems.filter(
    (item) =>
      item.category.toLowerCase() === (activeCategory || "").toLowerCase() &&
      item.media_type.toLowerCase() === activeType.toLowerCase()
  );

  useEffect(() => {
    setCarouselIndex(0);
  }, [activeCategory, activeType]);

  useEffect(() => {
    if (activeType === "photo" && filteredItems.length > 1) {
      const interval = setInterval(() => {
        setCarouselIndex((prevIndex) => (prevIndex + 1) % filteredItems.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [activeCategory, activeType, filteredItems.length]);

  // Dynamic categories list extracted directly from existing media items
  const allCategories = Array.from(
    new Set(mediaItems.map((item) => item.category))
  );

  // Helper to format video URL for embed
  const getEmbedUrl = (url) => {
    if (!url) return "";
    // If it's already an embed link
    if (url.includes("embed")) return url;
    // Extract youtube ID
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return url; // fallback
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      {/* Page Title */}
      <h1 className="text-center text-4xl font-extrabold text-slate-900 tracking-tight mb-12">
        Gallery
      </h1>

      {/* Main Grid: Sidebar + Gallery Content */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Side: Sidebar Categories */}
        <div className="w-full lg:w-80 flex-shrink-0 bg-[#001a66] rounded-2xl overflow-hidden shadow-lg border border-[#00144d]">
          {/* Header */}
          <div className="bg-[#fcae1e] px-6 py-4 text-center">
            <h2 className="text-lg font-black text-slate-950 uppercase tracking-wider">
              Gallery Categories
            </h2>
          </div>
          {/* Categories List */}
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible divide-x lg:divide-x-0 lg:divide-y divide-[#0b277d]">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-6 py-3.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap lg:whitespace-normal ${
                  activeCategory.toLowerCase() === cat.toLowerCase()
                    ? "bg-[#1c3d99] text-white border-l-4 border-[#fcae1e] pl-5"
                    : "text-slate-200 hover:bg-[#06206d] hover:text-white border-l-4 border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Media Display */}
        <div className="flex-grow w-full">
          {/* Header Row: Category Title + Photos/Videos Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-8">
            <h3 className="flex items-center text-2xl font-extrabold text-slate-900">
              <span className="inline-block w-1.5 h-7 bg-red-600 rounded-full mr-3"></span>
              {activeCategory}
            </h3>

            {/* Toggle Switcher */}
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button
                onClick={() => setActiveType("photo")}
                className={`rounded-md px-5 py-2 text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                  activeType === "photo"
                    ? "bg-[#001a66] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Photos
              </button>
              <button
                onClick={() => setActiveType("video")}
                className={`rounded-md px-5 py-2 text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                  activeType === "video"
                    ? "bg-[#001a66] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Videos
              </button>
            </div>
          </div>

          {/* Grid Content */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-4/3 bg-slate-100 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-slate-500 font-medium text-lg">No {activeType}s uploaded for this category yet.</p>
            </div>
          ) : activeType === "photo" ? (
            /* Photos Carousel & Card Grid Layout */
            <div className="space-y-8 animate-in fade-in duration-300">
              {filteredItems.length > 0 && (
                <div className="relative w-full max-w-4xl mx-auto h-[300px] sm:h-[450px] rounded-[16px] overflow-hidden shadow-md group bg-slate-900 border border-slate-200">
                  {filteredItems.map((item, idx) => {
                    const isCurrent = idx === carouselIndex;
                    return (
                      <div 
                        key={item.id} 
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                      >
                        <img 
                          src={item.media_url} 
                          alt={item.category}
                          className="w-full h-full object-cover cursor-pointer hover:scale-102 transition-transform duration-500"
                          onClick={() => setSelectedImage(item.media_url)}
                        />
                        {/* Caption Overlay */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white z-20 flex flex-col justify-end">
                          <h4 className="text-base sm:text-xl font-black mb-1.5 uppercase tracking-wide drop-shadow-md">{item.category}</h4>
                        </div>
                      </div>
                    );
                  })}

                  {/* Left Arrow */}
                  {filteredItems.length > 1 && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCarouselIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-2.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                      </svg>
                    </button>
                  )}

                  {/* Right Arrow */}
                  {filteredItems.length > 1 && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCarouselIndex((prev) => (prev + 1) % filteredItems.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-2.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  )}

                  {/* Dots Indicator */}
                  {filteredItems.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                      {filteredItems.map((_, idx) => (
                        <button 
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCarouselIndex(idx);
                          }}
                          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${idx === carouselIndex ? 'bg-white w-6 shadow-md' : 'bg-white/50 hover:bg-white/80'}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Thumbnail Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedImage(item.media_url)}
                    className="bg-white border border-slate-200 rounded-[16px] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col group hover:-translate-y-1"
                  >
                    <div className="h-44 overflow-hidden border-b border-slate-100 relative">
                      <img
                        src={item.media_url}
                        alt={item.category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/course/course-ug.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-white/90 text-slate-800 px-3 py-1.5 rounded-full text-xs font-black shadow-md flex items-center gap-1.5 uppercase tracking-wide">
                          🔍 View
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs leading-snug line-clamp-2 uppercase">{item.category}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Videos Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl shadow-md border border-slate-100 bg-black aspect-video relative group"
                >
                  {item.media_url.includes("youtube.com") || item.media_url.includes("youtu.be") ? (
                    <iframe
                      src={getEmbedUrl(item.media_url)}
                      title="College Event Video"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <video
                      src={item.media_url}
                      controls
                      className="w-full h-full object-contain"
                    ></video>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox / Zoom Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-300"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-gray-300 focus:outline-none transition-colors"
            aria-label="Close modal"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] overflow-hidden rounded-xl shadow-2xl bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Zoomed View"
              className="w-auto h-auto max-w-full max-h-[85vh] object-contain block mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
