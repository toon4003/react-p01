// import logo from './logo.svg';

import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
// for react-scipts => vite; change `switch` to `routes`
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Create from './Create.jsx';
import BlogsDetails from './BlogsDetails.jsx';
import NotFound  from './notFound.jsx';

function App() {

  return (
    <Router>
      <div className="App">
        {/* not in switch cause it's show anyway */}
        <Navbar />
        {/* or <Navbar></Navbar> */}
        <div className='content'>
          {/* Switch will render the first matching Route it finds, from top to bottom, so the order of the routes matters. */}
          <Routes>
            {/* only `exact` path match will show */}
            <Route exact path='/' element={<Home />}/>
            <Route path='/create' element={<Create />}/>
            <Route path='/blogs/:id' element={<BlogsDetails />}/>
            <Route path='*' element={<NotFound />}/>
          </Routes>
          {/* <Home /> */}
        </div>
      </div>
    </Router>
  );
}

export default App;
