import { useContext, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";




function Navbar() {

  let component: ReactNode

    component = (
      <div className="w-full bg-sky-700 hover:bg-sky-800 text-white flex justify-center py-4">
        <div className="container flex justify-between text-lg">
          <Link to='/home' className="text-2xl font-bold">Farmacia Gen</Link>
          <div className="flex gap-4">
            <Link to='/categoria' className='hover:underline'>Categoria</Link>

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
