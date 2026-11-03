import { Component, lazy, Suspense, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

import CinematicLanding from "./pages/CinematicLanding";

// Route-level code-splitting for secondary pages and standalone floating features
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const ChatBot = lazy(() => import("./components/chatbot/ChatBot"));

// Defers heavy ChatBot loading until main thread is idle and hero is interactive
const DeferredChatBot = () => {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(() => setShouldLoad(true), {
        timeout: 2500,
      });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = setTimeout(() => setShouldLoad(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!shouldLoad) return null;

  return (
    <Suspense fallback={null}>
      <ChatBot />
    </Suspense>
  );
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Runtime error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] bg-[#09090b] text-[#fafafa] flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-mono text-sm">
            !
          </div>
          <h1 className="text-xl font-bold font-heading">
            Application Recovery Notice
          </h1>
          <p className="text-sm text-zinc-400 max-w-md">
            The application intercepted an unexpected runtime exception. You can
            refresh the session to resume navigation.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-semibold text-sm hover:bg-amber-300 transition-colors cursor-pointer"
          >
            Reload Session
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const RouteFallback = () => (
  <div
    className="w-full min-h-[60vh] flex items-center justify-center"
    aria-hidden="true"
  >
    <div className="w-5 h-5 border-2 border-amber-400/20 border-t-amber-400 rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <DeferredChatBot />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/cinematic" element={<CinematicLanding />} />
            <Route path="/landing" element={<CinematicLanding />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:slug" element={<ProjectDetail />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
