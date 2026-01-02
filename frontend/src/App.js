import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navigation from './components/Navigation';
import NotesList from './components/NotesList';
import CreateNote from './components/CreateNote';
import CreateUser from './components/CreateUser';

function App() {
  return (
    <Router>

      <Navigation></Navigation>

<div className="container p-4">
      <Routes>
        
      <Route path="/" exact element={<NotesList/>} />
      <Route path="/create-note" element={<CreateNote/>} />
      <Route path="/edit/:id" element={<CreateNote/>} />
      <Route path="/create-user" element={<CreateUser/>} />

      </Routes>
</div>
    </Router>
  );
}

export default App;
