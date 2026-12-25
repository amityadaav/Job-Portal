import { useNavigate } from "react-router-dom";
import {
  Code,
  Palette,
  BarChart3,
  BriefcaseBusiness,
  Megaphone,
  Headphones,
  Database,
  Smartphone,
  ArrowRight,
} from "lucide-react";

import "./CategoryCard.css";

const iconMap = {
  code: Code,
  design: Palette,
  analytics: BarChart3,
  business: BriefcaseBusiness,
  marketing: Megaphone,
  support: Headphones,
  database: Database,
  mobile: Smartphone,
};

function CategoryCard({ category, isCenter }) {
  const navigate = useNavigate();
  const Icon = iconMap[category.icon] || BriefcaseBusiness;

  return (
    <div
      className={`category-card ${isCenter ? "is-center" : ""}`}
      onClick={() =>
        navigate(`/jobs?category=${encodeURIComponent(category.name)}`)
      }
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          navigate(`/jobs?category=${encodeURIComponent(category.name)}`);
        }
      }}
    >
      <div className="category-content">
        <div className="category-top">
          <div className="category-icon">
            <Icon size={28} strokeWidth={2} />
          </div>
          <div className="category-arrow">
            <ArrowRight size={20} strokeWidth={2.5} />
          </div>
        </div>

        <div className="category-info">
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </div>

        <div className="category-bottom">
          <span className="jobs-count">{category.jobs} Open Roles</span>
        </div>
      </div>
    </div>
  );
}

export default CategoryCard;