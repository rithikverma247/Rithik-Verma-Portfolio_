import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
    headerLoaded: boolean;
    loaderEnded:boolean;
}

const initialState: InitialState = {
    headerLoaded: false,
    loaderEnded: false,
}

export const Reducer = createSlice({
    name: 'reducer',
    initialState,
    reducers: {
        // Correcting the syntax for reducer function
        updateHeaderLoaded: (state, action: PayloadAction<boolean>) => {
            state.headerLoaded = action.payload;
        },
        updateLoaderComplete:(state, action: PayloadAction<boolean>) => {
            state.loaderEnded = action.payload;
        },
    }
})

// Action creators are generated for each case reducer function
export const { updateHeaderLoaded,updateLoaderComplete } = Reducer.actions;

export default Reducer.reducer;
