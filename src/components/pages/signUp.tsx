import React, { useState } from 'react';
import { useSignUp } from '../../hooks/useSignUp';

const SignUp = () => {
    const { signUp, loading, error, success } = useSignUp();
    const [form, setForm] = useState({
        username: "",
        email:"",
        password:"",
        first_name: "",
        last_name: "",
        role: "customer",
        phone: "",
        birthday: "",
        dui: "",
        gender: ""
    });
    const [repeatPassword, setRepeatPassword] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (form.password !== repeatPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }
        const payload = { ...form};
        if (!payload.username) {
            payload.username = Math.random().toString(36).slice(2) + Date.now();
        }
        signUp(payload)
    }
    return (
        <div className='flex justify-center my-12'>
            <form className='w-10/12 flex flex-col gap-6' onSubmit={handleSubmit}>
                <div>
                    <h1 className='text-orange-500 font-black text-3xl'>CREAR UNA CUENTA</h1>
                    <h2 className='text-zinc-500 font-black text-2xl'>Al crear tu cuenta podrás realizar tus órdenes para pasar a recoger a tu sucursal de Buffalo Wings favorita.</h2>
                </div>
                <div className='flex flex-col px-4 justify-center'>
                    <div>
                        <h1 className='text-gray-600 font-black text-2xl border-b-2 border-orange-500 w-fit py-2 mb-6'>INFORMACION GENERAL</h1>
                    </div>
                    <div className='grid grid-cols-2 gap-7'>
                        <div className='flex flex-col gap-2'>
                            <h1>* NOMBRES</h1>
                            <input type="text" name="first_name" value={form.first_name} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* APELLIDOS</h1>
                            <input type="text" name="last_name" value={form.last_name} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* TELÉFONO</h1>
                            <input type="text" name="phone" value={form.phone} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* EMAIL</h1>
                            <input type="text" name="email" value={form.email} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* DUI</h1>
                            <input type="text" name="dui" value={form.dui} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* CUMPLEAÑOS</h1>
                            <input type="date" name="birthday" value={form.birthday} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="gender">GÉNERO</label>
                                <select id="pais" name="gender" value={form.gender} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10'>
                                <option value="sv">Mujer</option>
                                <option value="mx">Hombre</option>
                                </select>

                        </div>                        
                    </div>
                    <div className='grid grid-cols-2 gap-7 mt-8'>
                        <div className='flex flex-col gap-2'>
                            <h1>* CONTRASEÑA</h1>
                            <input type="password" name="password" value={form.password} onChange={handleChange} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1>* REPETIR CONTRASEÑA</h1>
                            <input type="password" name="repeat_password" value={repeatPassword} onChange={e=> setRepeatPassword(e.target.value)} className='border border-stone-300 bg-gray-200 w-full rounded h-10' />
                        </div>
                    </div>
                    <div className='flex flex-col items-center w-5/12 mx-auto py-10 gap-4'>
                        <h1>Al crear tu cuenta estás aceptando nuestros Términos y condiciones</h1>
                        <button type="submit" className='bg-orange-500 text-white rounded-full cursor-pointer w-full h-10 font-black' disabled={loading}>{loading ? "CREANDO CUENTA" : "CREAR CUENTA"}</button>
                        {error && <span className="text-red-500">{error}</span>}
                        {success && <span className="text-green-500">Usuario creado correctamente</span>}
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SignUp;
