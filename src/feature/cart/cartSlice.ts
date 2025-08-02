import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem,Product } from "../../types";
interface CartState{
    items:CartItem[]
}

const initialState:CartState={items:[]}

const cartSlice=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addtoCart(state,action:PayloadAction<Product>){
            const existing=state.items.find(i=>i.id===action.payload.id)
            if (existing) existing.quantity+=1
            else state.items.push({...action.payload,quantity:1})
        },
        removeFromCart(state,action:PayloadAction<number>){
            state.items=state.items.filter(i=>i.id!==action.payload)
        }
    }
})
export const {addtoCart,removeFromCart}=cartSlice.actions;
export default cartSlice.reducer;