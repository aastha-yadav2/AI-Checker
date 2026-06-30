import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import LandingLayout from './layouts/LandingLayout';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSkeleton from './components/LoadingSkeleton';
import { ThemeProvider } from './context/ThemeContext';

const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const JobDescriptions = lazy(() => import('./pages/JobDescriptions'));
const Candidates = lazy(() => import('./pages/Candidates'));
const CandidateDetail = lazy(() => import('./pages/CandidateDetail'));
const Rankings = lazy(() => import('./pages/Rankings'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Settings = lazy(() => import('./pages/Settings'));
const SemanticSearch = lazy(() => import('./pages/SemanticSearch'));
const Submission = lazy(() => import('./pages/Submission'));
const Insights = lazy(() => import('./pages/Insights'));
const Compare = lazy(() => import('./pages/Compare'));

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <ErrorBoundary>
            <Suspense fallback={<LoadingSkeleton />}>
              <Routes>
                {/* Public Landing Routes */}
                <Route element={<LandingLayout />}>
                  <Route path="/" element={<Home />} />
                </Route>

                {/* App Routes (with Sidebar) */}
                <Route element={<MainLayout />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/jobs" element={<JobDescriptions />} />
                  <Route path="/candidates" element={<Candidates />} />
                  <Route path="/candidates/:id" element={<CandidateDetail />} />
                  <Route path="/rankings" element={<Rankings />} />
                  <Route path="/submission" element={<Submission />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/compare" element={<Compare />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/semantic-search" element={<SemanticSearch />} />
                </Route>
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
