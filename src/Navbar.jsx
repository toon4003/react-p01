import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <h1>HomeBrew Blog</h1>
            <div className="links">
                {/* use `Link` instead of `a` */}
                {/* The <Link> component enables navigation without a full page reload, while the standard HTML <a> tag triggers a traditional full page refresh.  */}
                <Link to="/">Home</Link>
                <Link to="/create" style={{ color: "White", backgroundColor: "#1776a5", borderRadius: '8px' }}>New Blog</Link>
                {/* <Link to="/blogs/:id" style={{ color: "White", backgroundColor: "#1776a5", borderRadius: '8px' }}>Get Blog by id</Link> */}
            </div>
        </nav>
    );
}

export default Navbar;