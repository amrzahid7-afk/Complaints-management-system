import { useState } from "react";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import { UserModal } from "./UserModal";
import { useData } from "../../../../Contexts/DataContext";
import Loading from "../../../../Components/Loading";
import UserTable from "./UserTable";
import { Button, Grid, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MyDialog from "../../../../Components/MyDialog";
import { useUserDetails } from "../../../../Contexts/UserDetails";

export default function AllUsers() {
  const { userDetails } = useUserDetails();
  const { loading, hasFetchedUsers, users, deleteFunction, getUsers } =
    useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [dialogUser, setDialogUser] = useState({});

  const handleCreateUser = () => {
    setSelectedUser(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  function handleDeleteClick(agency) {
    setShowDeleteDialog(true);
    setDialogUser(agency);
  }
  function handleDeleteConfirm() {
    const url =
      userDetails.role === "super_admin"
        ? "super_admin/delete_user"
        : "supervisor/delete_employees";
    deleteFunction(url, dialogUser, getUsers);
    setShowDeleteDialog(false);
  }

  const filteredUsers = users?.filter((user) => {
    if (user.role === "admin") return false;
    const matchesSearch =
      searchTerm === "" ||
      user.First_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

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
            placeholder="البحث عن مستخدم باستخدام الاسم الأول، الاسم الأخير، أو الإيميل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Grid>
        <Grid size={2}>
          <Button
            onClick={handleCreateUser}
            size="small"
            style={{ height: "100%" }}
            variant="contained"
            startIcon={<AddIcon />}
          >
            إضافة مستخدم
          </Button>
        </Grid>
      </Grid>

      {/* Table */}
      <UserTable
        users={filteredUsers}
        onEdit={handleEditUser}
        onDelete={handleDeleteClick}
      />

      {/* Modal */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
        mode={modalMode}
      />

      <MyDialog
        open={showDeleteDialog}
        close={() => setShowDeleteDialog(false)}
        confirm={handleDeleteConfirm}
      />

      {/* No Users Found */}
      {hasFetchedUsers && !loading && filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <PeopleAltIcon size={48} className="mx-auto text-gray-400 mb-4" />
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
