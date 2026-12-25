import { Link } from "react-router-dom";

import Hero from "../../components/Hero/Hero";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import JobCard from "../../components/JobCard/JobCard";
import CompanyCard from "../../components/CompanyCard/CompanyCard";
import Newsletter from "../../components/Newsletter/Newsletter";
import CategoryCarousel from "../../components/CategoryCarousel/CategoryCarousel";
import categories from "../../data/categories";
import jobs from "../../data/jobs";
import companies from "../../data/companies";

import "./Home.css";

// Standard grid sections
const sections = [
  {
    key: "jobs",
    className: "featured-jobs-section",
    containerClass: "featured-jobs-container",
    headingClass: "featured-jobs-heading",
    gridClass: "featured-jobs-grid",
    subtitle: "LATEST OPPORTUNITIES",
    title: "Featured Jobs",
    description:
      "Explore the latest job opportunities from companies looking for talented professionals.",
    cta: { label: "View All Jobs", to: "/jobs" },
    items: jobs.slice(0, 6),
    Card: JobCard,
    cardProp: "job",
  },
  {
    key: "categories",
    className: "categories-section",
    containerClass: "categories-container",
    headingClass: "categories-heading",
    gridClass: "categories-grid",
    subtitle: "CAREER OPPORTUNITIES",
    title: "Explore Popular Categories",
    description:
      "Discover opportunities across different industries and find the perfect role for your skills.",
    cta: { label: "Explore All Jobs", to: "/jobs" },
    items: categories,
    Card: CategoryCard,
    cardProp: "category",
  },
];

function Section({
  className,
  containerClass,
  headingClass,
  gridClass,
  subtitle,
  title,
  description,
  cta,
  items,
  Card,
  cardProp,
}) {
  return (
    <section className={className} aria-labelledby={`${gridClass}-title`}>
      <div className={containerClass}>
        <div className={headingClass}>
          <div>
            <span className="section-subtitle">{subtitle}</span>
            <h2 id={`${gridClass}-title`}>{title}</h2>
            <p>{description}</p>
          </div>

          <Link to={cta.to} className="view-all-link">
            {cta.label}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={gridClass}>
          {items.map((item) => (
            <Card key={item.id} {...{ [cardProp]: item }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />

      {/* Featured Jobs (Grid) */}
      <Section {...sections.find((s) => s.key === "jobs")} />

      {/* Top Hiring Companies (Marquee Slider) */}
      <section className="companies-section" aria-labelledby="companies-title">
        <div className="companies-container">
          <div className="companies-heading">
            <div>
              <span className="section-subtitle">TOP EMPLOYERS</span>
              <h2 id="companies-title">Top Hiring Companies</h2>
              <p>
                Discover leading companies and explore exciting career
                opportunities with them.
              </p>
            </div>
            <Link to="/companies" className="view-all-link">
              View All Companies <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Marquee Rows */}
          <div className="company-marquee-wrapper">
            <div className="marquee-track track-left">
              {[...companies, ...companies].map((company, index) => (
                <CompanyCard key={`top-${company.id}-${index}`} company={company} />
              ))}
            </div>

            <div className="marquee-track track-right">
              {[...companies, ...companies].map((company, index) => (
                <CompanyCard key={`bottom-${company.id}-${index}`} company={company} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories (Grid) */}
      {/* Popular Categories (Carousel Slider) */}
<section className="categories-section" aria-labelledby="categories-title">
  <div className="categories-container">
    <div className="categories-heading">
      <div>
        <span className="section-subtitle">CAREER OPPORTUNITIES</span>
        <h2 id="categories-title">Explore Popular Categories</h2>
        <p>
          Discover opportunities across different industries and find the
          perfect role for your skills.
        </p>
      </div>
      <Link to="/jobs" className="view-all-link">
        Explore All Jobs <span aria-hidden="true">→</span>
      </Link>
    </div>

    <CategoryCarousel categories={categories} />
  </div>
</section>

      <Newsletter />
    </>
  );
}

export default Home;