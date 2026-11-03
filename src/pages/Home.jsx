import { lazy, Suspense } from "react";
import CinematicLanding from "../pages/CinematicLanding";

// ── Below-the-fold: lazy-loaded for performance ──
const FeaturedProjects = lazy(() => import("../components/ProjectShowcase"));
const ExperienceTimeline = lazy(
  () => import("../components/ExperienceTimeline"),
);
const TechStack = lazy(() => import("../components/TechStack"));
const EducationCerts = lazy(() => import("../components/EducationCerts"));
const CTA = lazy(() => import("../components/CTA"));

// Minimal height-reservation skeleton to prevent layout shifts
const Skeleton = ({ height }) => (
  <div style={{ minHeight: height, width: "100%" }} aria-hidden="true" />
);

const Home = () => {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Section */}
      <CinematicLanding isHomeEntrance={true} />

      {/* 2. Projects Section */}
      <Suspense fallback={<Skeleton height="600px" />}>
        <FeaturedProjects />
      </Suspense>

      {/* 3. Experience Section */}
      <Suspense fallback={<Skeleton height="400px" />}>
        <ExperienceTimeline />
      </Suspense>

      {/* 4. Skills Section */}
      <Suspense fallback={<Skeleton height="500px" />}>
        <TechStack />
      </Suspense>

      {/* 5. Education & Certifications (with LeetCode/achievements) */}
      <Suspense fallback={<Skeleton height="500px" />}>
        <EducationCerts />
      </Suspense>

      {/* 6. Contact Section */}
      <Suspense fallback={<Skeleton height="300px" />}>
        <CTA />
      </Suspense>
    </div>
  );
};

export default Home;
