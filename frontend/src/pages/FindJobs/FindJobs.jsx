import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  Briefcase,
  Sparkles,
  TrendingUp,
  Zap,
  ChevronRight,
} from "lucide-react";

import JobCard from "../../components/JobCard/JobCard";
import jobs from "../../data/jobs";

import "./FindJobs.css";

const JOB_TYPES = ["Full Time", "Part Time", "Remote", "Internship", "Contract"];
const EXPERIENCE_LEVELS = ["Fresher", "0-2 Years", "2-5 Years", "5+ Years"];

const QUICK_CHIPS = ["Remote", "Full Time", "Fresher", "Internship"];

function FindJobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [selectedTypes, setSelectedTypes] = useState(
    searchParams.get("type") ? [searchParams.get("type")] : []
  );
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchKeyword =
        !keyword ||
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase());

      const matchLocation =
        !location || job.location.toLowerCase().includes(location.toLowerCase());

      const matchType =
        selectedTypes.length === 0 ||
        selectedTypes.some((t) => job.type.toLowerCase().includes(t.toLowerCase()));

      const matchLevel =
        selectedLevels.length === 0 ||
        selectedLevels.some((l) => {
          if (l === "Fresher") return job.experience.toLowerCase().includes("fresher");
          if (l === "0-2 Years") return job.experience.includes("0-2");
          if (l === "2-5 Years") return job.experience.includes("2-5");
          if (l === "5+ Years") return job.experience.includes("5+");
          return false;
        });

      return matchKeyword && matchLocation && matchType && matchLevel;
    });
  }, [keyword, location, selectedTypes, selectedLevels]);

  const recommendedJobs = useMemo(() => {
    const shownIds = new Set(filteredJobs.map((j) => j.id));
    const others = jobs.filter((j) => !shownIds.has(j.id));
    return (others.length >= 4 ? others : jobs).slice(0, 4);
  }, [filteredJobs]);

  const toggleType = (type) =>
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );

  const toggleLevel = (level) =>
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    setSearchParams(params);
  };

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setSelectedTypes([]);
    setSelectedLevels([]);
    setSearchParams({});
  };

  const activeFilterCount =
    selectedTypes.length + selectedLevels.length + (keyword ? 1 : 0) + (location ? 1 : 0);

  return (
    <div className="findjobs-page">
      {/* ===== Hero / Header ===== */}
      <section className="findjobs-header">
        <div className="findjobs-header-container">
          <div className="findjobs-eyebrow">
            <Zap size={14} aria-hidden="true" />
            <span>Live openings updated daily</span>
          </div>

          <h1>
            Find Your Next <span className="accent">Opportunity</span>
          </h1>
          <p>
            Browse thousands of jobs from top companies. Filter by role, location,
            and preferences to find your perfect match.
          </p>

          <form className="findjobs-search" onSubmit={handleSearch} role="search">
            <label className="findjobs-search-field">
              <Search size={18} aria-hidden="true" />
              <input
                aria-label="Job title, skill or company"
                placeholder="Job title, skill or company"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </label>
            <label className="findjobs-search-field">
              <MapPin size={18} aria-hidden="true" />
              <input
                aria-label="City or location"
                placeholder="City or location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
            <button type="submit" className="findjobs-search-btn">
              Search
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </form>

          {/* Quick chips */}
          <div className="findjobs-chips" aria-label="Quick filters">
            {QUICK_CHIPS.map((chip) => {
              const isType = JOB_TYPES.includes(chip);
              const active = isType
                ? selectedTypes.includes(chip)
                : selectedLevels.includes(chip);
              const onClick = () =>
                isType ? toggleType(chip) : toggleLevel(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  className={`chip ${active ? "active" : ""}`}
                  onClick={onClick}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Main Content ===== */}
      <section className="findjobs-main">
        <div className="findjobs-container">
          {/* Mobile Filter Toggle */}
          <button
            className="findjobs-filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            Filters
            {activeFilterCount > 0 && (
              <span className="filter-count">{activeFilterCount}</span>
            )}
          </button>

          <div className="findjobs-layout">
            {/* Left: Sidebar Filters */}
            <aside className={`findjobs-sidebar ${showFilters ? "open" : ""}`}>
              <div className="sidebar-header">
                <h2>
                  <SlidersHorizontal size={18} aria-hidden="true" />
                  Filters
                </h2>
                <button
                  className="sidebar-close"
                  onClick={() => setShowFilters(false)}
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>

              {activeFilterCount > 0 && (
                <button className="clear-filters" onClick={clearFilters}>
                  Clear all filters
                  <span className="filter-count subtle">{activeFilterCount}</span>
                </button>
              )}

              {/* Job Type */}
              <div className="filter-group">
                <h3>Job Type</h3>
                <div className="filter-options">
                  {JOB_TYPES.map((type) => (
                    <label key={type} className="filter-checkbox">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => toggleType(type)}
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="filter-group">
                <h3>Experience Level</h3>
                <div className="filter-options">
                  {EXPERIENCE_LEVELS.map((level) => (
                    <label key={level} className="filter-checkbox">
                      <input
                        type="checkbox"
                        checked={selectedLevels.includes(level)}
                        onChange={() => toggleLevel(level)}
                      />
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mini promo */}
              <div className="sidebar-promo">
                <TrendingUp size={20} aria-hidden="true" />
                <div>
                  <strong>Trending roles</strong>
                  <p>Product Design, React, Data Science</p>
                </div>
              </div>
            </aside>

            {/* Mobile overlay */}
            {showFilters && (
              <div
                className="findjobs-overlay"
                onClick={() => setShowFilters(false)}
              />
            )}

            {/* Center: Results */}
            <div className="findjobs-results">
              <div className="results-header">
                <p>
                  <strong>{filteredJobs.length}</strong>{" "}
                  {filteredJobs.length === 1 ? "job" : "jobs"} found
                </p>
                {activeFilterCount > 0 && (
                  <div className="active-pills">
                    {selectedTypes.map((t) => (
                      <button key={t} className="pill" onClick={() => toggleType(t)}>
                        {t} <X size={12} />
                      </button>
                    ))}
                    {selectedLevels.map((l) => (
                      <button key={l} className="pill" onClick={() => toggleLevel(l)}>
                        {l} <X size={12} />
                      </button>
                    ))}
                    {keyword && (
                      <button className="pill" onClick={() => setKeyword("")}>
                        “{keyword}” <X size={12} />
                      </button>
                    )}
                    {location && (
                      <button className="pill" onClick={() => setLocation("")}>
                        {location} <X size={12} />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {filteredJobs.length === 0 ? (
                <div className="no-results">
                  <div className="no-results-icon">
                    <Briefcase size={40} />
                  </div>
                  <h3>No jobs found</h3>
                  <p>
                    Try adjusting your search or filters to find more opportunities.
                  </p>
                  <button className="clear-filters-btn" onClick={clearFilters}>
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="findjobs-grid">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </div>

            {/* Right: Recommended */}
            <aside className="findjobs-recommended">
              <div className="recommended-header">
                <span className="recommended-icon">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <h2>Recommended for you</h2>
              </div>
              <div className="recommended-list">
                {recommendedJobs.map((job) => (
                  <JobCard key={job.id} job={job} variant="compact" />
                ))}
              </div>
              <button className="recommended-more">
                View all <ChevronRight size={14} />
              </button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FindJobs;