import Header from "../components/Header"
import Herosection from "../components/Herosection"
import Bestseller from "../components/Bestseller"
import Brand from "../components/Brand"
import Gift from "../components/Gift"
import Collection from "../components/Collection"
import Dealstoday from "../components/Dealstoday"
import Mostview from "../components/Mostview"
import Footer from "../components/Footer"

function Home(){
    return(
        <>
            <Herosection/>
            <Collection/>
            <Dealstoday/>
            <Gift/>
            <Bestseller/>
            <Mostview/>
            <Brand/>
        </>
    )
}

export default Home;