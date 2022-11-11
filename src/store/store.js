import { configureStore } from '@reduxjs/toolkit';
import { uiSlice,dataSlice } from './';


export const store = configureStore({
    reducer: {
        ui:       uiSlice.reducer,
        data:     dataSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
    })
})
