import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useData } from "../../../../Contexts/DataContext";
import { useUserDetails } from "../../../../Contexts/UserDetails";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export default function ComplaintModal({ isOpen, onClose, complaint, mode }) {
  const { userDetails } = useUserDetails();
  const role = userDetails.role;
  const { addFunction, getComplaints } = useData();
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    type: "",
    status: "",
    message: "",
    is_internal: "",
  });

  useEffect(() => {
    if (!complaint) return;
    if (mode === "edit" && complaint) {
      setForm({
        id: complaint.id,
        title: complaint.title,
        description: complaint.description,
        priority: complaint.priority,
        type: complaint.type,
        status: complaint.status,
      });
    } else if (mode === "comment") {
      setForm({
        complaint_id: complaint.id,
        message: "",
        is_internal: "",
      });
    }
  }, [mode, complaint]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (complaint && mode === "edit") {
      addFunction(`${role}/update_complaint`, form, getComplaints);
    } else addFunction("employee/add_comment_complaint", form);

    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fieldsConfig =
    mode === "edit"
      ? [
          { type: "text", name: "title", label: "عنوان الشكوى" },
          { type: "text", name: "description", label: "الوصف" },
          {
            type: "select",
            name: "type",
            label: "نوع الشكوى",
            options: ["type1", "type2", "type3"],
          },
          {
            type: "select",
            name: "status",
            label: "الحالة",
            options: [
              "new",
              "in_review",
              "in_progress",
              "awaiting_info",
              "resolved",
              "rejected",
              "closed",
            ],
          },
          {
            type: "select",
            name: "priority",
            label: "الأولوية",
            options: ["low", "medium", "high"],
          },
        ]
      : [
          { type: "text", name: "message", label: "الرسالة" },
          {
            type: "select",
            name: "is_internal",
            label: "داخلي",
            options: [
              { value: 1, label: "نعم" },
              { value: 0, label: "لا" },
            ],
          },
        ];

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>
          {mode === "edit" ? "تعديل الشكوى" : "إضافة تعليق"}
        </DialogTitle>
        <DialogContent>
          {/* <DialogContentText>
            To subscribe to this website, please enter your email address here.
            We will send updates occasionally.
          </DialogContentText> */}
          <form onSubmit={handleSubmit} id="subscription-form">
            {fieldsConfig.map((field) =>
              field.type === "text" ? (
                <TextField
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  value={form[field.name]}
                  onChange={handleChange}
                  fullWidth
                  margin="dense"
                  variant="standard"
                />
              ) : (
                <FormControl
                  margin="dense"
                  key={field.name}
                  fullWidth
                  variant="standard"
                >
                  <InputLabel>{field.label}</InputLabel>
                  <Select
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                  >
                    {field.options.map((opt) =>
                      typeof opt === "string" ? (
                        <MenuItem key={opt} value={opt}>
                          {opt}
                        </MenuItem>
                      ) : (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>
              )
            )}
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>إغلاق</Button>
          <Button type="submit" form="subscription-form">
            {mode === "edit" ? " حفظ التعديل" : "إضافة"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
