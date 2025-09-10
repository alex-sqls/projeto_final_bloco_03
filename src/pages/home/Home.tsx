import ListaCategoria from "../../components/categorias/listacategoria/ListaCategoria"
import ModalCategoria from "../../components/categorias/modalcategoria/ModalCategoria"


function Home() {
    return (
        <>
            <div className="bg-red-300 flex justify-center h-[70vh]">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            Seja Bem Vindo a nossa farmacia!
                        </h2>
                        <p className='text-xl'>
                            Sua categorias de medicamentos 💊
                        </p>

                        <div className="flex justify-around gap-4">
                              <ModalCategoria />
                        </div>
                    </div>

                    <div className="flex justify-center items-center">
                        <img
                            src="https://images.vexels.com/media/users/3/208407/isolated/preview/7ad2615dc81ce96bf6618e9a48ee5b3b-icone-de-sacola-de-farmacia.png"
                            alt="Imagem Representa Farmacia "
                            className='w-2/3 h-[50vh] '
                        />
                    </div>
                </div>
            </div>

              <ListaCategoria />
        </>
    )
}

export default Home