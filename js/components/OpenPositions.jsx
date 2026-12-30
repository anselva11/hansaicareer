import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Clock,
  Briefcase,
  ArrowRight,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { DEPARTMENTS, JOBS } from '../data/careerData';
import { fadeUp, viewportOnce, EASE_CORPORATE } from '../utils/motion';

export default function OpenPositions({
  searchQuery,
  setSearchQuery,
  selectedDepartment,
  setSelectedDepartment,
  selectedLocation,
  setSelectedLocation,
  selectedType,
  setSelectedType,
  selectedExperience,
  setSelectedExperience,
  onResetFilters,
  onSelectJob,
}) {
  const locations = useMemo(
    () => Array.from(new Set(JOBS.map((j) => j.location))),
    []
  );
  const employmentTypes = useMemo(
    () => Array.from(new Set(JOBS.map((j) => j.employmentType))),
    []
  );
  const experienceLevels = useMemo(
    () => Array.from(new Set(JOBS.map((j) => j.experience))),
    []
  );

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);

      const matchesDept =
        selectedDepartment === 'All' || job.department === selectedDepartment;
      const matchesLocation =
        selectedLocation === 'All' || job.location === selectedLocation;
      const matchesType =
        selectedType === 'All' || job.employmentType === selectedType;
      const matchesExp =
        selectedExperience === 'All' || job.experience === selectedExperience;

      return (
        matchesQuery &&
        matchesDept &&
        matchesLocation &&
        matchesType &&
        matchesExp
      );
    });
  }, [
    searchQuery,
    selectedDepartment,
    selectedLocation,
    selectedType,
    selectedExperience,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedDepartment !== 'All' ||
    selectedLocation !== 'All' ||
    selectedType !== 'All' ||
    selectedExperience !== 'All';

  return (
    <section id="open-positions" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
              Current Opportunities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
              Open Positions
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Find your next role across our commercial, maritime operations, and
              corporate teams.
            </p>
          </div>

          <div className="text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg self-start md:self-auto">
            Showing{' '}
            <span className="font-bold text-[#0A244D]">{filteredJobs.length}</span>{' '}
            of <span className="font-semibold text-slate-800">{JOBS.length}</span>{' '}
            openings
          </div>
        </motion.div>

        {/* Search & Filter Panel */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:p-6 mb-10 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.04)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <label htmlFor="job-search" className="sr-only">
                Search jobs, departments, or keywords
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="job-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs, departments, or keywords"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-all"
              />
            </div>

            {/* Department Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-department" className="sr-only">
                Filter by Department
              </label>
              <select
                id="filter-department"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-all"
              >
                <option value="All">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.id}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-location" className="sr-only">
                Filter by Location
              </label>
              <select
                id="filter-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-all"
              >
                <option value="All">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Employment Type Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-type" className="sr-only">
                Filter by Employment Type
              </label>
              <select
                id="filter-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-all"
              >
                <option value="All">Employment Type</option>
                {employmentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience Level Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-experience" className="sr-only">
                Filter by Experience Level
              </label>
              <select
                id="filter-experience"
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-all"
              >
                <option value="All">Experience Level</option>
                {experienceLevels.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters Bar */}
          {hasActiveFilters && (
            <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Active Filters:
                </span>
                {selectedDepartment !== 'All' && (
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-medium text-[#0A244D]">
                    {selectedDepartment}
                  </span>
                )}
                {selectedLocation !== 'All' && (
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-medium text-[#0A244D]">
                    {selectedLocation}
                  </span>
                )}
                {selectedType !== 'All' && (
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-medium text-[#0A244D]">
                    {selectedType}
                  </span>
                )}
                {selectedExperience !== 'All' && (
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-medium text-[#0A244D]">
                    {selectedExperience}
                  </span>
                )}
                {searchQuery.trim() !== '' && (
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-medium text-[#0A244D]">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#0A244D] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          )}
        </motion.div>

        {/* Job Cards Grid */}
        {filteredJobs.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredJobs.map((job) => (
                <motion.article
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE_CORPORATE }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.22, ease: EASE_CORPORATE },
                  }}
                  className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.06)] hover:shadow-[0_16px_32px_-12px_rgba(10,36,77,0.13)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-blue-100">
                        {job.department}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {job.employmentType}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.35rem] font-bold text-[#0A244D] group-hover:text-[#1D4ED8] transition-colors">
                      {job.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="w-4 h-4 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock
                          className="w-4 h-4 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                        {job.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase
                          className="w-4 h-4 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                        Experience: {job.experience}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-400">
                      Hansai Shipping Line
                    </span>
                    <motion.button
                      type="button"
                      onClick={() => onSelectJob(job)}
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A244D] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      View Position
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center bg-slate-50 border border-slate-200 rounded-2xl py-14 px-6"
          >
            <p className="font-display text-lg font-bold text-[#0A244D]">
              No matching positions found
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Try adjusting your search keywords or clearing some filters to view all
              available career opportunities at Hansai Shipping Line.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A244D] hover:bg-[#11356B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Show All Open Positions
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
