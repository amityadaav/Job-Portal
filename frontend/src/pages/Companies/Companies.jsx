import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Building2,
  SlidersHorizontal,
  X,
} from "lucide-react";

import companies from "../../data/companies";

import "./Companies.css";

const INDUSTRIES = [
  "All",
  "Technology",
  "Finance",
  "Consulting",
  "E-Commerce",
  "IT Services",
  "Healthcare",
];

// Derive industries from data if you'd rather not hardcode:
// const INDUSTRIES = ["All", ...new Set(companies.map((c) => c.industry))];

function Companies() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchKeyword =
        !keyword ||
        company.name.toLowerCase().includes(keyword.toLowerCase()) ||
        company.industry.toLowerCase().includes(keyword.toLowerCase());

      const matchLocation =
        !location ||
        company.location.toLowerCase().includes(location.toLowerCase());

      const matchIndustry =
        industry === "All" || company.industry === industry;

      return matchKeyword && matchLocation && matchIndustry;
    });
  }, [keyword, location, industry]);

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setIndustry("All");
  };

  const activeFilterCount =
    (keyword ? 1 : 0) + (location ? 1 : 0) + (industry !== "All" ? 1 : 0);

  return (
    <div className="companies-page">
      {/* ============ Header ============ */}
      <section className="companies-page-header">
        <div className="companies-page-header-container">
          <span className="section-subtitle">TOP EMPLOYERS</span>
          <h1>Discover Companies Hiring Now</h1>
          <p>
            Explore leading organizations across industries. Find the company
            culture, values, and opportunities that fit your career goals.
          </p>

          <form
            className="companies-search"
            onSubmit={(e) => e.preventDefault()}
            role="search"
          >
            <label className="companies-search-field">
              <Search size={18} aria-hidden="true" />
              <input
                aria-label="Company name or industry"
                placeholder="Company name or industry"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </label>
            <label className="companies-search-field">
              <MapPin size={18} aria-hidden="true" />
              <input
                aria-label="Location"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
            <button type="button" className="companies-search-btn">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* ============ Main ============ */}
      <section className="companies-page-main">
        <div className="companies-page-container">
          {/* Industry chips (desktop) */}
          <div className="companies-industry-bar">
            <div className="companies-industry-chips">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind}
                  className={`industry-chip ${industry === ind ? "active" : ""}`}
                  onClick={() => setIndustry(ind)}
                >
                  {ind}
                </button>
              ))}
            </div>

            <button
              className="companies-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="filter-count">{activeFilterCount}</span>
              )}
            </button>
          </div>

          {/* Mobile filter panel */}
          {showFilters && (
            <div className="companies-filter-panel">
              <div className="filter-panel-header">
                <h3>Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>

              {activeFilterCount > 0 && (
                <button className="clear-filters" onClick={clearFilters}>
                  Clear all filters
                </button>
              )}

              <div className="filter-group">
                <h4>Industry</h4>
                <div className="filter-options">
                  {INDUSTRIES.map((ind) => (
                    <label key={ind} className="filter-radio">
                      <input
                        type="radio"
                        name="industry"
                        checked={industry === ind}
                        onChange={() => setIndustry(ind)}
                      />
                      <span>{ind}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results header */}
          <div className="companies-results-header">
            <p>
              <strong>{filteredCompanies.length}</strong>{" "}
              {filteredCompanies.length === 1 ? "company" : "companies"} found
            </p>
            {activeFilterCount > 0 && (
              <button className="clear-filters-inline" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filteredCompanies.length === 0 ? (
            <div className="companies-empty">
              <div className="companies-empty-icon">
                <Building2 size={40} />
              </div>
              <h3>No companies found</h3>
              <p>Try adjusting your search or filters to discover more companies.</p>
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="companies-page-grid">
              {filteredCompanies.map((company) => (
                <CompanyListCard key={company.id} company={company} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ================================================
   Expanded Company Card (richer than marquee card)
   ================================================ */

function CompanyListCard({ company }) {
  return (
    <article className="company-list-card">
      <div className="company-list-card-top">
        <div className={`company-list-logo ${company.color}`}>
          {company.logo}
        </div>

        <Link
          to={`/companies/${company.id}`}
          className="company-list-arrow"
          aria-label={`View ${company.name}`}
        >
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="company-list-info">
        <h3>{company.name}</h3>

        <div className="company-list-meta">
          <span className="company-list-industry">{company.industry}</span>
          <span className="dot" />
          <span className="company-list-location">
            <MapPin size={12} />
            {company.location}
          </span>
        </div>

        <p className="company-list-desc">
          {company.description ||
            `Discover career opportunities at ${company.name} and join a team shaping the future.`}
        </p>
      </div>

      <div className="company-list-footer">
        <div className="company-list-jobs">
          <BriefcaseBusiness size={14} />
          <span>
            <strong>{company.jobs}</strong> open {company.jobs === 1 ? "role" : "roles"}
          </span>
        </div>

        <Link to={`/companies/${company.id}`} className="company-list-btn">
          View Company
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}

export default Companies;