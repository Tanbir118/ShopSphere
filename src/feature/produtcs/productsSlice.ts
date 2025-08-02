import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'
import type { Product } from '../../types'


interface ProductState{
    items:Product[]
    status: 'idle' | 'lodaing' | 'succeeded' | 'failed'
    error:string |null
}
const initialState :ProductState={items:[],status:'idle',error:null}

export const fetchProducts=createAsyncThunk('products/fetchProducts',async()=>{
    const res =await axios.get<Product[]>("https://fakestoreapi.com/products");
    return res.data
})
const productsSlice=createSlice({
    name:'products',
    initialState,
    reducers:{},
    extraReducers:builder=>{
        builder
        .addCase(fetchProducts.pending, state=>{state.status='lodaing'})
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.status='succeeded'
            state.items=action.payload
        })
        .addCase(fetchProducts.rejected,(state,action)=>{
            state.status='failed'
            state.error=action.error.message ?? 'failed to load'
        })
    }
})

export default productsSlice.reducer