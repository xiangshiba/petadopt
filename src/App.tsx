import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { PetDetail } from './pages/PetDetail';
import { AdoptionApply } from './pages/AdoptionApply';
import { PostPet } from './pages/PostPet';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <Router>
      <div className="bg-surface min-h-screen text-on-surface">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pet/:id" element={<PetDetail />} />
          <Route path="/apply/:id" element={<AdoptionApply />} />
          <Route path="/post" element={<PostPet />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}
