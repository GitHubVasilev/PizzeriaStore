import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loadState } from './storage';
import axios, { AxiosError } from 'axios';
import type { LoginResponse } from '../interfaces/auth.interface';
import { PREFIX } from '../helpers/API';
import type { Profile } from '../interfaces/user.interface';
import type { RootState } from './store';
import type { RegisterResponse } from '../interfaces/register.interface';

export const JWT_PERSISTENT_STATE = 'userData';

export interface UserPersistentState {
    jwt: string | null
}

export interface UserState {
    jwt: string | null;
	profile?: Profile
	loginErrorMessage?: string,
	registerErrorMessage?: string
}

const initialState : UserState = {
	jwt: loadState<UserPersistentState>(JWT_PERSISTENT_STATE)?.jwt ?? null
};

export const login = createAsyncThunk('auth/login', 
	async (params: { email: string, password: string }) => {
		try {
			const { data } = await axios.post<LoginResponse>(`${PREFIX}/auth/login`, params);
			return data;
		} catch(e) {
			if (e instanceof AxiosError) {
				throw new Error(e.response?.data.message);
			}
		}
	}
);

export const profile = createAsyncThunk<Profile, void, {state: RootState}>('user/profile', 
	async (_, thunkApi) => {
		const jwt = thunkApi.getState().user.jwt;
		const profile = await axios.get<Profile>(`${PREFIX}/user/profile`, {
			headers: {
				'Authorization': `Bearer ${jwt}` 
			}
		});
		return profile.data;
	}
);

export const register = createAsyncThunk('auth/register', 
	async (params: { name: string, email: string, password: string }) => {
		try {
			const { data } = await axios.post<RegisterResponse>(`${PREFIX}/auth/register`, params);
			return data;
		} catch(e) {
			if (e instanceof AxiosError) {
				throw new Error(e.response?.data.message);
			}
		}
	}
);

export const userSlice = createSlice({
	name: 'user',
	initialState: initialState,
	reducers:{
		logout: (state) => {
			state.jwt = null;
			state.profile = undefined;
		},
		clearLoginError: (state) => {
			state.loginErrorMessage = undefined;
		},
		clearRegisterError: (state) => {
			state.registerErrorMessage = undefined;
		}
	}, 
	extraReducers: (builder) => {
		builder.addCase(login.fulfilled, (state, action) => {
			if (action.payload) {
				state.jwt = action.payload.access_token;
			}
		});
		builder.addCase(profile.fulfilled, (state, action) => {
			if (action.payload) {
				state.profile = action.payload;
			}
		});
		builder.addCase(login.rejected, (state, action) => {
			state.loginErrorMessage = action.error.message;
		});
		builder.addCase(register.fulfilled, (state, action) => {
			if (action.payload) {
				state.jwt = action.payload.access_token;
			}
		});
		builder.addCase(register.rejected, (state, action) => {
			state.registerErrorMessage = action.error.message;
		});
	}
});

export default userSlice.reducer;
export const userActions = userSlice.actions;