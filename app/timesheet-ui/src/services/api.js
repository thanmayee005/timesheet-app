import axios from "axios";

const api = axios.create({
  baseURL: "/odata/v4/timesheet"
});

export default api;