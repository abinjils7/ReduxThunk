import { configureStore } from "@reduxjs/toolkit";
import { Postreducer } from "./PostSlice";

const store = configureStore({
  reducer: {
    Posts: Postreducer,
}
});


export default store;
