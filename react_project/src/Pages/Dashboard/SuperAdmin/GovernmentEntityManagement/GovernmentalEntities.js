import { useState } from "react";
import { useData } from "../../../../Contexts/DataContext";
import GonvernmentalTable from "./GonvernmentalTable";
import Loading from "../../../../Components/Loading";
import MyDialog from "../../../../Components/MyDialog";
import GonvernmentModal from "./GovernmentModal";
import { Button, Grid, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function GovernmentalEntities() {
  const {
    loading,
    deleteFunction,
    getGovernmentAgincy,
    hasFetchedUsers,
    agencies,
  } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [dialogAgency, setDialogAgency] = useState({});
  console.log(agencies);
  const handleCreateUser = () => {
    setSelectedUser(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleEditUser = (agency) => {
    setSelectedUser(agency);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  function handleDeleteClick(agency) {
    setShowDeleteDialog(true);
    setDialogAgency(agency);
  }
  function handleDeleteConfirm() {
    deleteFunction(
      "super_admin/delete_goverment_agency",
      dialogAgency,
      getGovernmentAgincy
    );
    setShowDeleteDialog(false);
  }

  const handleViewUser = (user) => {
    console.log(user);
    setSelectedUser(user);
    setModalMode("view");
    setIsModalOpen(true);
  };

  return loading ? (
    <Loading />
  ) : (
    <div className="space-y-6">
      {/* Search  && Add User*/}
      <Grid container spacing={1}>
        <Grid size={10}>
          <TextField
            id="outlined-multiline-flexible"
            label="🔍 بحث"
            size="small"
            fullWidth
            placeholder="البحث عن جهة حكومية باستخدام الاسم، الايميل، أو الوصف ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Grid>
        <Grid size={2}>
          <Button
            onClick={handleCreateUser}
            style={{ height: "100%" }}
            variant="contained"
            startIcon={<AddIcon />}
          >
            إضافة جهة حكومية
          </Button>
        </Grid>
      </Grid>

      {/* Table */}
      <GonvernmentalTable
        agencies={agencies}
        onEdit={handleEditUser}
        onDelete={handleDeleteClick}
        onView={handleViewUser}
      />

      {/* Modal */}
      <GonvernmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        agency={selectedUser}
        mode={modalMode}
      />

      <MyDialog
        open={showDeleteDialog}
        close={() => setShowDeleteDialog(false)}
        confirm={handleDeleteConfirm}
      />

      {/* No Users Found */}
      {hasFetchedUsers && !loading && agencies.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No supervisors found
          </h3>
          <p className="text-gray-600 mb-4">
            Get started by adding your first user.
          </p>
        </div>
      )}
    </div>
  );
}
