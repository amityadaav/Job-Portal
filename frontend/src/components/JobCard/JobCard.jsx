
import { Link } from "react-router-dom";

import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  IndianRupee,
  ArrowUpRight,
  Bookmark,
} from "lucide-react";

import { useState } from "react";

import "./JobCard.css";

function JobCard({ job }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="job-card">

      {/* Top Section */}
      <div className="job-card-top">

        <div className={`company-logo ${job.logoColor}`}>
          {job.logo}
        </div>

        <div className="job-card-actions">
          {job.featured && (
            <span className="featured-badge">Featured</span>
          )}

          <button
            className={`bookmark-btn ${saved ? "saved" : ""}`}
            onClick={() => setSaved(!saved)}
            aria-label={saved ? "Remove bookmark" : "Save job"}
          >
            <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

      </div>

      {/* Job Information */}
      <div className="job-card-info">

        <h3>{job.title}</h3>

        <p className="job-company">{job.company}</p>

        <div className="job-meta">
          <span>
            <MapPin size={15} />
            {job.location}
          </span>

          <span>
            <BriefcaseBusiness size={15} />
            {job.experience}
          </span>

          <span>
            <Clock size={15} />
            {job.type}
          </span>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="job-card-bottom">

        <div className="job-salary">
          <IndianRupee size={17} />
          <strong>{job.salary}</strong>
        </div>

        <span className="job-posted">{job.posted}</span>

      </div>

      <Link to={`/jobs/${job.id}`} className="job-details-link">
        View Details
        <ArrowUpRight size={17} />
      </Link>

    </div>
  );
}

export default JobCard;
