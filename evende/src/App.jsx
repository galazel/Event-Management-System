import './App.css';
import LandingPage from './LandingPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Signin from './Signin';
import Role from './Role';
import Signup from './Signup';
import DashboardOrganizer from './DashboardOrganizer';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/landing_page" element={<LandingPage />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/role" element={<Role />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard_organizer" element={<DashboardOrganizer />} />
      </Routes>
    </BrowserRouter>
  );
}
