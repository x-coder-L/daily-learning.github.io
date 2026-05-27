import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Workspace from '@/pages/Workspace';
import AnimePage from '@/pages/AnimePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Workspace />} />
        <Route path="/anime/:id" element={<AnimePage />} />
      </Routes>
    </Router>
  );
}

export default App;
