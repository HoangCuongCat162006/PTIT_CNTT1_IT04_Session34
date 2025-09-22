import studentReducer from "../reducers/StudentReducers";
import { combineReducers, createStore } from "redux";
import formReducer from "../reducers/FormReducer";
const rootReducers = combineReducers({
  students: studentReducer,
  fix: formReducer
});
export type RootType = ReturnType<typeof rootReducers>;
const store = createStore(rootReducers);

export default store;
