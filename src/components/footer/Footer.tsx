import {FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";
import { useContext, type ReactNode } from "react";


function Footer() {
  const data = new Date().getFullYear();


  let component: ReactNode

    component = (
      <div className="bg-sky-700 hover:bg-sky-800 text-white py-4 flex flex-col items-center gap-2">
      <p className="text-sm">
        Farmacia Gen | Copyright {data}
      </p>
      <p className="text-sm">Acesse nossas redes sociais</p>
      <div className="flex gap-4">
        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
          <LinkedinLogoIcon size={32} weight="fill" />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          <InstagramLogoIcon size={32} weight="fill" />
        </a>
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
          <FacebookLogoIcon size={32} weight="fill" />
        </a>
      </div>
    </div>
    )

  return (
    <>
    {component}
    </>
  );
}

export default Footer;
