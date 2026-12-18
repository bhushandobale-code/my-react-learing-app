import { Route } from "react-router-dom";
import Layout from "./Layout/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PagesManager from "./pages/PagesManager.jsx";
import Job from "./pages/Job.jsx";
export const AdminRoutes = (
  <Route path="/Admin" element={<Layout />}>
    
    <Route index element={<Dashboard/>}></Route>
    <Route path="pages-manager" element={<PagesManager/>}></Route>
    <Route path="Job" element={<Job />}></Route>
  </Route>
);