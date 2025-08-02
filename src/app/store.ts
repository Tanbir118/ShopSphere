import { configureStore } from "@reduxjs/toolkit";
import productsReucer from '../feature/produtcs/productsSlice'
import cartReducer from '../feature/cart/cartSlice'

export const store =configureStore({
    reducer:{
        products:productsReucer,
        cart:cartReducer,
    }
})
export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch;