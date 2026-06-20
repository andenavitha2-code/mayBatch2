import Services1 from "./pages/Services1";
import Services2 from "./pages/Services2";
import Services3 from "./pages/Services3";
import {
  BrowserRouter, 
  Routes,
  Route
} 
from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
function App(){
  return(
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route
      path="/"
      element={<Home/>}
      />
      <Route
      path="/products"
      element={<Products/>}
      />
      <Route path="/services" element={<Services/>}>
      <Route 
      path="delivery"
      element={<Services1/>}
      />
      <Route
      path="offers"
      element={<Services2/>}
      />
      <Route
      path="support"
      element={<Services3/>}
      />
      </Route>
      <Route
      path="/contact"
      element={<Contact/>}
      />
      <Route
      path="/profile"
      element={<Profile/>}
      />
      </Routes>
      </BrowserRouter>
  );
}
export default App;
