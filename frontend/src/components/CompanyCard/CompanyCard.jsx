import { MapPin, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./CompanyCard.css";

function CompanyCard({ company }) {
  return (
    <div className="company-card">
      {/* Left: Logo */}
      <div className="company-card-top">
        <div className={`company-card-logo ${company.color}`}>
          {company.logo}
        </div>
      </div>

      {/* Middle: Info */}
      <div className="company-card-info">
        <h3>{company.name}</h3>
        
        {/* Stacking Industry and Location inline */}
        <div className="company-card-subtext">
          <span>{company.industry}</span>
          <span className="dot"></span>
          <div className="company-card-location">
            <MapPin size={12} />
            <span>{company.location}</span>
          </div>
        </div>
      </div>

      {/* Right: Stats & Action */}
      <div className="company-card-bottom">
        <div>
          <BriefcaseBusiness size={14} />
          <span>{company.jobs} Open Jobs</span>
        </div>

        <Link
          to={`/companies/${company.id}`}
          className="company-view-btn"
          aria-label={`View ${company.name}`}
        >
          <ArrowUpRight />
        </Link>
      </div>
    </div>
  );
}

export default CompanyCard;