export default function Courses() {
  const courses = ["Math", "Science", "English", "Computer"];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Courses</h2>
      <div className="grid grid-cols-2 gap-4">
        {courses.map((c, i) => (
          <div key={i} className="p-4 bg-white shadow rounded">
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}