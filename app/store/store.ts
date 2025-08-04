import { configureStore } from '@reduxjs/toolkit';
import reducer from './reducer'; // Replace with the actual path to your reducer

export const store = configureStore({
    reducer: {
        home: reducer, // Adjust as needed
    }
});

// Define RootState as the return type of store.getState
export type RootState = ReturnType<typeof store.getState>;
