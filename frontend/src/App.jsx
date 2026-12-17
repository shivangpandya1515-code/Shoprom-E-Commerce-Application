import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Catalog from './pages/Catalog'
import Blog from './pages/Blog'
import Header from './components/Header'
import Footer from './components/Footer'
import Cardlayout from './pages/Cardlayout'
import About from './pages/About'
import Sale from './pages/Sale'
import Addproduct from './Admin/pages/Addproduct'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Account from './pages/Account'

function App() {

  const [allproducts, setProducts] = useState([]);
  const API = "http://localhost:3000/get-products"

  useEffect(() => {
    async function getData() {
      const response = await axios.get(API);
      // console.log('res--', response.data.allproducts)
      if (response.status === 200) {
        setProducts(response.data.allproducts || []);
        console.log("Products from API:", response.data.allproducts);
      }
    }
    getData();
  }, []);

  

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/account" element={<Account/>}/>
        <Route path="/collections/clothing-and-accessories" element={<Cardlayout title="Clothing and Accessories" alldata={allproducts} />}/>
        <Route path="/collections/computers-and-printers" element={<Cardlayout title="Computers and Printers" alldata={allproducts} />}/>
        <Route path="/collections/food-and-gift-baskets" element={<Cardlayout title="Food and Gift Baskets" alldata={allproducts} />}/>
        <Route path="/collections/furniture" element={<Cardlayout title="Furniture" alldata={allproducts} />}/>
        <Route path="/collections/gift-cards-and-tickets" element={<Cardlayout title="Gift Cards and Tickets" alldata={allproducts} />}/>
        <Route path="/collections/goods-for-children" element={<Cardlayout title="Goods for Children" alldata={allproducts} />}/>
        <Route path="/collections/health-and-beauty" element={<Cardlayout title="Health and Beauty" alldata={allproducts} />}/>
        <Route path="/collections/home-and-decor" element={<Cardlayout title="Home and Decor" alldata={allproducts} />}/>
        <Route path="/collections/jewelry" element={<Cardlayout title="Jewelry" alldata={allproducts} />}/>
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/Admin/Addproduct" element={<Addproduct />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App