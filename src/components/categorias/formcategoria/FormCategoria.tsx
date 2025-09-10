import { Navigate, useNavigate, useParams } from "react-router-dom"
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

function FormCategoria() {

    const navigate = useNavigate()
    const {id} = useParams<{id: string}>();
    

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    async function buscaPorId(id:string) {
        try {
            await buscar(`/categoria/${id}`, setCategoria)
        } catch (error: any) {
            alert('erro na busca id')
        }
    }

    useEffect(()=> {
        if(id !== undefined) {
            buscaPorId(id)
        }
    }, [id])


    function atualizaEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }


    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if (id !== undefined) {
            try {
                await atualizar(`/categoria`, categoria, setCategoria) 
                alert('atualizado com sucesso')
            } catch (error: any) {
            alert('erro ao atualizar')
        }
    }
else {
    try {
        await cadastrar(`/categoria`, categoria, setCategoria)
        alert('cadastrado com sucesso')
    } catch (error: any) {
        alert('erro ao cadastrar categoria')
    }
}
navigate('/categoria')
    }
    return (
        <div className="container flex flex-col mx-auto items-cebter w-1/2 gap-4 border-s-amber-100">
            <h1 className="text-center">Cadastrar Categoria</h1>
             <form className="flex flex-col items-center justify-center gap-4"
             onSubmit={gerarNovaCategoria}>
            <div className="flex flex-col gap-2 items-center justify-center ">
            <label htmlFor="tipoCategoria"></label>
            <input
            type="text"
            placeholder="Digite uma categoria"
            name="tipoCategoria"
            required
            className="border-2 border-slate-700 rounded w-64 p-2"
            value={categoria.tipoCategoria}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizaEstado(e)}
            />
            </div>
            <button 
            type="submit"
            className="rounded font-bold border-s-black hover:bg-green-400 p-2"
            >
                {id !== undefined ? 'editar categoria' : 'cadastrar'}
            </button>
            </form>
        </div>
    )
}
export default FormCategoria