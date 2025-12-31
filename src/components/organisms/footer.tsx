import React from 'react';

const Footer = () => {
    return (
        <div className='bg-red-900 py-6'>
            <div className='grid grid-cols-[35%_40%_25%] w-10/12 mx-auto'>
                <div className='flex gap-10'>
                    <img src={"/FooterIcon.svg"} alt="Footer icon" />
                    <div className='flex flex-col text-start gap-4 text-white'>
                        <h1 className='font-black'>NAVEGAR</h1>
                        <div className="font-normal">
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>ACERCA DE</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>SUCURSALES</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>CONTACTANOS</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>TERMINOS Y CONDICIONES</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>POLITICA DE PRIVACIDAD</h1>
                        </div>
                    </div>
                </div>
                
                <div>
                    <div className='flex flex-col text-start gap-4 text-white border-x-2 px-20 pb-10 border-white'>
                        <h1 className='font-black'>NUESTRO MENU</h1>
                        <div className="font-normal">
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>ALAS Y CHUNKS</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>LOS OTROS FAVORITOS</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>PARA COMPARTIR</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>EXTRAS</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>BEBIDAS</h1>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='flex flex-col text-start gap-4 px-20 text-white'>
                        <h1 className='font-black'>TU CUENTA</h1>
                        <div className="font-normal">
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>INICIAR SESION</h1>
                            <h1 className='text-white hover:text-orange-600 transition-colors cursor-pointer'>REGISTRARSE</h1>
                            <h1 className='text-white'>Aceptamos:</h1>
                             <img src="/PaymentMethods.svg" alt="Métodos de pago" className='w-[350px] h-auto mt-4 mx-auto block scale-150' />
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default Footer;
