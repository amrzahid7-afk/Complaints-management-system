import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function MyDialog({ open, close, confirm }) {
  return (
    <>
      <Dialog
        open={open}
        onClose={close}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد أنك تريد الحذف؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لن تستطيع التراجع بعد اختيار حذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>إغلاق</Button>
          <Button onClick={confirm} autoFocus>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
