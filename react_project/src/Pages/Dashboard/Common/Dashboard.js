import { Bell, Users } from "lucide-react";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import FeedbackIcon from "@mui/icons-material/Feedback";
import { useData } from "../../../Contexts/DataContext";
import Loading from "../../../Components/Loading";
import { RecentActivity } from "../../../Components/RecentActivities";
import { Box } from "@mui/material";
import { StateCard } from "../../../Components/StateCard";
import { useUserDetails } from "../../../Contexts/UserDetails";

export const Dashboard = () => {
  const {
    isLoading,
    recentActivities,
    users,
    agencies,
    complaints,
    notifications,
  } = useData();
  const { userDetails } = useUserDetails();
  const role = userDetails.role;

  const super_admin_cards = [
    {
      name: "الجهات الحكومية",
      value: `${agencies.length}`,
      icon: <AdminPanelSettingsIcon fontSize="small" sx={{ color: "#fff" }} />,
      color: "#3b82f6",
    },
    {
      name: "المستخدمين",
      value: `${users.length}`,
      icon: <Users size={20} color="#fff" />,
      color: "#f97316",
    },
    {
      name: "الشكاوي",
      value: `${complaints.length}`,
      icon: <FeedbackIcon fontSize="small" sx={{ color: "#fff" }} />,
      color: "primary.main",
    },
    {
      name: "الإشعارات",
      value: `${notifications.length}`,
      icon: <Bell size={20} color="#fff" />,
      color: "#ef4444",
    },
  ];
  const supervisor_cards = [
    {
      name: "المستخدمين",
      value: `${users.length}`,
      icon: <Users size={20} color="#fff" />,
      color: "#f97316",
    },
    {
      name: "الشكاوي",
      value: `${complaints.length}`,
      icon: <FeedbackIcon fontSize="small" sx={{ color: "#fff" }} />,
      color: "primary.main",
    },
    {
      name: "الإشعارات",
      value: `${notifications.length}`,
      icon: <Bell size={20} color="#fff" />,
      color: "#ef4444",
    },
  ];
  const employee_cards = [
    {
      name: "الشكاوي",
      value: `${complaints.length}`,
      icon: <FeedbackIcon fontSize="small" sx={{ color: "#fff" }} />,
      color: "primary.main",
    },
    {
      name: "الإشعارات",
      value: `${notifications.length}`,
      icon: <Bell size={20} color="#fff" />,
      color: "#ef4444",
    },
  ];
  const Cards =
    role === "super_admin"
      ? super_admin_cards
      : role === "supervisor"
      ? supervisor_cards
      : employee_cards;
  if (isLoading) return <Loading />;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {/* Stats */}
      <StateCard cards={Cards} />

      {/* Recent Activity */}
      <RecentActivity activities={recentActivities} />
    </Box>
  );
};
