import { configureStore, createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: { name: "Guest", token: "demo-jwt-token", lang: "ru" },
  reducers: {
    login: (state, action) => {
      state.name = action.payload.name;
      state.token = `jwt-${Date.now()}`;
    },
    setLang: (state, action) => {
      state.lang = action.payload;
    },
  },
});

export const { login, setLang } = userSlice.actions;

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
  },
});
