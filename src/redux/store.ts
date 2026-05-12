import { configureStore } from "@reduxjs/toolkit";
import { patientApi } from "./api/patientApi";
import { authApi } from "./api/authApi";
import { appointmentApi } from "./api/appointmentApi";
import { radiographApi } from "./api/radiographApi";
import availabilityReducer from "./slices/availabilitySlice";
import { diagnosisApi } from "./api/diagnosisApi";
import { notificationApi } from "./api/notificationApi";
import { notificationPreferenceApi } from "./api/notificationPreferenceApi";

export const store = configureStore({
  reducer: {
    availability: availabilityReducer,
    [patientApi.reducerPath]: patientApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [appointmentApi.reducerPath]: appointmentApi.reducer,
    [radiographApi.reducerPath]: radiographApi.reducer,
    [diagnosisApi.reducerPath]: diagnosisApi.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
    [notificationPreferenceApi.reducerPath]: notificationPreferenceApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(patientApi.middleware)
      .concat(authApi.middleware)
      .concat(appointmentApi.middleware)
      .concat(radiographApi.middleware)
      .concat(diagnosisApi.middleware)
      .concat(notificationApi.middleware)
      .concat(notificationPreferenceApi.middleware),
});
    

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
