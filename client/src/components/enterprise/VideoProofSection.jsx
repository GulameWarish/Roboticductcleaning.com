import React, { useState } from 'react';
import { Play, ExternalLink, Youtube, CheckCircle2, MessageCircle } from 'lucide-react';

export const YOUTUBE_VIDEOS = [
  {
    id: 'EUlmC4Uxlpk',
    title: 'Duct Cleaning Services Introduction by Mr. Abhay Shukla',
    category: 'Leadership & Overview',
    duration: 'Overview',
    badge: 'Founder Briefing',
    desc: 'Official technical introduction by Mr. Abhay Shukla outlining Shukla Enterprises industrial duct cleaning methodology, compliance certifications, and pan-India project execution.',
  },
  {
    id: 'IMm4RUOb0as',
    title: 'Shukla Enterprises in Action: Robotic Duct Cleaning Excellence',
    category: 'Robotic Ducts',
    duration: 'Action Reel',
    badge: 'Robotic Crawler',
    desc: 'High-definition robotic crawler deploying inside HVAC shafts with motorized scrubbing heads, CCTV navigation, and negative air HEPA extraction.',
  },
  {
    id: 'ljfWzqZV_TQ',
    title: 'Advanced Robotic Technology: Ultimate Pipeline Cleaning',
    category: 'Pipelines & Chiller',
    duration: 'Pipeline Tech',
    badge: 'Hydro Jetting',
    desc: 'Cutting-edge robotic descaling and high-pressure jetting technology for municipal, industrial, and central plant pipelines.',
  },
  {
    id: 'Li_PG8nS7YE',
    title: 'Pipeline Inspection & Cleaning Solutions',
    category: 'Pipelines & Chiller',
    duration: 'CCTV Survey',
    badge: 'Pipeline Survey',
    desc: 'Diagnostic internal pipe inspection crawler identifying scale, sludge, and corrosion prior to chemical flushing and mechanical restoration.',
  },
  {
    id: 'CzXwSxNyTkk',
    title: 'After Cleaning Condition of Duct (Robotic Bare-Metal Result)',
    category: 'Robotic Ducts',
    duration: 'Bare Metal',
    badge: 'Verification',
    desc: 'Uncut internal CCTV camera footage verifying 100% bare-metal clean duct walls after robotic scrubbing and HEPA dust evacuation.',
  },
  {
    id: 'JAdjPoCxTAg',
    title: 'Stack Cleaning, Boiler Chimney Cleaning & Robotic Services',
    category: 'Stacks & Chimneys',
    duration: 'Industrial',
    badge: 'Heavy Stack',
    desc: 'Top-down mechanical winch scrubbing, heavy carbon soot remediation, and DG exhaust stack restoration.',
  },
  {
    id: 'ni0Ijif8jrI',
    title: 'Duct, DG Stack & Boiler Stack Cleaning Pan-India',
    category: 'Stacks & Chimneys',
    duration: 'Pan-India',
    badge: 'Industrial Stack',
    desc: 'Turnkey industrial stack and boiler chimney maintenance executed across refineries, power plants, and industrial manufacturing sites.',
  },
  {
    id: '712QF0bnmmY',
    title: 'Vertical Duct Cleaning & Access Port Inspection',
    category: 'Robotic Ducts',
    duration: 'Riser Duct',
    badge: 'Vertical Riser',
    desc: 'Specialized vertical shaft inspection and rotary brush remediation navigating multi-storey commercial building risers.',
  },
  {
    id: 'vZMlOxAE_kM',
    title: 'AHU Duct Cleaning & Camera Inspection in Progress',
    category: 'Robotic Ducts',
    duration: 'AHU Inspection',
    badge: 'AHU & Plenum',
    desc: 'Air Handling Unit (AHU) plenum chamber and internal duct run condition diagnostic assessment.',
  },
  {
    id: 'rR32C_7rN5s',
    title: 'Robotic Duct Cleaning Live Field Operation',
    category: 'Robotic Ducts',
    duration: 'Field Ops',
    badge: 'Live Field',
    desc: 'Live onsite deployment of robotic crawler unit with dual forward LED spotlights and pneumatic whip rotation.',
  },
  {
    id: 'lffhUHp2zCg',
    title: 'Pneumatic HVAC Duct Cleaning System in Action',
    category: 'Robotic Ducts',
    duration: 'Pneumatic',
    badge: 'Pneumatic Scrub',
    desc: 'Compressed air driven rotary whipping mechanism dislodging accumulated dust and microbial deposits from circular ductwork.',
  },
  {
    id: 'KfoJk0MBZ5w',
    title: 'Before Cleaning: Stack & Heavy Pipe Deposit Condition',
    category: 'Stacks & Chimneys',
    duration: 'Pre-Audit',
    badge: 'Before Condition',
    desc: 'Pre-cleaning internal endoscopic assessment showing thick layers of baked industrial soot and hazardous particulate buildup.',
  },
  {
    id: 'FUmVjUCis6s',
    title: 'After Condition of Industrial Stack & Heavy Pipe Clean',
    category: 'Stacks & Chimneys',
    duration: 'Post-Audit',
    badge: 'After Result',
    desc: 'Post-cleaning audit displaying bare metal interior walls free of combustible carbon residue and restored airflow draft.',
  },
];

const CATEGORIES = [
  'All Videos',
  'Robotic Ducts',
  'Pipelines & Chiller',
  'Stacks & Chimneys',
  'Leadership & Overview',
];

