export default function Assignments() {
  const assignments = [
    { title: "Math Homework", status: "Pending" },
    { title: "Science Project", status: "Completed" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Assignments</h2>
      {assignments.map((a, i) => (
        <div key={i} className="p-4 bg-white shadow rounded mb-2 flex justify-between">
          <span>{a.title}</span>
          <span>{a.status}</span>
        </div>
      ))}
    </div>
  );
}