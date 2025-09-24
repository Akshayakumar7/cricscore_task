import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../srore/slice/authSlice';
import userReducer from '../srore/slice/userSlice';


export const store = configureStore({
    reducer: {
        auth: authReducer,
        user: userReducer,
    },
});