const VideoProofSection = () => {
  const [activeCategory, setActiveCategory] = useState('All Videos');
  const [activeVideo, setActiveVideo] = useState(YOUTUBE_VIDEOS[0]);
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);

  const filteredVideos =
    activeCategory === 'All Videos'
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === activeCategory);

  const handleSelectVideo = (video) => {
    setActiveVideo(video);
    setHasStartedPlaying(true);
  };

  return (
    <section
      id="blogs"
      className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 relative overflow-hidden border-b border-slate-200"
    >
      {/* Anchor for backward compatibility with #video-proof links */}
      <div id="video-proof" className="absolute -top-24 left-0"></div>

      {/* Subtle Engineering Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white text-slate-800 border border-slate-300 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 shadow-xs">
              <Youtube className="w-4 h-4 text-rose-600 fill-current" />
              <span>Official Video Blogs & Field Evidence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-slate-900 tracking-tight">
              Work & Field <span className="text-rose-600">Video Blogs</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Watch real internal CCTV inspection feeds, robotic crawler deployments, and bare-metal restoration results from our job sites pan-India.
            </p>
          </div>

          {/* External YouTube Channel Link (Only if user wants to open YouTube externally) */}
          <a
            href="https://www.youtube.com/@shuklaenterprises2895"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 hover:text-rose-600 border border-slate-300 hover:border-slate-400 text-xs font-bold transition shadow-xs shrink-0 self-start md:self-auto cursor-pointer"
            title="Open official channel on YouTube in new tab"
          >
            <Youtube className="w-4 h-4 text-rose-600 fill-current" />
            <span>YouTube Channel</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Video Category Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const count =
              cat === 'All Videos'
                ? YOUTUBE_VIDEOS.length
                : YOUTUBE_VIDEOS.filter((v) => v.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isActive ? 'bg-rose-800 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ==================================================
            THEATER LAYOUT: LEFT PLAYER + RIGHT SCROLLING PLAYLIST
            (Matching user reference layout exactly)
            ================================================== */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 lg:p-7 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* LEFT SIDE: Active Video Player & Metadata (lg:col-span-7 or 8) */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
              {/* 16:9 Click-to-Load YouTube Facade (Zero 3rd-party JS until user clicks Play) */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-inner">
                {hasStartedPlaying ? (
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  ></iframe>
                ) : (
                  <button
                    type="button"
                    onClick={() => setHasStartedPlaying(true)}
                    aria-label={`Play video: ${activeVideo.title}`}
                    className="group relative w-full h-full block cursor-pointer text-left"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`}
                      alt={activeVideo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors flex flex-col items-center justify-center gap-3">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-600 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-2xl shadow-rose-900/50 transition-transform group-hover:scale-110">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                      </span>
                      <span className="bg-slate-950/85 text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/15">
                        Click to Play Field Video
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Active Video Info & Scope */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="bg-rose-50 text-rose-700 border border-rose-200/80 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md uppercase">
                      {activeVideo.badge}
                    </span>
                    <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-medium px-2.5 py-0.5 rounded-md">
                      {activeVideo.category}
                    </span>
                    <span className="text-emerald-700 bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      1080p Verified
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-heading font-black text-slate-900 leading-snug">
                    {activeVideo.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {activeVideo.desc}
                  </p>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2.5 shrink-0 pt-2 sm:pt-0">
                  <a
                    href={`https://wa.me/918896921318?text=${encodeURIComponent(
                      `Hello Shukla Enterprises, I watched your video "${activeVideo.title}" and would like to enquire about similar robotic duct/pipeline cleaning.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  {/* External YouTube Link (Only when user explicitly needs to go to YouTube) */}
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 transition p-1"
                    title="Open this video in external YouTube tab"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Vertical Scrollable Video Playlist (lg:col-span-5 or 4) */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col bg-slate-50 rounded-2xl border border-slate-200 p-3 sm:p-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3 px-1">
                <div>
                  <h4 className="text-sm font-heading font-black text-slate-900">
                    Video Playlist
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Click any video to play directly here
                  </p>
                </div>
                <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-700">
                  {filteredVideos.length} Videos
                </span>
              </div>

              {/* Scrollable List Container */}
              <div className="overflow-y-auto max-h-[460px] lg:max-h-[520px] space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
                {filteredVideos.map((video) => {
                  const isCurrent = activeVideo.id === video.id;

                  return (
                    <div
                      key={video.id}
                      onClick={() => handleSelectVideo(video)}
                      className={`group p-2 rounded-xl transition cursor-pointer flex gap-3 items-center border ${
                        isCurrent
                          ? 'bg-rose-50/90 border-rose-500 shadow-xs ring-1 ring-rose-500/30'
                          : 'bg-white hover:bg-slate-100/90 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Video Thumbnail with Mini Play Indicator */}
                      <div className="relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-900 border border-slate-200">
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors"></div>

                        {/* Play Icon / Now Playing Indicator */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {isCurrent ? (
                            <div className="w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md animate-pulse">
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-black/60 group-hover:bg-rose-600 text-white flex items-center justify-center transition shadow-sm">
                              <Play className="w-3 h-3 fill-current ml-0.5" />
                            </div>
                          )}
                        </div>

                        {/* Top Badge */}
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-mono px-1 rounded">
                          HD
                        </div>
                      </div>

                      {/* Video Item Details */}
                      <div className="flex-1 min-w-0 pr-1">
                        <h4
                          className={`text-xs font-bold line-clamp-2 leading-snug transition ${
                            isCurrent
                              ? 'text-rose-700'
                              : 'text-slate-800 group-hover:text-rose-700'
                          }`}
                        >
                          {video.title}
                        </h4>

                        <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-slate-500">
                          <span className="font-semibold text-slate-600 truncate max-w-[120px]">
                            {video.category}
                          </span>
                          <span>•</span>
                          <span className="text-slate-500">
                            {video.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoProofSection;
