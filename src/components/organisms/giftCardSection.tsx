import React from 'react';
import GiftCardSectionButton from '../atoms/giftCardSectionButton';

const GiftCardSection = () => {
    return (
        <section className="bg-cover bg-center min-h-[60vh] w-full flex flex-col justify-center items-center py-15 gap-4 font-black" style={{ backgroundImage: "url('https://gobuff.com/sv/_next/static/media/giftcards_desktop.58e0161a.png')" }}>
            <h1 className='text-white text-6xl'>BW GIFT CARDS</h1>
            <h1 className='text-white text-xl'>VERIFICAR EL SALDO DE TU GIFTCARD</h1>
            <GiftCardSectionButton/>
        </section>
    );
};

export default GiftCardSection;
