import { useEffect, useState } from "react";

function Products() {

const [products, setProducts] = useState([]);
const [newProduct, setNewProduct] = useState("");

useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then((res) => res.json())
.then((data) => {
setProducts(data);
});
}, []);

const addProduct = () => {

if (newProduct === "") return;

setProducts((prev) => [
...prev,
{
id: Date.now(),
title: newProduct,
price: 999,
image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
}
]);

setNewProduct("");

};

const deleteProduct = (id) => {

setProducts(
products.filter(
(item) => item.id !== id
)
);

};

return (

<div>

<h1>Products Page</h1>

<input
type="text"
placeholder="Add Product"
value={newProduct}
onChange={(e)=>
setNewProduct(e.target.value)
}
/>

<button onClick={addProduct}>
Add
</button>

<br /><br />

{
products.map((item)=>(

<div key={item.id}>

<img
src={item.image}
width="100"
/>

<h3>{item.title}</h3>

<p>₹ {item.price}</p>

<button
onClick={()=>
deleteProduct(item.id)
}
>
Delete
</button>

<hr />

</div>

))
}

</div>

);

}

export default Products;