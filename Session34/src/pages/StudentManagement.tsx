import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useSelector } from 'react-redux';
import type { RootType } from '../store/store';

const StudentManagement = () => {
  // const [students, setStudents] = useState<Student[]>([
  //   { id: 'SV001', name: 'Nguyễn Văn A', age: 20, gender: 'Nam' },
  //   { id: 'SV002', name: 'Nguyễn Văn B', age: 21, gender: 'Nữ' },
  //   { id: 'SV003', name: 'Nguyễn Văn C', age: 19, gender: 'Nam' },
  // ]);

  // const handleAddStudent = (student: Student) => {
  //   setStudents([...students, student]);
  // };

  // const handleSearch = (keyword: string) => {
  //   setStudents((prev) =>
  //     prev.filter((s) => s.name.toLowerCase().includes(keyword.toLowerCase())),
  //   );
  // };
const {students} = useSelector((state : RootType)=>state)

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar  />
        <StudentList students={students} />
      </div>
      <StudentForm  />
    </div>
  );
};

export default StudentManagement;
