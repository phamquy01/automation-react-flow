import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppEditor from './pages/AppEditor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/app-editor/:id" element={<AppEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
