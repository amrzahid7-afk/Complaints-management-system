import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useData } from "../../../../Contexts/DataContext";

export default function UploadAttachmentModal({ isOpen, onClose, complaint }) {
  const { addFunction } = useData();
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!complaint) return;
    if (complaint) {
      setForm({
        complaint_id: complaint.id,
        description: "",
        file: null,
      });
    }
  }, [complaint]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("complaint_id", form.complaint_id);
    formData.append("description", form.description);
    formData.append("file", form.file);

    addFunction(`employee/add_attachment_complaint`, formData);

    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      file: file,
    }));
  };

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>رفع مرفق</DialogTitle>
        <DialogContent>
          {/* <DialogContentText>
            To subscribe to this website, please enter your email address here.
            We will send updates occasionally.
          </DialogContentText> */}
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              name="description"
              label="الوصف"
              value={form.description}
              onChange={handleChange}
              fullWidth
              margin="dense"
              variant="standard"
            />
            <input
              type="file"
              id="upload-file"
              hidden
              onChange={handleFileChange}
            />

            <label htmlFor="upload-file">
              <Button variant="contained" component="span">
                اختيار مرفق
              </Button>
            </label>

            {form.file && (
              <p style={{ marginTop: 8 }}>الملف المختار: {form.file.name}</p>
            )}
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>إغلاق</Button>
          <Button type="submit" form="subscription-form">
            رفع
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
