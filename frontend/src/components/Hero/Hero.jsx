import { useState } from "react";
import "./Hero.css";

/* ---------- Inline SVG Icon Set ---------- */
const Icons = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  experience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  jobType: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 6.5-9 12-9 12s-9-5.5-9-12a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  salary: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.9-2.5 2s1 1.7 2.5 2 2.5.9 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5" />
      <line x1="12" y1="6" x2="12" y2="18" />
    </svg>
  ),
  workMode: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
    </svg>
  ),
  department: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  ),
};

function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    experience: "",
    jobType: "",
    location: "",
    salary: "",
    workMode: "",
    department: "",
  });

  const dropdowns = [
    { key: "experience", label: "Experience", icon: Icons.experience, options: ["Fresher", "Mid Level", "Senior Level", "Lead / Manager"] },
    { key: "jobType", label: "Job Type", icon: Icons.jobType, options: ["Full-time", "Part-time", "Contract", "Internship", "Freelance"] },
    { key: "location", label: "Location", icon: Icons.location, options: ["Remote", "On-site", "Hybrid", "Bangalore", "Mumbai", "Delhi NCR"] },
    { key: "salary", label: "Salary", icon: Icons.salary, options: ["0–3 LPA", "3–6 LPA", "6–12 LPA", "12–20 LPA", "20+ LPA"] },
    { key: "workMode", label: "Work Mode", icon: Icons.workMode, options: ["Remote", "Hybrid", "On-site"] },
    { key: "department", label: "Department", icon: Icons.department, options: ["Engineering", "Design", "Marketing", "Finance", "HR", "Sales"] },
  ];

  const popularSearches = ["Frontend Developer", "Remote Jobs", "UI/UX Designer", "Product Manager", "Data Analyst"];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery, "| Filters:", filters);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ experience: "", jobType: "", location: "", salary: "", workMode: "", department: "" });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  return (
    <section className="hero">
      {/* TOP 50% — Gradient background */}
      <div className="hero-top">
        <div className="hero-top-inner container">
          <span className="hero-eyebrow">
            <span className="eyebrow-dot" />
            10,000+ open roles
          </span>
          <h1 className="hero-title">
            Find your <span className="hero-highlight">dream job</span> today
          </h1>
          <p className="hero-subtitle">
            Discover thousands of hand-picked opportunities from top companies — all in one place.
          </p>

          <div className="hero-trust">
            <span className="trust-avatars">
              <span>A</span>
              <span>R</span>
              <span>S</span>
              <span>K</span>
            </span>
            <span className="trust-text">
              Trusted by <strong>50,000+</strong> job seekers
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM 50% — Search + Filter dropdowns */}
      <div className="hero-bottom">
        <div className="hero-bottom-inner container">
          <form className="search-capsule" onSubmit={handleSearch}>
            <span className="search-icon" aria-hidden="true">{Icons.search}</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search jobs, keywords, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn">
              <span>Search</span>
              <span className="btn-arrow">{Icons.arrowRight}</span>
            </button>
          </form>

          {/* Popular searches */}
          <div className="popular-searches">
            <span className="popular-label">Popular:</span>
            {popularSearches.map((term) => (
              <button key={term} type="button" className="popular-tag" onClick={() => setSearchQuery(term)}>
                {term}
              </button>
            ))}
          </div>

          {/* Single-row dropdown filters */}
          <div className="filter-bar">
            <div className="filter-row">
              {dropdowns.map((dd) => (
                <div className={`filter-dropdown ${filters[dd.key] ? "is-active" : ""}`} key={dd.key}>
                  <span className="filter-icon" aria-hidden="true">{dd.icon}</span>
                  <select
                    className="filter-select"
                    value={filters[dd.key]}
                    onChange={(e) => handleFilterChange(dd.key, e.target.value)}
                    aria-label={dd.label}
                  >
                    <option value="">{dd.label}</option>
                    {dd.options.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <span className="dropdown-arrow"></span>
                </div>
              ))}

              {hasActiveFilters && (
                <button type="button" className="clear-filters-btn" onClick={clearFilters} aria-label="Clear all filters">
                  <span className="clear-icon">{Icons.close}</span>
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;