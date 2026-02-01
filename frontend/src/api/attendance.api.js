import api from "./axios";

export const markAttendance = (data) => api.post("/attendance", data);
export const getAttendanceByEmployee = (id) =>
  api.get(`/attendance/employee/${id}`);
