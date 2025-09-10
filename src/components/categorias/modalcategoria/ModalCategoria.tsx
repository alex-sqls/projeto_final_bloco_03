import Popup from "reactjs-popup";
import FormCategoria from "../formcategoria/FormCategoria";


function ModalCategoria() {
    return (
        <>
        <div className="bg-amber-200">
        <Popup
            trigger={
                <button className="border rounded px-4 text-cyan-800">
                    Nova categoria
                </button>
            }
            modal
            contentStyle={{
                borderRadius: '1em',
                padding: '2em',
                background: 'orange',
                color: 'black',
                width: '600px', 
            }}
            >
                <FormCategoria />
            </Popup>
            </div>
        </>
    )
}

export default ModalCategoria