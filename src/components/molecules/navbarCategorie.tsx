import React from 'react';

interface NavbarCategorieProps {
    img : string;
    title: string;
}


const NavbarCategorie: React.FC<NavbarCategorieProps> = ({ img, title }) => {
  const categories = [
  { id: 1, title: "ALAS Y CHUNKS" },
  { id: 2, title: "LOS OTROS FAVORITOS" },
  { id: 3, title: "PARA COMPARTIR" },
  { id: 4, title: "EXTRAS" },
  { id: 5, title: "POSTRES" },
  { id: 6, title: "BEBIDAS" },
];

const category = categories.find(cat => cat.title === title);
const link = category ? `/menu/${category.id}` : "#"
  return (
    <a href={link} className="flex items-center py-2 px-8 gap-2 text-sm md:text-base whitespace-nowrap shrink-0 cursor-pointer hover:bg-orange-600">
      <img
        src={img}
        alt=""
        className={`${title === "JUEGO" ? "invert" : ""} h-10 w-10 object-contain`}
      />
      <h1 className="truncate font-black">{title}</h1>
    </a>
  );
};

export default NavbarCategorie;
