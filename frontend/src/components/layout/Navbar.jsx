import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b px-6 py-4 flex gap-6">
      <NavLink to="/" className="font-semibold">
        Dashboard
      </NavLink>
      <NavLink to="/employees">Employees</NavLink>
      <NavLink to="/attendance">Attendance</NavLink>
    </nav>
  );
}
