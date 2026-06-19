import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <Router>
      <Toaster 
        position="top-center"
        toastOptions={{
          className: 'font-body-md text-body-md',
          duration: 4000,
          style: {
            background: '#ffffff',
            color: '#1b1c1c',
            border: '1px solid #e4e2e2',
            borderRadius: '16px',
            padding: '16px 24px',
            boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}

export default App;
