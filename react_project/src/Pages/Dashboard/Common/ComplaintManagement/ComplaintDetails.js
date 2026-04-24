import { useNavigate, useParams } from "react-router-dom";
import { useData } from "../../../../Contexts/DataContext";
import Loading from "../../../../Components/Loading";
import { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import CommentIcon from "@mui/icons-material/Comment";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import UploadIcon from "@mui/icons-material/Upload";

import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
} from "@mui/material";
import ComplaintModal from "./ComplaintModal";
import UploadAttachmentModal from "./UploadAttachmentModal";
import { useUserDetails } from "../../../../Contexts/UserDetails";
import AcceptComplaintModal from "./AcceptComplaintModal";

const Field = ({ label, value }) => (
  <Box sx={{ mb: 2 }}>
    <Typography
      sx={{
        mb: 0.5,
        fontSize: 14,
        color: "#6b7280",
        textAlign: "start",
      }}
    >
      {label}
    </Typography>

    <Box
      sx={{
        bgcolor: "#eee",
        borderRadius: 2,
        px: 2,
        py: 1.5,
        textAlign: "start",
        fontSize: 15,
      }}
    >
      {value}
    </Box>
  </Box>
);

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userDetails } = useUserDetails();
  const { complaints } = useData();
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("");
  const complaint = complaints.find((r) => String(r.id) === String(id)) || [];

  const buttons = [
    ...(userDetails.role === "employee"
      ? [
          {
            icon: <UploadIcon />,
            color: "primary.main",
            onClick: () => setIsUploadModalOpen(true),
          },
          {
            icon: <CommentIcon />,
            color: "blue",
            onClick: () => {
              setIsModalOpen(true);
              setModalMode("comment");
            },
          },
        ]
      : []),
    {
      icon: <EditIcon />,
      color: "secondary.main",
      onClick: () => {
        setIsModalOpen(true);
        setModalMode("edit");
      },
    },
  ];

  return complaint.length === 0 ? (
    <Loading />
  ) : (
    <Box sx={{ minHeight: "100vh", bgcolor: "#faf5f7" }}>
      {/* AppBar */}
      <AppBar position="static" elevation={0} color="transparent">
        <Toolbar>
          <IconButton edge="start" onClick={() => navigate(-1)}>
            {/* <Link to={`/${role}/complaints/${complaint.id}`}> */}
            <ArrowBackIcon />
            {/* </Link> */}
          </IconButton>
          <Typography sx={{ flexGrow: 1, textAlign: "center" }}>
            تفاصيل الشكوى
          </Typography>
          <Box sx={{ width: 48 }} />
        </Toolbar>
      </AppBar>

      {/* Content */}
      <Box sx={{ p: 2 }}>
        <Field label="عنوان الشكوى" value={complaint.title} />
        <Field label="الوصف" value={complaint.description} />
        <Field label="الحالة" value={complaint.status} />
        <Field label="النوع" value={complaint.type} />
        <Field label="الأولوية" value={complaint.priority ?? "غير محدد"} />
        <Field label="العنوان النصي" value={complaint.address_text} />
        <Field
          label="مقفلة؟"
          value={complaint.is_locked ? "نعم" : "لا" ?? "غير محدد"}
        />
        {complaint.status === "new" && (
          <Button
            variant="contained"
            fullWidth
            onClick={() => setIsAcceptModalOpen(true)}
            sx={{ mt: 2 }}
          >
            قبول الشكوى
          </Button>
        )}
      </Box>
      {/* Buttons */}
      <Box
        sx={{
          position: "fixed",
          right: 70,
          bottom: 70,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          zIndex: 1200,
        }}
      >
        {buttons.map((btn, i) => (
          <IconButton
            key={i}
            sx={{
              color: "white",
              width: 56,
              height: 56,
              boxShadow: 3,
              bgcolor: btn.color,
              "&:hover": {
                bgcolor: "primary.dark",
              },
            }}
            onClick={btn.onClick}
          >
            {btn.icon}
          </IconButton>
        ))}
      </Box>
      {/* Modals */}
      <ComplaintModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        complaint={complaint}
        mode={modalMode}
      />
      <UploadAttachmentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        complaint={complaint}
      />
      <AcceptComplaintModal
        isOpen={isAcceptModalOpen}
        onClose={() => setIsAcceptModalOpen(false)}
        complaint={complaint}
      />
    </Box>
  );
}
