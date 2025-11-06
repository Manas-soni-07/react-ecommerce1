import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './component/Navbar/Navbar';
import Shops from './pages/Shops';
import ShopCate from './pages/ShopCate';
import Product from './pages/Product';
import LoginSingUp from './pages/LoginSingUp';
import Carts from './pages/Carts';
import Footer from './component/Footer/Footer';
import men_banner from './component/Assets/banner_mens.png'
import women_banner from './component/Assets/banner_women.png'
import kids_banner from './component/Assets/banner_kids.png'


function App() {
  return (
    <>
    <BrowserRouter > 
     <Navbar />
     <Routes >
      <Route  path='/' element={<Shops/>}/>
      <Route  path='/mens' element={<ShopCate  banner={men_banner} category="men"/>}/>
      <Route  path='/womens' element={<ShopCate banner={women_banner} category="women"/>}/>
      <Route  path='/kids' element={<ShopCate banner={kids_banner} category="kid"/>}/>
      <Route  path='/product' element={<Product />}>
      <Route path=':productId' element={<Product/>} />
      </Route>
      <Route  path='/cart' element={<Carts/>}/>
      <Route path='/login' element={<LoginSingUp/>}/>
     </Routes>
     <Footer />
     </BrowserRouter>
    </>
  );
}

export default App;
