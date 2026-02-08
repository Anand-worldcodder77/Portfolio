import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Admin from './components/Admin';
import Contact from './components/Contact'; // Import kiya

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="bg-[#0f172a]">
            <Hero />
            <Projects />
            <Resume />
            <Contact /> {/* Yahan add kiya */}
            <footer className="text-center py-10 text-gray-500 border-t border-gray-800">
              © 2026 Your Name | Made with MERN
            </footer>
          </div>
        } />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;