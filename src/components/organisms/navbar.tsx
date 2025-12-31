import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from 'framer-motion';
import logo from '/logo.svg'
import SVGFlag from '/SVFlag.svg'
import Facebook from '/Facebook.svg'
import Twitter from '/Twitter.svg'
import Instagram from '/Instagram.svg'
import TikTok from '/TikTok.svg'
import ShoppingCart from '/ShoppingCart.svg'
import UserIcon from '/User.svg'
import { ChevronDown } from "lucide-react";
import NavbarCategorie from "../molecules/NavbarCategorie";
import { Link } from "react-router-dom";
import FlyoutLink from "../atoms/flyoutLink";
import LogInPopUp from "./logInPopUp";


export interface NavbarProps {setShowCart: React.Dispatch<React.SetStateAction<boolean>>;}

const Navbar: React.FC<NavbarProps> = ({setShowCart}) => {
  
  const [isOpen, setIsOpen] = useState(false);
  const [showUser, setShowUser] = useState(false);
  
  const token = localStorage.getItem("access_token");

  
  const username = JSON.parse(localStorage.getItem("user") || "{}")
  return (
  <nav className="bg-neutral-700 text-white w-full gap-3 overflow-visible">
    <div className="grid grid-cols-[20%_30%_50%] px-10 py-3">

      <div className="w-full">
        <Link to="/">
        <img src={logo} alt="logo" className="h-[44px] w-auto block" />
        </Link>
      </div>
      <div className="flex w-full justify-center gap-8 py-4">
        <span className="text-xl font-densa hover:text-orange-500 cursor-pointer">ACERCA DE</span>
        <span className="text-xl font-densa hover:text-orange-500 cursor-pointer">SUCURSALES</span>
        <span className="text-xl font-densa hover:text-orange-500 cursor-pointer">CONTACTENOS</span>
      </div>
      <div className="flex w-full justify-end items-center gap-9">
        <img src={SVGFlag} alt="" className="h-[30px]" />
        <h1>El Salvador</h1>
        <ChevronDown />
        <img src={Facebook} alt="" className="hover:brightness-140 cursor-pointer" />
        <img src={Twitter} alt="" className="hover:brightness-140 cursor-pointer" />
        <img src={Instagram} alt="" className="hover:brightness-140 cursor-pointer"/>
        <img src={TikTok} alt="" className="hover:brightness-140 cursor-pointer"/>

        {token ? (
          <FlyoutLink href="#" setIsOpen={setIsOpen}>
            <img src={UserIcon} className="h-8"/>
         </FlyoutLink>
        ) : (
          <FlyoutLink href="#" setIsOpen={setIsOpen}>
            <div className="flex flex-col gap-0 text-sm font-black">
                <h1 className="text-orange-500">INICIAR SESION</h1>
                <h1 className="text-white">O REGISTRARSE</h1>
            </div>
         </FlyoutLink>
        )}
        
        <button className="cursor-pointer" onClick={() => setShowCart(true)}>
          <img src={ShoppingCart} alt="" />
        </button>
        
        

      </div>
    </div>

    <div className="flex bg-orange-500 justify-between w-full overflow-hidden gap-x-4">
        <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/1.svg" title="ALAS Y CHUNKS" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/87.svg" title="LOS OTROS FAVORITOS" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/97.svg" title="PARA COMPARTIR" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/88.svg" title="EXTRAS" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/16.svg" title="POSTRES" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/81.svg" title="BEBIDAS" />
      <NavbarCategorie img="https://gobuff-assets.nyc3.digitaloceanspaces.com/iconos/Web/game.svg" title="JUEGO" />
      
    </div>

    <LogInPopUp isOpen={isOpen} setIsOpen={setIsOpen}/>
      
    </nav>

    
  );
};

export default Navbar;