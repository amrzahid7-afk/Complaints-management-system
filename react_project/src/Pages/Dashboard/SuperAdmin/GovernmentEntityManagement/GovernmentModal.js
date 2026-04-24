import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useData } from "../../../../Contexts/DataContext";

export default function GonvernmentModal({ isOpen, onClose, agency, mode }) {
  const { addFunction, getGovernmentAgincy } = useData();
  const [form, setForm] = useState({});

  useEffect(() => {
    if (agency && mode === "edit") {
      setForm({
        id: agency.id,
        name: agency.name,
        description: agency.description,
        address: agency.address,
        contact_email: agency.contact_email,
        contact_phone: agency.contact_phone,
      });
      console.log("edit" + agency.name);
    } else if (mode === "create") {
      setForm({
        name: "",
        description: "",
        address: "",
        contact_email: "",
        contact_phone: "",
      });
    }
  }, [mode, agency]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === "create") {
      addFunction(
        "super_admin/create_goverment_agency",
        form,
        getGovernmentAgincy
      );
    } else if (mode === "edit" && agency) {
      console.log("edittttt");
      addFunction(
        "super_admin/update_goverment_agency",
        form,
        getGovernmentAgincy
      );
    }

    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>
          {mode === "edit" ? "تعديل الجهة الحكومية" : "إضافة جهة حكومية"}
        </DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              name="name"
              label="الأسم"
              type="text"
              fullWidth
              variant="standard"
              value={form.name}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="address"
              label="العنوان"
              fullWidth
              variant="standard"
              value={form.address}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="description"
              label="الوصف"
              fullWidth
              variant="standard"
              value={form.description}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="contact_email"
              label="الإيميل"
              type="email"
              fullWidth
              variant="standard"
              value={form.contact_email}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="contact_phone"
              label="رقم الهاتف"
              fullWidth
              variant="standard"
              value={form.contact_phone}
              onChange={handleChange}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>إغلاق</Button>
          <Button type="submit" form="subscription-form">
            {mode === "edit" ? "حفظ التغيير" : "إضافة"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
