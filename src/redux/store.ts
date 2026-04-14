import { configureStore } from "@reduxjs/toolkit";
import { patientApi } from "./api/patientApi";
import { authApi } from "./api/authApi";
import { appointmentApi } from "./api/appointmentApi";
import { radiographApi } from "./api/radiographApi";
import availabilityReducer from "./slices/availabilitySlice";

export const store = configureStore({
  reducer: {
    availability: availabilityReducer,
    [patientApi.reducerPath]: patientApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [appointmentApi.reducerPath]: appointmentApi.reducer,
    [radiographApi.reducerPath]: radiographApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(patientApi.middleware)
      .concat(authApi.middleware)
      .concat(appointmentApi.middleware)
      .concat(radiographApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
