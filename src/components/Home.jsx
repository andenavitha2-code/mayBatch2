import ProductCard from "../components/ProductCard";
function Home(){
    return(
        <div>
            <h1> Welcome to E-Commerce Website</h1>
            <ProductCard
            title="Mobile"
            price="25000"/>
            <ProductCard
            title="Laptop"
            price="55500"/>
        </div>
    );

}
export default Home;