import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-xl font-bold">Student Dashboard</h1>
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/assignments">Assignments</Link>
      </div>
    </div>
  );
}
