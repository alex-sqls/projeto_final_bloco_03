import { useEffect, useState } from "react";
import CardCategoria from "../cardcategoria/CardCategoria";
import { buscar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";


function ListaCategoria() {

    const [categoria, setCategoria] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategorias()    
    }, [categoria.length])

       async function buscarCategorias() {
        try {
            await buscar('/categoria', setCategoria)
        } catch (error: any) {
            alert('erro busca categoria') 
        }
    }
return (
        <>

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {(categoria.length === 0) && (
                            <span className="text-3xl text-center my-8">
                                Nenhuma categoria foi encontrada!
                            </span>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8">
                            {
                                categoria.map((categoria) => (
                                    <CardCategoria key={categoria.id} categoria={categoria}/>
                                ))
                            }
                    </div>
                </div>
            </div>
        </>
    )
}
export default ListaCategoria;