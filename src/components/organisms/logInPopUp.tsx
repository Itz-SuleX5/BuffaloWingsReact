import { AnimatePresence, motion } from 'framer-motion';
import React, { useState, Dispatch, SetStateAction, useEffect } from 'react';
import { UseLogIn } from '../../hooks/useLogIn';

interface LogInPopUpProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const LogInPopUp: React.FC<LogInPopUpProps> = ({ isOpen, setIsOpen }) => {
    const { LogIn, loading, error, success } = UseLogIn();
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    useEffect(() => {
      if (success) setIsOpen(false);
    }, [success, setIsOpen])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = await LogIn(form);
        if (token) {
            console.log("accessToken", token);
        }
    }
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="bg-slate-900/20 backdrop-blur p-8 fixed inset-0 z-50 grid place-items-center overflow-y-scroll cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0, rotate: "12.5deg" }}
            animate={{ scale: 1, rotate: "0deg" }}
            exit={{ scale: 0, rotate: "0deg" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-6 rounded-lg w-full max-w-lg shadow-xl cursor-default relative overflow-hidden"
          >
            <div className="relative z-10">
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div>
                  <h1 className="text-orange-500">INICIAR SESIÓN</h1>
                  <h2 className="text-zinc-600">INGRESA A TU CUENTA EN BUFFALO WINGS</h2>
                </div>
                <input type="email" name="email" id="email" className="w-full rounded-md text-gray-600 bg-gray-200 h-10 placeholder:text-zinc-400 indent-4" placeholder="Correo electronico" value={form.email} onChange={handleChange}/>
                <input type="password" name="password" id="password" className="w-full rounded-md text-gray-600 bg-gray-200 h-10 placeholder:text-zinc-400 indent-4" placeholder="Contraseña" value={form.password} onChange={handleChange}/>
                <a href="#" className="text-orange-500 text-right">Olvidé mi contraseña</a>
                <button type="submit" className="bg-orange-500 w-full rounded-full text-white py-2" disabled={loading}>{loading ? "INICIANDO SESIÓN" : "INICIAR SESIÓN"}</button>
                <button type="button" className="bg-gray-500 w-full rounded-full text-white py-2 mt-2" onClick={() => { const token = localStorage.getItem("access_token"); console.log("accessToken (localStorage):", token);}}>Imprimir accessToken</button>
                <h2 className="text-neutral-500 text-center">¿No tienes cuenta?</h2>
                <h2 className="text-stone-900 text-center">REGÍSTRATE</h2>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LogInPopUp;