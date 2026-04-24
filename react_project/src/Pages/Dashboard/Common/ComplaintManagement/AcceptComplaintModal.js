import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useData } from "../../../../Contexts/DataContext";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export default function AcceptComplaintModal({ isOpen, onClose, complaint }) {
  const { addFunction, getComplaints, users } = useData();
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!complaint) return;
    if (complaint) {
      setForm({
        complaint_id: complaint.id,
        employee_id: "",
      });
    }
  }, [complaint]);

  const handleSubmit = (event) => {
    event.preventDefault();
    addFunction("supervisor/accept_complaint", form, getComplaints);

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
        <DialogTitle>تعيين موظف على الشكوى</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="subscription-form">
            <FormControl margin="dense" fullWidth variant="standard">
              <InputLabel>الموظف</InputLabel>
              <Select
                name="employee_id"
                value={form.employee_id}
                onChange={handleChange}
              >
                {users.map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.First_name + " " + user.Last_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>إغلاق</Button>
          <Button type="submit" form="subscription-form">
            تعيين
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
