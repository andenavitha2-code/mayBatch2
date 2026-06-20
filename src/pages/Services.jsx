import { Link, Outlet } from "react-router-dom";
function Services(){
    return(
        <div>
            <h1>Services Page</h1>
            <Link to="delivery">Delivery</Link>
            <br />
            <Link to="offers">Offers</Link>
            <br />
            <Link to="support">Support</Link>
            <br /><br />
            <Outlet />
        </div>
    );
}
export default Services;