
import { createSlice } from '@reduxjs/toolkit';

export const dataSlice = createSlice({
    name: 'data',
    initialState: {
        send:[
        //      address:"",
        // description:"",
        // image:"",
        // tecnologias:"",
        // title: "",
        ]
       

    },
    reducers: {
        sendData: ( state,{payload} ) => {
            // state.address = payload.address;
            // state.description = payload.description;
            // state.image = payload.image;
            // state.tecnologias = payload.tecnologias;
            // state.title = payload.title;
            state.send.push(payload)
        },
        deleteData:(state)=>{
            state.send=[];
        }
       
    }
});


// Action creators are generated for each case reducer function
export const { sendData,deleteData } = dataSlice.actions;

