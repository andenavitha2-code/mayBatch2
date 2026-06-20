import { NavLink, Outlet } from "react-router-dom";
export default function Services(){
    return(
        <div>
            <h2>Services</h2>
            <nav>
                <NavLink to="web">WebDevelopment</NavLink>{" |"}
                <NavLink to="app">AppDevelopment</NavLink>{" |"}
                <NavLink to="uiux">UI/UX Design</NavLink>
            </nav>
            <Outlet />
        </div>
    );
}