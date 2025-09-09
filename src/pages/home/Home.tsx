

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
                            Crie suas categorias de medicamentos 💊
                        </p>

                        <div className="flex justify-around gap-4">
                             {/* <ModalCategoria /> */}
                        </div>
                    </div>

                    <div className="flex justify-center ">
                        <img
                            src="https://idec.org.br/sites/default/files/dicasedireitos/imagem_noticia_1_0.png"
                            alt="Imagem Representa Farmacia "
                            className='w-2/3'
                        />
                    </div>
                </div>
            </div>

             {/* <ListaCategoria /> */}
        </>
    )
}

export default Home