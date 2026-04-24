import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./Pages/Auth/Login";
import "./Css/Grid.css";
import "./Css/Navbar.css";
import "./Css/Reset.css";
import "./Css/Utilities.css";
import "./Css/Forms.css";
import "./Css/InputGroup.css";
import "./Css/Lists.css";
import "./Css/Nav.css";
import "./Css/Reboot.css";
import "./Css/Position.css";
import "./Css/Dropdown.css";
import { ToastContainer } from "react-toastify";
import RequerAuth from "./Pages/Auth/RequerAuth";
import GovernmentalEntities from "./Pages/Dashboard/SuperAdmin/GovernmentEntityManagement/GovernmentalEntities";

import Main from "./Pages/Dashboard/Common/Main";
import Complaints from "./Pages/Dashboard/Common/ComplaintManagement/Complaints";
import AllUsers from "./Pages/Dashboard/Common/UserManagement/Users";
import ComplaintDetails from "./Pages/Dashboard/Common/ComplaintManagement/ComplaintDetails";
import { Dashboard } from "./Pages/Dashboard/Common/Dashboard";
import { Notifications } from "./Pages/Dashboard/Common/Notifications/Notifications";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="login" element={<Login />} />
        <Route element={<RequerAuth role={"super_admin"} />}>
          <Route path="/super_admin" element={<Main />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="entities" element={<GovernmentalEntities />} />
            <Route path="supervisors" element={<AllUsers />} />
            <Route path="complaints" element={<Complaints />} />
            <Route path="complaints/:id" element={<ComplaintDetails />} />
            <Route path="notifications" element={<Notifications />} />
          </Route>
        </Route>
        <Route element={<RequerAuth role={"supervisor"} />}>
          <Route path="/supervisor" element={<Main />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="complaints" element={<Complaints />} />
            <Route path="complaints/:id" element={<ComplaintDetails />} />
            <Route path="employee" element={<AllUsers />} />
            <Route path="notifications" element={<Notifications />} />
          </Route>
        </Route>
        <Route element={<RequerAuth role={"employee"} />}>
          <Route path="/employee" element={<Main />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="complaints" element={<Complaints />} />
            <Route path="complaints/:id" element={<ComplaintDetails />} />
            <Route path="notifications" element={<Notifications />} />
          </Route>
        </Route>
      </Routes>

      <ToastContainer
        toastStyle={{
          width: "500px",
          height: "100px",
          fontSize: "18px",
          padding: "20px",
          display: "flex",
          alignItems: "center",
        }}
      />
    </div>
  );
}
