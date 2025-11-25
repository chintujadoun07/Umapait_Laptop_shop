import { createStore, applyMiddleware, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import { cartReduser } from "./redusers/cartItemReducer";

const rootReducer = combineReducers({
  cart: cartReduser
});

const store = createStore(
  rootReducer,
  {},
  applyMiddleware(thunk)
);

export default store;
