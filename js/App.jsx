import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyHansai from './components/WhyHansai';
import Departments from './components/Departments';
import OpenPositions from './components/OpenPositions';
import JobDetailModal from './components/JobDetailModal';
import CareerProcess from './components/CareerProcess';
import LifeAtHansai from './components/LifeAtHansai';
import EmployeeValues from './components/EmployeeValues';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { NAV_ITEMS } from './data/careerData';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Job search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');

  // Modal state
  const [selectedJob, setSelectedJob] = useState(null);

  // Track scroll for navbar appearance & back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBackToTop(y > 520);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active nav section using IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTarget = useCallback((href) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectDepartment = useCallback(
    (departmentName) => {
      setSelectedDepartment(departmentName);
      setSearchQuery('');
      setSelectedLocation('All');
      setSelectedType('All');
      setSelectedExperience('All');
      scrollToTarget('#open-positions');
    },
    [scrollToTarget]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedDepartment('All');
    setSelectedLocation('All');
    setSelectedType('All');
    setSelectedExperience('All');
  }, []);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar
          scrolled={scrolled}
          activeSection={activeSection}
          onNavigate={scrollToTarget}
        />

        <main className="flex-1">
          <Hero onNavigate={scrollToTarget} />
          <WhyHansai />
          <Departments onSelectDepartment={handleSelectDepartment} />
          <OpenPositions
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedDepartment={selectedDepartment}
            setSelectedDepartment={setSelectedDepartment}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedExperience={selectedExperience}
            setSelectedExperience={setSelectedExperience}
            onResetFilters={handleResetFilters}
            onSelectJob={setSelectedJob}
          />
          <CareerProcess />
          <LifeAtHansai />
          <EmployeeValues />
          <FAQ />
          <FinalCTA onNavigate={scrollToTarget} />
        </main>

        <Footer onNavigate={scrollToTarget} />

        <BackToTop visible={showBackToTop} onClick={handleScrollTop} />

        <JobDetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      </div>
    </MotionConfig>
  );
}
