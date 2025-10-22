import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AppEditor from './pages/flow/AppEditor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/automation/runs" element={<Dashboard />} />
        <Route path="/automation/tasks" element={<Dashboard />} />
        <Route path="/app-editor/:id" element={<AppEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
