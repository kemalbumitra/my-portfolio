"use client"
import { use } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { myProjects } from '../../data/projects';
import Link from 'next/link';
import Image from 'next/image';

export default function ProjectDetail({ params }) {
  const { slug } = use(params);
  
  // Progress bar untuk membaca halaman
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const projectIndex = myProjects.findIndex((p) => p.slug === slug);
  const project = myProjects[projectIndex];

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold">Project Not Found</h1>
        <Link href="/" className="mt-6 px-6 py-2 bg-blue-600 rounded-full">
          Back to Home
        </Link>
      </div>
    );
  }

  const nextProject = myProjects[(projectIndex + 1) % myProjects.length];
  const shareText = encodeURIComponent(`Lihat aset pixel art ${project.title} karya Kemal Bumitra P.!`);
  const baseAppUrl = "https://kemal-bumitra-portfolio.vercel.app";
  const shareUrl = encodeURIComponent(`${baseAppUrl}/professional/${project.slug}`);

  // Varians untuk animasi berurutan (stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <motion.main 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-[#0f172a] text-white"
    >
      {/* 0. SCROLL PROGRESS BAR */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50" style={{ scaleX }} />

      {/* 1. NAVIGASI */}
      <nav className="p-6 max-w-6xl mx-auto">
        <Link href="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
          <motion.span whileHover={{ x: -5 }}>←</motion.span> Back to Portfolio
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* 2. HEADER */}
        <motion.div variants={itemVariants}>
          <span className="text-blue-500 font-bold uppercase tracking-widest text-xs px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
            {project.tag}
          </span>
          <h1 className="text-4xl md:text-7xl font-bold mt-4 mb-10 tracking-tighter text-white leading-[1.1]">
            {project.title}
          </h1>
        </motion.div>
        
        {/* PREVIEW UTAMA */}
        <motion.div 
          variants={itemVariants}
          className="aspect-video relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)]"
        >
          {project.videoID ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${project.videoID}?autoplay=0&rel=0`}
              title="Project Trailer"
              allowFullScreen
            ></iframe>
          ) : (
            <Image 
              src={project.image || "/images/placeholder.png"} 
              alt={project.title}
              fill
              className="object-cover"
              unoptimized
            />
          )}
        </motion.div>

        {/* 3. INFO GRID */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-blue-400 flex items-center gap-3">
              <span className="h-px w-8 bg-blue-500/50"></span>
              About the Project
            </h2>
            <div className="text-slate-300 leading-relaxed text-lg space-y-4">
              <p className="border-l-4 border-blue-500/30 pl-6 py-2 bg-white/5 rounded-r-xl italic">
                {project.desc}
              </p>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 h-fit space-y-8 backdrop-blur-sm">
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase mb-2 tracking-widest">Role</h3>
              <p className="text-xl font-semibold text-white">Game Artist</p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 tracking-widest">Software Tools</h3>
              <div className="flex flex-wrap gap-2">
                {project.tools?.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-500/5 border border-white/10 rounded-lg text-xs text-slate-300 hover:border-blue-500/50 transition-colors">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {project.downloadUrl && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pt-6 border-t border-white/10">
                <a 
                  href={project.downloadUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/20"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Download Game
                </a>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 4. ASSET GALLERY */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-24 pt-16 border-t border-white/5">
            <h2 className="text-3xl font-bold mb-10 text-white">Asset Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map((img, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -10 }}
                  className="group relative aspect-video bg-slate-800/20 rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-500"
                >
                  <Image
                    src={img}
                    alt={`${project.title} gallery ${index}`}
                    fill
                    unoptimized
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-700"
                    style={{ imageRendering: 'pixelated' }}
                  />
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 5. NEXT PROJECT NAVIGATION */}
        <motion.div variants={itemVariants} className="mt-32 pt-16 border-t border-white/5">
          <Link href={`/professional/${nextProject.slug}`} className="group block text-center">
            <span className="text-slate-500 text-sm uppercase tracking-[0.3em] font-bold">Up Next Project</span>
            <div className="overflow-hidden mt-4">
              <h2 className="text-3xl md:text-6xl font-bold text-white group-hover:text-blue-400 transition-all duration-500 transform group-hover:-translate-y-2">
                {nextProject.title} 
                <span className="inline-block transition-transform group-hover:translate-x-6 ml-4">→</span>
              </h2>
            </div>
          </Link>
        </motion.div>

        {/* 6. SOCIAL SHARE */}
        <motion.div variants={itemVariants} className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-slate-500 text-sm font-medium tracking-wide">SHARE THIS WORK</div>
          <div className="flex gap-4">
            <ShareButton href={`https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`} label="Twitter" color="hover:bg-blue-400" />
            <ShareButton href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} label="LinkedIn" color="hover:bg-blue-700" />
          </div>
        </motion.div>
      </div>
      
      <footer className="py-12 text-center text-slate-600 text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Kemal Bumitra P. • Crafted for the Game Industry
      </footer>
    </motion.main>
  );
}

// Komponen Kecil untuk Share Button agar rapi
function ShareButton({ href, label, color }) {
  return (
    <a 
      href={href} 
      target="_blank" rel="noopener noreferrer"
      className={`px-6 py-2 bg-white/5 ${color} hover:text-white rounded-full transition-all text-xs font-bold border border-white/10 uppercase tracking-widest`}
    >
      {label}
    </a>
  );
}