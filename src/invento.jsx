import Header from "./components/invento/Header";
import Create from "./components/invento/Create";
import Products from "./components/invento/Products";
import Footer from "./pages/Footer";
import { useEffect, useContext } from "react";
import { ProductsContext } from "./context/ProductsContext";


const Invento = ()=> {
    // all logic goes here
    // a state to manange all the product that as been added to the inventory
    const {products} = useContext(ProductsContext)

    useEffect(()=>{
        console.log('I ran')
    }, [products])
    return <div className="container">

        <Header/>
        <Create/>
        <Products/>
        <Footer/>


    </div>;

}

export default Invento