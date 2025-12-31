import React from 'react';
import AboutUsCard from '../molecules/aboutUsCard';

const AboutUs = () => {
    return (
        <div className="bg-cover bg-center min-h-[60vh] w-full flex flex-col py-15 gap-4 font-black" style={{ backgroundImage: "url('/sectionBackground.png')" }}>
            <div className='w-10/12 flex flex-col mx-auto gap-8'>
            <div className='grid grid-cols-2 gap-8'>
                <div className='gap-4 flex flex-col'>
                    <h1 className='text-orange-500 text-2xl'>NUESTRA HISTORIA</h1>
                    <h1 className='text-white font-medium'>Buffalo Wings nació el 17 de junio del 2003 en un pequeño local de 76 mts2 en la Zona Rosa y contaba nada más con 7 mesas. <br/>
                        En BW nos orgullece decir que somos una marca 100% salvadoreña que se enfoca en brindar siempre el mejor servicio para que nuestros clientes puedan disfrutar de nuestras salsas Adictivas y Originales en un ambiente único <br/>
                        Aquí los cubiertos son opcionales, queremos que cada cliente se sienta libre de ser como son y que nadie los juzgue por comer con las manos: ¡Chuparse los dedos SÍ está permitido! <br/>
                        El Buffalito quiere seguir volando y queremos que tú también seas parte de esta aventura y de la invasión Buffalo Wings, Los Expertos en Alitas</h1>
                </div>
                <img src="https://gobuff.com/sv/_next/static/media/aboutus.a3233c23.png" alt="" />
            </div>
            <div className='grid grid-cols-3 gap-4'>
                <AboutUsCard title={'22 AÑOS'} text={'Buffalo Wings The Chicken Wings Experts nace el 2003 en El Salvador, buscando que nuestros Aleros vivan una experiencia única para disfrutar de las alitas más adictivas.'}/>
                <AboutUsCard title={'4 PAÍSES'} text={'4 países: Llevamos nuestras más de 10 salsas originales a 4 países en Latinoamérica: El Salvador, Colombia, Nicaragua y Guatemala'}/>
                <AboutUsCard title={'50+'} text={'sucursales: ¡Queremos seguir creciendo y llevando la invasión BW más cerca de ti!'}/>
            </div>
            </div>

            {/* Mapa personalizado de Buffalo Wings El Salvador con varios pines */}
            <div style={{ zIndex: 1, position: 'relative', height: '480px', width: '100%' }}>
                <iframe
                    title="Buffalo Wings El Salvador - Mapa de sucursales"
                    src="https://www.google.com/maps/d/u/0/embed?mid=1WHhgKxOPgavOblcQm0WoisDbTer4qiE&ehbc=2E312F"
                    width="100%"
                    height="100%"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ border: 0 }}
                ></iframe>
            </div>
        </div>
    );
};

export default AboutUs;
