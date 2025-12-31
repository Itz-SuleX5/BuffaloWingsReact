import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/organisms/navbar';
import Footer from './components/organisms/footer';
import HomePage from './components/pages/homePage';
import MenuPage from './components/pages/MenuPage';
import AboutUs from './components/pages/aboutUs';
import SignUp from './components/pages/signUp';
import { useState } from 'react';
import Delivery from '/delivery.svg'
import { X } from 'lucide-react';
import { useCartStore } from './store/useCartStore';

function App() {
  const [showCart, setShowCart] = useState(false)
  const cart = useCartStore((state) => state.cart);
  return (
    <Router>
      <Navbar setShowCart={setShowCart}/>
      {showCart && (
        <div className='fixed inset-0 bg-black/40 z-40' onClick={() => setShowCart(false)}/>
      )}
        <motion.div className="fixed flex flex-col z-99 top-0 h-screen w-3/12 bg-white p-4" initial={{ right: "-25%"}} animate={{ right: showCart ? "0%" : "-25%"}} transition={{ type: "spring", stiffness: 300, damping: 50}} style={{ right: showCart ? "0%" : "-25%"}}>
        <button className='cursor-pointer' onClick={() => setShowCart(false)}>
          <X className='text-orange-800' size={32}/>
        </button>

        <div className='flex flex-col flex-1 min-h-0'>
          <div className='flex border-b border-b-zinc-500 pb-4'>
            <img src={Delivery} alt="" className='w-14'/>
            <div className='flex flex-col ms-4 text-left '>
              <h1 className='text-orange-500 font-black text-2xl'>TU ORDEN</h1>
              <h1 className='text-zinc-600 font-black'>ENTREGA EN DELIVERY</h1>
            </div>
          </div>

        <div className='flex-1 overflow-y-auto'>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className='grid grid-cols-[56px_1fr_auto] items-center gap-4 py-4 border-b border-dashed border-zinc-600'>
                  <img src={item.img_url} alt="" className='w-15'/>
                  <span className='text-orange-500 font-black'>( {item.quantity} ) {item.name}</span>
                  <div className='flex'>
                    <span className='text-orange-800 font-black text-xl'>${item.price}</span>
                    <X className='text-orange-500' size={32}/>
                  </div>
                  
              </li>
            ))}
          </ul>
          
        </div>
        <div className='flex flex-col items-center mt-auto'>
          <h1 className='text-orange-500 font-black'>$0.00</h1>
          <button className='bg-orange-500 text-white w-full py-2 rounded-full cursor-pointer'>COMPRAR</button>
          <h1 className='text-red-600 font-black'>MONTO MINIMO DE COMPRA: $0</h1>
        </div>
        </div>
        
        
          

        </motion.div>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/menu/:id' element={<MenuPage />} />
        <Route path='/about-us' element={<AboutUs/>}/>
        <Route path='/sign-up' element={<SignUp/>}></Route>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;