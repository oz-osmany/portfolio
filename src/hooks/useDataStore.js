import { useDispatch, useSelector } from 'react-redux';
import { sendData,deleteData } from '../store';


export const useDataStore = () => {

    const dispatch=useDispatch();
    const { 
        // address,
        // description,
        // image,
        // tecnologias,
        // title,
        send
    } = useSelector( state => state.data );
    
    const datos=(valores)=>{
        
        dispatch(sendData(valores))
    }
    const deleteD=()=>{
        dispatch(deleteData())
    }
    return {
        //* Propiedades
        // address,
        // description,
        // image,
        // tecnologias,
        // title,
        send,
        //* Métodos
        deleteD,
        datos,
        
    }

}