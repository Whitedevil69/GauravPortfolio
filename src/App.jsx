import { lazy, Suspense } from 'react'; // 1. Import lazy and Suspense
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ClickSpark from './components/ClickSpark';
import GooeyCursor from './components/GooeyCursor';
import './App.css';

// 2. Change all your page imports to be lazy
// NOTE: Your import { Home, About, Projects } from './pages/Pages'; was unusual.
// It's better to lazy load each page from its own file if they are separate.
// Assuming your 'Pages.js' file exports them, this is the syntax:
const Home = lazy(() => import('./pages/Pages').then(module => ({ default: module.Home })));
const About = lazy(() => import('./pages/Pages').then(module => ({ default: module.About })));
const Projects = lazy(() => import('./pages/Pages').then(module => ({ default: module.Projects })));
const Resume = lazy(() => import('./pages/Resume'));

function App() {
  return (
    <>
      <ClickSpark />
      <GooeyCursor />
      <div className="app-container">
        <Header />
        <main>
          {/* 3. Wrap your Routes in a Suspense component */}
          <Suspense fallback={<div className="loading-fallback">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/resume" element={<Resume />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;