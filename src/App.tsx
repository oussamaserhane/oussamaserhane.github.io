import { lazy, Suspense } from 'react';
import { AnalyticsTracker } from './lib/AnalyticsTracker';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import site from './data/site.json';
import type { SiteData } from './types';

const HomePage=lazy(()=>import('./pages/HomePage'));
const AboutPage=lazy(()=>import('./pages/AboutPage'));
const ResearchPage=lazy(()=>import('./pages/ResearchPage'));
const PublicationsPage=lazy(()=>import('./pages/PublicationsPage'));
const ProjectsPage=lazy(()=>import('./pages/ProjectsPage'));
const StudentProjectsPage=lazy(()=>import('./pages/StudentProjectsPage'));
const StudentProjectPage=lazy(()=>import('./pages/StudentProjectPage'));
const TeachingModulePage=lazy(()=>import('./pages/TeachingModulePage'));
const FablabPage=lazy(()=>import('./pages/FablabPage'));
const EntrepreneurshipPage=lazy(()=>import('./pages/EntrepreneurshipPage'));
const TeachingPage=lazy(()=>import('./pages/TeachingPage'));
const CVPage=lazy(()=>import('./pages/CVPage'));
const ContactPage=lazy(()=>import('./pages/ContactPage'));
const TalksPage=lazy(()=>import('./pages/TalksPage'));
const TalkPage=lazy(()=>import('./pages/TalkPage'));
const BlogPage=lazy(()=>import('./pages/BlogPage'));
const BlogPostPage=lazy(()=>import('./pages/BlogPostPage'));
const InfoPage=lazy(()=>import('./pages/InfoPage'));
const PrivacyPage=lazy(()=>import('./pages/PrivacyPage'));
const NotFoundPage=lazy(()=>import('./pages/NotFoundPage'));

export default function App(){
  const location=useLocation();
  const s=site as SiteData;
  return <>
    <Helmet>
      <title>{s.name} — Research & Innovation</title>
      <meta name="description" content={s.intro}/>
      <meta name="author" content={s.name}/>
      <meta name="theme-color" content="#ffffff"/>
      <meta property="og:title" content={`${s.name} — Research & Innovation`}/>
      <meta property="og:description" content={s.intro}/>
      <meta property="og:type" content="website"/>
      <meta name="twitter:card" content="summary_large_image"/>
    </Helmet>
    <AnalyticsTracker/>
    <Navbar/>
    <main><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.22}}><Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-20 text-slate-500">Loading…</div>}><Routes location={location}>
      <Route path="/" element={<HomePage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/research" element={<ResearchPage/>}/><Route path="/publications" element={<PublicationsPage/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="/student-projects" element={<StudentProjectsPage/>}/><Route path="/student-projects/:slug" element={<StudentProjectPage/>}/><Route path="/fablab" element={<FablabPage/>}/><Route path="/entrepreneurship" element={<EntrepreneurshipPage/>}/><Route path="/teaching" element={<TeachingPage/>}/><Route path="/teaching/:slug" element={<TeachingModulePage/>}/>
      <Route path="/cv" element={<CVPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/talks" element={<TalksPage/>}/><Route path="/talks/:slug" element={<TalkPage/>}/><Route path="/blog" element={<BlogPage/>}/><Route path="/blog/:slug" element={<BlogPostPage/>}/><Route path="/info" element={<InfoPage/>}/><Route path="/privacy" element={<PrivacyPage/>}/><Route path="*" element={<NotFoundPage/>}/>
    </Routes></Suspense></motion.div></AnimatePresence></main>
    <Footer/>
  </>;
}
