
import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";

import Home from "../pages/Home/Home";
import FindJobs from "../pages/FindJobs/FindJobs";
import JobDetails from "../pages/JobDetails/JobDetails";
import Companies from "../pages/Companies/Companies";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Jobs */}
        <Route path="/jobs" element={<FindJobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />

        {/* Companies */}
        <Route path="/companies" element={<Companies />} />

        {/* Other Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
