import { Button, TextField } from "@mui/material";

import React from "react";
import { useDispatch } from "react-redux";

const Toolbar: React.FC = () => {
  const [keyword, setKeyword] = React.useState("");
  const dispatch = useDispatch();
  const handleSearch = () => {
    if (keyword === "") {
      dispatch({ type: "LOAD" });
    } else {
      dispatch({ type: "SEARCH", payload: keyword });
    }
  };
  return (
    <div className="flex justify-between mb-4">
      <Button variant="contained" color="primary" onClick={()=>dispatch({type: "DISABLE"})}>
        Thêm mới sinh viên
      </Button>
      <div className="flex gap-2">
        <TextField
          size="small"
          placeholder="Search Here"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <Button variant="contained" onClick={handleSearch}>
          Tìm kiếm
        </Button>
        <Button variant="outlined">Sắp xếp</Button>
      </div>
    </div>
  );
};

export default Toolbar;
