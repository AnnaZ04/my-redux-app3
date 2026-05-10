import {configureStore} from '@reduxjs/toolkit'
import counterReducer from './slices/exampleSlice'

export const store = configureStore({
    reducer:{
        counter:counterReducer,
    },
})