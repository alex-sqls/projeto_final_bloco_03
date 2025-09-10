import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({categoria} : CardCategoriaProps) {
    return (
        <div className='border-slate-900 border 
            flex flex-col rounded overflow-hidden justify-between'>
                
            <div>
                <div className='p-4 '>
                    <h3 className='text-lg font-semibold uppercase'>Categoria</h3>
                    <p>{categoria.id}</p>
                    <p>{categoria.tipoCategoria}</p>
                    
                </div>
            </div>
            <div className="flex">
                <Link to={`/editarcategoria/${categoria.id}`} className='w-full text-white bg-indigo-400 
                    hover:bg-indigo-800 flex items-center justify-center py-2'>
                    <button>Editar</button>
                </Link>
                <Link to={`/deletarcategoria/${categoria.id}`} className='text-white bg-red-400 
                    hover:bg-red-700 w-full flex items-center justify-center'>
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    )
}

export default CardCategoria