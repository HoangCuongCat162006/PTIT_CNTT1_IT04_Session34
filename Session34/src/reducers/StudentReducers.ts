import type { Student } from "../utils/types";
type StudentType = {
  all: Student[];
  filtered: Student[];
  filtering: boolean;
};
const initStudents = {
  all: [
    { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
    { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
    { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
  ],
  filtered: [
    { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
    { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
    { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
  ],
  filtering: false,
};
type ActionType =
  | { type: "ADD"; payload: Student }
  | { type: "DELETE"; payload: string }
  | { type: "SEARCH"; payload: string }
  | { type: "UPDATE"; payload: { oldID: string; newValue: Student } }
  | { type: "LOAD" };

const studentReducer = (
  state: StudentType = initStudents,
  action: ActionType
) => {
  switch (action.type) {
    case "ADD":
      return {
        ...state,
        all: [...state.all, action.payload],
      };
    case "DELETE":
      return {
        ...state,
        all: state.all.filter((s) => s.id !== action.payload),
        filtered: state.filtered.filter((s) => s.id !== action.payload),
      };
    case "SEARCH":
      return {
        ...state,
        filtered: state.all.filter((s) =>
          s.name.toLowerCase().includes(action.payload.toLocaleLowerCase())
        ),
        filtering: true,
      };
      return state;
    case "UPDATE":
      return {
        ...state,
        all: state.all.map((s) =>
          s.id === action.payload.oldID ? action.payload.newValue : s
        ),
      };
    case "LOAD":
      return {
        ...state,
        filtering: false,
      };
    default:
      return state;
  }
};
export default studentReducer;
