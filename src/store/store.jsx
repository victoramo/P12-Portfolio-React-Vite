import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../reducers/themeReducer";

const store = configureStore({
  reducer: {
    themeReducer, // ✅ identique, donc state.themeReducer fonctionne
  },
  devTools: !import.meta.env.PROD, // ✅ Vite (true en dev, false en prod)
});

export default store;
