import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import React, { useEffect } from "react";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import type { RootType } from "../store/store";
import type { Student } from "../utils/types";

const StudentList: React.FC = () => {
  const { students,fix } = useSelector((state: RootType) => state);
  const dispatch = useDispatch();
  const handleDelete = (id: string) => {
    Swal.fire({
      title: "Bạn có chắc muốn xoá sinh viên này?",
      showDenyButton: true,
      confirmButtonText: "Xác nhận",
      denyButtonText: `Huỷ`,
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch({ type: "DELETE", payload: id });
        Swal.fire("Xoá thành công!", "", "success");
      }
    });
  };
  const handleEdit = (s: Student, id :string)=>{
    dispatch({type: "ENABLE", payload: {value: s, id: id} })
    console.log(fix);
  }
  const realStudents = students.filtering
    ? [...students.filtered]
    : [...students.all];
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Mã sinh viên</TableCell>
            <TableCell>Tên sinh viên</TableCell>
            <TableCell>Tuổi</TableCell>
            <TableCell>Giới tính</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {realStudents.length !== 0 ? (
            realStudents.map((s, i) => (
              <TableRow key={s.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{s.id}</TableCell>
                <TableCell>{s.name}</TableCell>
                <TableCell>{s.age}</TableCell>
                <TableCell>{s.gender}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="contained" color="error">
                      Xem
                    </Button>
                    <Button variant="contained" color="warning" 
                    onClick={()=>handleEdit(s, s.id)}>
                      Sửa
                    </Button>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => handleDelete(s.id)}>
                      Xóa
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} align="center">
                Không có sinh viên nào
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StudentList;
