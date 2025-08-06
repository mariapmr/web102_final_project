import { Link, BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import viteLogo from '/vite.svg';
import './App.css';

import HomeFeed from './pages/HomeFeed';
import CreatePost from './pages/CreatePost';
import PostPage from './pages/PostPage';
import EditPost from './pages/EditPost'; 

function App() {
  return (
    <Router>
      <div>
        <Link to='/'><h1>Regular Forum</h1></Link>

        <Routes>
          <Route path='/' element={<HomeFeed />} />

          <Route path='/create' element={<CreatePost />} />

          <Route path='/post/:id' element={<PostPage />} />

          <Route path='/edit/:id' element={<EditPost />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
