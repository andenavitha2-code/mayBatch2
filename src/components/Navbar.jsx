import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar(){
    return(
        <nav>
            <Link to="/">
            Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/profile">Profile</Link>
        </nav>
    );
}
export default Navbar;