import React from 'react';
import Carrousel from '../organisms/carrousel';
import ProductsSection from '../organisms/productsSection';
import GiftCardSection from '../organisms/giftCardSection';
import PointsSection from '../organisms/pointsSection';

const HomePage = () => {
    return (
        <>
            <Carrousel images={["https://gobuff-assets.nyc3.digitaloceanspaces.com/banners/324_Imagen Inicio BW_Promo 1_1600x700px.jpg", "https://gobuff-assets.nyc3.digitaloceanspaces.com/banners/80_Imagen Inicio BW_Promo 2_1600x700px.jpg",]} />
            <ProductsSection />
            <GiftCardSection />
            <PointsSection />
        </>
    );
};

export default HomePage;
