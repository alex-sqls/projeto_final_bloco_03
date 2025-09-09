import { useContext, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";




function Navbar() {

  let component: ReactNode

    component = (
      <div className="w-full bg-indigo-900 text-white flex justify-center py-4">
        <div className="container flex justify-between text-lg">
          Farmacia Gen
          <div className="flex gap-4">
            Listar Categorias
          </div>
        </div>
      </div>
    )
  
  return (
    <>
      {component}
    </>
  );
}

export default Navbar;
