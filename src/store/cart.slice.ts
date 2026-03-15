import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadState } from './storage';

export const CART_PERSISTENT_STATE = 'cartData';


export interface CartItem {
	id: number,
	count: number
}

export interface CartState {
    items: CartItem[]
}

const initialState : CartState = loadState<CartState>(CART_PERSISTENT_STATE) ?? { items: [] };

export const cartSlice = createSlice({
	name: 'cart',
	initialState: initialState,
	reducers:{
		clean: (state) => {
			state.items = [];
		},
		add: (state, action: PayloadAction<number>) => {
			const existItem = state.items.find(f => f.id === action.payload);
			if (!existItem){
				state.items.push({ id: action.payload, count: 0 });
			}
			state.items.map(i => {
				if(i.id === action.payload) {
					i.count++;
				}
				return i;
			});
		},
		remove: (state, action: PayloadAction<number>) => {
			state.items.map(i => {
				if(i.id === action.payload) {
					i.count--;
				}
				return i;
			});
			state.items = state.items.filter(i => i.count > 0);
		},
		delete: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter(i => i.id !== action.payload);
		}
	}
});

export default cartSlice.reducer;
export const cartActions = cartSlice.actions;