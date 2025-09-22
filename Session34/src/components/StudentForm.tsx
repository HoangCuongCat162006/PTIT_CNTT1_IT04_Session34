import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";

import React, { useEffect } from "react";
import type { Student } from "../utils/types";
import { useDispatch, useSelector } from "react-redux";
import type { RootType } from "../store/store";
import Swal from "sweetalert2";

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC = () => {
  const { students, fix } = useSelector((state: RootType) => state);
  const dispatch = useDispatch();
  const [form, setForm] = React.useState<Student>({
    id: "",
    name: "",
    age: 0,
    gender: "Nam",
    birthday: "",
    hometown: "",
    address: "",
  });

  const [validation, setValidation] = React.useState({
    id: {
      msg: "",
      status: false,
    },
    name: {
      msg: "",
      status: false,
    },
    age: {
      msg: "",
      status: false,
    },
    gender: {
      msg: "",
      status: false,
    },
    birthday: {
      msg: "",
      status: false,
    },
    hometown: {
      msg: "",
      status: false,
    },
    address: {
      msg: "",
      status: false,
    },
  });

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    let isValid = true;
    const errors = { ...validation };
    if (fix.enable) {
      if (!form.name) {
        errors.name = {
          msg: "Tên sinh viên không được để trống",
          status: true,
        };
        isValid = false;
      } else if (
        students.all.some(
          (s) =>
            s.name.toLowerCase() === form.name.toLowerCase() && s.id !== form.id
        )
      ) {
        errors.name = { msg: "Tên sinh viên đã tồn tại", status: true };
        isValid = false;
      } else {
        errors.name = { msg: "", status: false };
      }
    } else {
      if (!form.id) {
        errors.id = { msg: "Mã sinh viên không được để trống", status: true };
        isValid = false;
      } else if (students.all.some((s) => s.id === form.id)) {
        errors.id = { msg: "Mã sinh viên đã tồn tại", status: true };
        isValid = false;
      } else {
        errors.id = { msg: "", status: false };
      }

      if (!form.name) {
        errors.name = {
          msg: "Tên sinh viên không được để trống",
          status: true,
        };
        isValid = false;
      } else if (
        students.all.some(
          (s) => s.name.toLowerCase() === form.name.toLowerCase()
        )
      ) {
        errors.name = { msg: "Tên sinh viên đã tồn tại", status: true };
        isValid = false;
      } else {
        errors.name = { msg: "", status: false };
      }
    }

    if (form.age <= 0) {
      errors.age = { msg: "Tuổi sinh viên không được nhỏ hơn 0", status: true };
      isValid = false;
    } else {
      errors.age = { msg: "", status: false };
    }

    const today = new Date();
    const birthDate = new Date(form.birthday);
    if (birthDate > today) {
      errors.birthday = {
        msg: "Ngày sinh không được là ngày trong tương lai",
        status: true,
      };
      isValid = false;
    } else if (!form.birthday) {
      errors.birthday = {
        msg: "Ngày sinh không được để trống",
        status: true,
      };
      isValid = false;
    } else {
      errors.birthday = { msg: "", status: false };
    }
    if (!form.hometown) {
      errors.hometown = { msg: "Nơi sinh không được để trống", status: true };
      isValid = false;
    } else {
      errors.hometown = { msg: "", status: false };
    }
    if (!form.address) {
      errors.address = { msg: "Địa chỉ không được để trống", status: true };
      isValid = false;
    } else {
      errors.address = { msg: "", status: false };
    }

    setValidation(errors);

    if (isValid) {
      if (fix.enable) {
        dispatch({
          type: "UPDATE",
          payload: { oldID: fix.id, newValue: form },
        });
        Swal.fire({
          title: "Sửa thành công!",
          icon: "success",
          draggable: false,
        });
        dispatch({ type: "LOAD" });
      } else {
        dispatch({ type: "ADD", payload: form });
        Swal.fire({
          title: "Thêm thành công!",
          icon: "success",
          draggable: false,
        });
        dispatch({ type: "LOAD" });
      }
      setForm({
        id: "",
        name: "",
        age: 0,
        gender: "Nam",
        birthday: "",
        hometown: "",
        address: "",
      });
      setValidation({
        id: {
          msg: "",
          status: false,
        },
        name: {
          msg: "",
          status: false,
        },
        age: {
          msg: "",
          status: false,
        },
        gender: {
          msg: "",
          status: false,
        },
        birthday: {
          msg: "",
          status: false,
        },
        hometown: {
          msg: "",
          status: false,
        },
        address: {
          msg: "",
          status: false,
        },
      });
    }
  };
  useEffect(() => {
    if (fix.enable) {
      setForm(fix.value);
    }else{
        setForm({
        id: "",
        name: "",
        age: 0,
        gender: "Nam",
        birthday: "",
        hometown: "",
        address: "",
      });
    }
  }, [fix]);
  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label={validation.id.status ? validation.id.msg : "Mã Sinh Viên"}
          name="id"
          value={form.id}
          error={validation.id.status}
          onChange={handleChange}
          fullWidth
          disabled={fix.enable}
        />
        <TextField
          label={validation.name.status ? validation.name.msg : "Tên Sinh Viên"}
          name="name"
          value={form.name}
          error={validation.name.status}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          label={validation.age.status ? validation.age.msg : "Tuổi"}
          name="age"
          type="number"
          value={form.age}
          error={validation.age.status}
          onChange={handleChange}
          fullWidth
        />

        <Select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          fullWidth
          error={validation.gender.status}>
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>

        <TextField
          type="date"
          label={
            validation.birthday.status ? validation.birthday.msg : "Ngày Sinh"
          }
          name="birthday"
          value={form.birthday}
          error={validation.birthday.status}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          label={
            validation.hometown.status ? validation.hometown.msg : "Nơi Sinh"
          }
          name="hometown"
          value={form.hometown}
          error={validation.hometown.status}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          label={validation.address.status ? validation.address.msg : "Địa Chỉ"}
          name="address"
          value={form.address}
          error={validation.address.status}
          onChange={handleChange}
          fullWidth
        />

        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default StudentForm;
