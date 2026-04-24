import * as React from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

import PeopleIcon from "@mui/icons-material/People";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import GroupsIcon from "@mui/icons-material/Groups";
import FeedbackIcon from "@mui/icons-material/Feedback";
import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink } from "react-router-dom";
import Cookies from "universal-cookie";
import { useAuth } from "../Contexts/LoginContext";
import { Bell } from "lucide-react";

const drawerWidth = 240;

export default function MyDrawer() {
  const cookie = new Cookies();
  const { Logout } = useAuth();
  const user = cookie.get("user");
  const role = user?.role;

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const superAdminMenuItems = [
    { icon: <GroupsIcon />, label: "لوحة التحكم", link: "dashboard" },
    {
      icon: <AdminPanelSettingsIcon />,
      label: "الجهات الحكومية",
      link: "entities",
    },
    { icon: <GroupsIcon />, label: "المشرفين", link: "supervisors" },
    { icon: <FeedbackIcon />, label: "الشكاوي", link: "complaints" },
    {
      icon: <Bell size={20} color="#fff" />,
      label: "الإشعارات",
      link: "notifications",
    },
  ];

  const supervisorMenuItems = [
    { icon: <GroupsIcon />, label: "لوحة التحكم", link: "dashboard" },
    { icon: <PeopleIcon />, label: "الموظفين", link: "employee" },
    { icon: <FeedbackIcon />, label: "الشكاوي", link: "complaints" },
    {
      icon: <Bell size={20} color="#fff" />,
      label: "الإشعارات",
      link: "notifications",
    },
  ];

  const employeeMenuItems = [
    { icon: <GroupsIcon />, label: "لوحة التحكم", link: "dashboard" },
    { icon: <FeedbackIcon />, label: "الشكاوي", link: "complaints" },
    {
      icon: <Bell size={20} color="#fff" />,
      label: "الإشعارات",
      link: "notifications",
    },
  ];

  const menuItems =
    role === "super_admin"
      ? superAdminMenuItems
      : role === "supervisor"
      ? supervisorMenuItems
      : employeeMenuItems;

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        color: "white",
      }}
    >
      <Toolbar>
        <Typography variant="h5">Shakwa</Typography>
      </Toolbar>
      <Divider sx={{ borderColor: "rgba(51, 42, 42, 0.64)" }} />

      {/* User Info */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "white",
              color: "black",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 600,
            }}
          >
            <Typography>{user?.email?.[0]}</Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {user?.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "white" }}>
              {user?.email}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "rgba(51, 42, 42, 0.64)" }} />

      {/* MENU */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.link}
            style={{ textDecoration: "none" }}
          >
            {({ isActive }) => (
              <ListItem disablePadding>
                <ListItemButton
                  sx={{
                    backgroundColor: isActive ? "white" : "transparent",
                    color: isActive ? "black" : "white",
                    "&:hover": { bgcolor: "gray" },
                    borderRadius: 1,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: isActive ? "black" : "white",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            )}
          </NavLink>
        ))}
      </List>

      <Divider sx={{ borderColor: "rgba(51, 42, 42, 0.64)" }} />

      {/* Logout */}
      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={() => setShowModal(true)}
          sx={{
            color: "red",
            "&:hover": { bgcolor: "red", color: "white" },
          }}
        >
          <ListItemIcon sx={{ color: "inherit" }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="تسجيل خروج" />
        </ListItemButton>
      </Box>

      <Divider sx={{ borderColor: "rgba(51, 42, 42, 0.64)" }} />
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* TOP APP BAR MOBILE */}
      <AppBar position="fixed" sx={{ display: { sm: "none" } }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Menu
          </Typography>
        </Toolbar>
      </AppBar>

      {/* DRAWERS */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* MOBILE */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              backgroundColor: (theme) => theme.palette.primary.main,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* DESKTOP */}
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              backgroundColor: (theme) => theme.palette.primary.main,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* LOGOUT MODAL */}
      <Dialog open={showModal} onClose={() => setShowModal(false)}>
        <DialogTitle>هل أنت متأكد من أنك تريد تسجيل الخروج؟</DialogTitle>
        <DialogContent>
          <DialogContentText>لن تستطيع التراجع بعد التأكيد</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowModal(false)}>إغلاق</Button>
          <Button onClick={Logout} autoFocus>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
