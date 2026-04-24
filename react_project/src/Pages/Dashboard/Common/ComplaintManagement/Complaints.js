import { useState } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useData } from "../../../../Contexts/DataContext";
import Loading from "../../../../Components/Loading";
import ComplaintCard from "./ComplaintCard";
import { TextField } from "@mui/material";
import { useUserDetails } from "../../../../Contexts/UserDetails";
import MyDialog from "../../../../Components/MyDialog";

export default function Complaints() {
  const { userDetails } = useUserDetails();
  const { loading, complaints, getComplaints, deleteFunction } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [dialogComplaint, setDialogComplaint] = useState({});

  const filteredSalary = complaints.filter((comp) => {
    const matchesSearch =
      searchTerm === "" ||
      comp.title.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  function handleDeleteClick(agency_id) {
    setShowDeleteDialog(true);
    setDialogComplaint(agency_id);
  }
  function handleDeleteConfirm() {
    const url =
      userDetails.role === "super_admin"
        ? "super_admin/delete_complaint"
        : "supervisor/delete_complaint";
    deleteFunction(url, dialogComplaint, getComplaints);
    setShowDeleteDialog(false);
  }

  return loading ? (
    <Loading />
  ) : (
    <div className="space-y-6">
      {/* Search */}
      <TextField
        id="outlined-multiline-flexible"
        label="🔍 بحث"
        size="small"
        fullWidth
        placeholder="البحث عن شكوى باستخدام العنوان..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {/* Complaints Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSalary.map((complaint) => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
            onDelete={handleDeleteClick}
            role={userDetails.role}
          />
        ))}
      </div>

      <MyDialog
        open={showDeleteDialog}
        close={() => setShowDeleteDialog(false)}
        confirm={handleDeleteConfirm}
      />

      {filteredSalary.length === 0 && (
        <div className="text-center py-12">
          <InfoOutlinedIcon size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No salary found
          </h3>
          <p className="text-gray-600 mb-4">
            {complaints.length === 0
              ? "Get started by add your first activity."
              : "No activities match your current search criteria."}
          </p>
        </div>
      )}
    </div>
  );
}
