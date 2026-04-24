import { useState, useEffect } from "react";
import { useData } from "../../../../Contexts/DataContext";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useUserDetails } from "../../../../Contexts/UserDetails";

export const UserModal = ({ isOpen, onClose, user, mode }) => {
  const { userDetails } = useUserDetails();
  const role = userDetails.role;

  const { addFunction, getUsers, agencies } = useData();
  const [formData, setFormData] = useState({});
  console.log(user);
  useEffect(() => {
    if (user && mode === "edit") {
      setFormData({
        id: user.id,
        First_name: user.First_name,
        Last_name: user.Last_name,
        email: user.email,
        phone_number: user.phone_number || "",
        agency_id: user.agency_id ?? "",
        // role: user.role,
      });
    } else if (mode === "create") {
      setFormData({
        First_name: "",
        Last_name: "",
        email: "",
        phone_number: "",
        password: "",
        agency_id: "",
        role: role === "super_admin" ? "supervisor" : "employee",
      });
      role === "supervisor" &&
        setFormData((prev) => ({ ...prev, agency_id: userDetails.agency_id }));
    }

    console.log(formData);
  }, [user, mode]);

  async function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
    if (mode === "create") {
      const url =
        role === "super_admin"
          ? "super_admin/create_user"
          : "supervisor/create_employees";
      addFunction(url, formData, getUsers);
    } else if (mode === "edit" && user) {
      const url =
        role === "super_admin"
          ? "super_admin/update_user"
          : "supervisor/update_employees";
      addFunction(url, formData, getUsers);
    }

    onClose();
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  if (!isOpen) return null;

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>
          {mode === "create"
            ? "إضافة مستخدم جديد"
            : mode === "edit"
            ? "تعديل معلومات المستخدم"
            : "User Details"}
        </DialogTitle>
        <DialogContent>
          {/* <DialogContentText>Basic Information</DialogContentText> */}
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              name="First_name"
              label="الاسم الأول"
              type="text"
              fullWidth
              variant="standard"
              value={formData.First_name}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="Last_name"
              label="الاسم الأخير"
              type="text"
              fullWidth
              variant="standard"
              value={formData.Last_name}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="email"
              label="الإيميل"
              type="email"
              fullWidth
              variant="standard"
              value={formData.email}
              onChange={handleChange}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              name="phone_number"
              label="رقم الهاتف"
              fullWidth
              variant="standard"
              value={formData.phone_number}
              onChange={handleChange}
            />
            {mode === "create" && (
              <TextField
                autoFocus
                required
                margin="dense"
                name="password"
                label="كلمة السر"
                fullWidth
                variant="standard"
                value={formData.password}
                onChange={handleChange}
              />
            )}
            {role === "super_admin" && (
              <FormControl margin="dense" fullWidth variant="standard">
                <InputLabel>تعيين على جهة حكومية</InputLabel>
                <Select
                  name="agency_id"
                  value={formData.agency_id}
                  onChange={handleChange}
                >
                  {agencies.map((opt) => (
                    <MenuItem key={opt.id} value={opt.id}>
                      {opt.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>إغلاق</Button>
          <Button type="submit" form="subscription-form">
            {mode === "create" ? "إضافة" : "حفظ التغيير"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
