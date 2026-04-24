import { useState } from "react";

export default function Home() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", course: "Math", progress: 70 },
    { id: 2, name: "Priya", course: "Science", progress: 85 },
  ]);

  const addStudent = () => {
    setStudents([
      ...students,
      {
        id: students.length + 1,
        name: "New Student",
        course: "English",
        progress: 50,
      },
    ]);
  };

  return (
    <div className="p-6">
      <button onClick={addStudent} className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
        Add Student
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((s) => (
          <div key={s.id} className="p-4 bg-white shadow rounded">
            <h2 className="text-lg font-bold">{s.name}</h2>
            <p>Course: {s.course}</p>
            <p>Progress: {s.progress}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}
