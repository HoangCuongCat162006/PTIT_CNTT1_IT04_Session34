import type { Student } from "../utils/types";
type StateType = {
  value: Student;
  enable: boolean;
  id: string;
};
const initValue: StateType = {
  value: {
    id: "",
    name: "",
    age: 0,
    gender: "Nam",
    birthday: "",
    hometown: "",
    address: "",
  },
  enable: false,
  id: "",
};
type ActionType =
  | { type: "ENABLE"; payload: { value: Student; id: string } }
  | { type: "DISABLE" };
const formReducer = (state: StateType = initValue, action: ActionType) => {
  switch (action.type) {
    case "ENABLE":
      return {
        ...state,
        enable: true,
        value: action.payload.value,
        id: action.payload.id
      };
    case "DISABLE":
      return {
        ...state,
        enable: false,
      };
    default:
      return state;
  }
};
export default formReducer;
