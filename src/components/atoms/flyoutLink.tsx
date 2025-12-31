import { AnimatePresence, motion } from 'framer-motion';
import React, { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import LogInPopUp from '../organisms/logInPopUp';

interface FlyoutLinkProps {
    href : string;
    children: React.ReactNode;
    setIsOpen: Dispatch<SetStateAction<boolean>>;

}

const FlyoutLink: React.FC<FlyoutLinkProps> = ({ children, href, setIsOpen }) => {
    const [open, setOpen] = useState(false);
    const showFlyout = open;
    const token = localStorage.getItem("access_token");
    return (
        <div onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} className='relative w-fit h-fit z-10'>
            <a href={href} className='relative'>
                {children}
                <span style={{transform: showFlyout ? 'scaleX(1)' : 'scaleX(0)',}} className='absolute -bottom-2 -left-2 -right-2 h-1 originn-left scale-x-0 rounded-full bg-indigo-300 transition-transform duration-300 ease-out'></span>
            </a>
            <AnimatePresence>
                {showFlyout && (
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} style={{ translateX: '-50%' }} transition={{ duration: 0.3, ease: 'easeOut' }} className='absolute left-1/2 top-12 bg-white text-black rounded-xl'>
                        <div className='absolute -top-6 left-0 right-0 h-6 bg-transparent' />
                        {token ? (
                          <FlyoutContentProfile setIsOpen={setIsOpen}/>
                        ): (
                          <FlyoutContentLogin setIsOpen={setIsOpen}/>
                        )}
                        
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FlyoutContentLogin: React.FC<{ setIsOpen: Dispatch<SetStateAction<boolean>>}> = ({setIsOpen}) => {
  return (
    <div className='w-64 bg-white p-6 shadow-xl rounded-xl'>
      <div className='space-y-3 flex flex-col'>
        <a className='cursor-pointer' onClick={() => setIsOpen(true)}>Iniciar sesión</a>
        <Link className='cursor-pointer' to='/sign-up'>Registrarse</Link>
      </div>
    </div>
  );
};

const FlyoutContentProfile: React.FC<{ setIsOpen: Dispatch<SetStateAction<boolean>>}> = ({setIsOpen}) => {
  const username = JSON.parse(localStorage.getItem("user") || "{}")
  const logOut = () => {
    localStorage.clear();
    window.location.reload();
  } 
  return (
    <div className='w-40 bg-white py-6 px-4 shadow-xl rounded-xl'>
      <div className='space-y-3 flex flex-col items-start'>
        <h1>{username.first_name}</h1>
        <button onClick={logOut} className='cursor-pointer'>Cerrar sesión</button>
      </div>
    </div>
  );
};

export default FlyoutLink;
