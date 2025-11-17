import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Layout from './layout'
import Blogger from './Blogger'
import 'bootstrap/dist/css/bootstrap.css'
import Playground from './Playground.jsx'
import Invento from './invento.jsx'
import { AppNameProvider } from './context/AppNameContext.jsx'
import { ProductProvider } from './context/ProductsContext.jsx'



createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Layout/> */}
    <Blogger/>
    {/* <Playground /> */}
    {/* <AppNameProvider>
      <ProductProvider>
        <Invento />
      </ProductProvider>
    </AppNameProvider> */}
  </StrictMode>
);
