import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import SetupData from './pages/SetupData';
import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import Roadmap from './pages/Roadmap';
import Tracker from './pages/Tracker';
import Interview from './pages/Interview';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50 selection:bg-brand-200">
          <main className="flex-grow flex flex-col relative overflow-hidden">
            {/* Animated Background blobs for premium feel */}
            <div className="absolute top-0 right-0 w-96 h-96 -mr-20 -mt-20 rounded-full bg-brand-300 mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 right-0 w-96 h-96 mr-40 mt-20 rounded-full bg-amber-200 mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '4000ms' }}></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 -ml-20 -mb-20 rounded-full bg-indigo-300 mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2000ms' }}></div>
            
            <div className="relative z-10 flex flex-col flex-grow">
              <Header />
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/setup" element={<SetupData />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/tracker" element={<Tracker />} />
                <Route path="/interview" element={<Interview />} />
              </Routes>
            </div>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
