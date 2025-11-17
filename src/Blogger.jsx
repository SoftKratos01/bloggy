import Banner from "./pages/Banner"
import Content from "./pages/Content"
import Footer from "./pages/Footer"
import Header from "./pages/Header"

export default function Blogger(){
    const post = 'Number 1'
    return(
        <>
        <Header/>
        <Banner/>
        <Content post_title={post} age='30'/>
        <Footer/>
        </>
    )
}