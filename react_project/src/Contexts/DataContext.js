import { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";
import { Axios } from "../Axios";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
import { useUserDetails } from "./UserDetails";
// import Pusher from "pusher-js";
import echo from "../echo";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [agencies, setAgencies] = useState([]);
  const [users, setUsers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [recentActivities, setRecent] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const { token, userDetails } = useUserDetails();

  useEffect(() => {
    if (token && userDetails.user_id) {
      // const pusher = new Pusher("cc66c1ea7a4b78c7a29f", {
      //   cluster: "eu",
      //   authEndpoint: "http://your-backend-url/broadcasting/auth",
      //   auth: {
      //     headers: {
      //       Authorization: `Bearer ${token}`,
      //     },
      //   },
      // });
      if (userDetails.role === "super_admin") {
        getLastActivities();
        getGovernmentAgincy();
        getUsers();
        getComplaints();
        getNotifications();
      } else if (userDetails.role === "supervisor") {
        getLastActivities();
        getUsers();
        getComplaints();
        getNotifications();

        // const levelChannel = pusher.subscribe(
        //   `private-users.${userDetails.user_id}`
        // );
        // levelChannel.bind(
        //   "Illuminate\\Notifications\\Events\\BroadcastNotificationCreated",
        //   (data) => {
        //     console.log("Notification received:", data.notification);
        //   }
        // );
        // levelChannel.bind("class_room.created", (data) => {
        //   if(data.education_level_id === levelData.education_Level.id) {
        //     getLevelData();
        //   }
        // });
        // levelChannel.bind("class_rooms.deleted", (data) => {
        //   if(data.level_id === levelData.education_Level.id) {
        //     getLevelData();
        //   }
        // });
        // const subjectChannel = pusher.subscribe("subjects");
        // subjectChannel.bind("subjects.created", () => {
        //   getLevelData();
        // });
        // subjectChannel.bind("subjects.deleted", () => {
        //   getLevelData();
        // });
      } else {
        getLastActivities();
        getComplaints();
        getNotifications();
      }

      console.log("Echo:", echo);
      echo.channel("test").listen(".anything", (e) => console.log(e));

      console.log(userDetails.user_id);
      echo
        .private(`users.${userDetails.user_id}`)
        .notification((notification) => {
          console.log(
            "notificationnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn"
          );
          toast.info(`📩 ${notification.message}`);
          getNotifications();
        });

      return () => {
        echo.leave(`users.${userDetails.user_id}`);
      };
    }
  }, [token]);

  /////////////Dashboard////////////////////////////
  const getLastActivities = async () => {
    setLoading(true);
    try {
      const response = await Axios.post(`get_my_last_activities`);
      console.log(response);
      const fetchedDash = response.data.activities;
      setRecent(fetchedDash);
    } catch (error) {
      console.error("Failed to fetch recet activities:", error);
    } finally {
      setLoading(false);
    }
  };
  ///////////////Government Agency///////////////////////////////
  const getGovernmentAgincy = async () => {
    setLoading(true);
    try {
      const response = await Axios.get("super_admin/get_goverment_agency");
      console.log(response);
      setAgencies(response.data.data);
    } catch (error) {
      console.error("Failed to fetch government agencies:", error);
    } finally {
      setLoading(false);
    }
  };
  ///////////////Users///////////////////////////////
  const getUsers = async () => {
    const url =
      userDetails.role === "super_admin"
        ? "super_admin/get_users/supervisor"
        : "supervisor/get_employees";
    setLoading(true);
    try {
      const response = await Axios.get(`${url}`);
      console.log(response);
      setUsers(response.data.data);
    } catch (error) {
      console.error("Failed to fetch government agencies:", error);
    } finally {
      setLoading(false);
    }
  };
  ///////////////Complaints///////////////////////////////
  const getComplaints = async () => {
    const url =
      userDetails.role === "super_admin"
        ? "super_admin/get_complaints"
        : userDetails.role === "supervisor"
        ? "supervisor/get_complaints"
        : "employee/get_complaints";
    setLoading(true);
    try {
      const response = await Axios.get(`${url}`);
      console.log(response);
      setComplaints(response.data.data);
    } catch (error) {
      console.error("Failed to fetch government agencies:", error);
    } finally {
      setLoading(false);
    }
  };

  ///////////////////////Notifications//////////////////////////////////////////////
  const getNotifications = async () => {
    try {
      let res = await Axios.get(`Notifications/getall`);
      console.log(res.data.data);
      setNotifications(res.data.data);
    } catch (e) {
      console.log(e);
      toast.error("Error : " + e.message);
    }
  };
  ///////////////////////Notification Read//////////////////////////////////////////////
  const notificationRead = async (id) => {
    try {
      await Axios.post(`Notifications/markasread/${id}`);
      getNotifications();
      toast.success("The message reading is success");
    } catch (e) {
      console.log(e);
      toast.error("Error : " + e.response.data.errors);
    }
  };

  ///////////////////////Add////////////////////////////////////////
  const addFunction = async (url, data, callback) => {
    console.log(callback);
    setLoading(true);
    try {
      let res = await Axios.post(`${url}`, data);
      console.log(res);
      toast.success(res.data.status.message);
      callback && (await callback());
      await getLastActivities();
      setLoading(false);
    } catch (e) {
      console.log(e.response);
      toast.error(e.response.data.message);
    }
  };
  //////////////////////Delete///////////////////////
  const deleteFunction = async (url, id, callback) => {
    console.log(id);
    try {
      const res = await Axios.post(`${url}`, { id: id });
      console.log(res);
      toast.success("Deleted successfully");
      await callback();
      await getLastActivities();
      // return 1;
    } catch (e) {
      console.log(e);
      toast.error(e.response.data.message);
      return 0;
    }
  };
  /////////////Return/////////////////////////////////
  return (
    <DataContext.Provider
      value={{
        loading,
        recentActivities,
        agencies,
        users,
        complaints,
        notifications,
        getGovernmentAgincy,
        getUsers,
        getComplaints,
        getNotifications,
        notificationRead,
        addFunction,
        deleteFunction,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  return useContext(DataContext);
};
