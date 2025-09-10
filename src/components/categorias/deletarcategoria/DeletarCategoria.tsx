import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { useEffect, useState } from "react"
import { buscar, deletar } from "../../../services/Service"

function DeletarCategoria() {

    const navigate = useNavigate()

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    const { id } = useParams<{ id: string }>()

    

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categoria/${id}`, setCategoria)

        } catch (error: any) {
            alert('ERRO AO BUSCAR ID')
        }
    }


    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarCategoria() {
        

        try {
            await deletar(`/categoria/${id}`)

            alert('Postagem apagada com sucesso')

        } catch (error: any) {
            alert('erro ao apagar')
        }

        retornar()
    }

    function retornar() {
        navigate("/home")
    }

    return (
        <div className="container w-1/3 mx-auto">
            <h1 className="text-4x1 text-center my-4">Deletar postagem</h1>

            <p className="text-center font-bold mb-4">Voce tem certeza que deseja apagar a postagem a seguir?</p>

            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
                <header
                className="py-2 px-6 bg-indigo-600 text-white font-bold text-2xl">
                    Categoria
                </header>
                <div className="p-4">
                    <p className="text-xl h-full">{categoria.tipoCategoria}</p>
                </div>
                <div className="flex">
                    <button
                    className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2"
                    onClick={retornar}
                    >Nao</button>
                <button
                className="w-full text-slate-100 bg-indigo-400 hover:bg-indigo-600 flex items-center justify-center"
                onClick={deletarCategoria}
                >Sim</button>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria;