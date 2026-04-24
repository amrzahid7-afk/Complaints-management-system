import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { IconButton, Stack, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useUserDetails } from "../../../../Contexts/UserDetails";

export default function UserTable({ users, onEdit, onDelete }) {
  const { userDetails } = useUserDetails();
  const columns = [
    { id: "name", label: "الاسم الأول", minWidth: 170 },
    {
      id: "lastName",
      label: "الاسم الأخير",
      minWidth: 170,
    },
    {
      id: "contact",
      label: "تواصل",
      minWidth: 170,
    },
    ...(userDetails.role === "super_admin"
      ? [
          {
            id: "agency",
            label: "الجهة الحكومية",
            minWidth: 170,
          },
        ]
      : []),
    {
      id: "actions",
      label: "Actions",
      minWidth: 170,
    },
  ];
  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead
            sx={{
              "& .MuiTableCell-head": {
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                fontWeight: "bold",
              },
            }}
          >
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={"center"}
                  style={{
                    minWidth: column.minWidth,
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => {
              return (
                <TableRow hover role="checkbox" tabIndex={-1} key={user.id}>
                  <TableCell align={"center"}>{user.First_name}</TableCell>
                  <TableCell align={"center"}>{user.Last_name}</TableCell>
                  <TableCell align={"center"}>
                    <Stack direction="column">
                      <Typography variant="body2" component="h2">
                        {user.email}
                      </Typography>
                      <Typography variant="body2" component="h2">
                        {user.phone_number}
                      </Typography>
                    </Stack>
                  </TableCell>
                  {userDetails.role === "super_admin" && (
                    <TableCell align={"center"}>{user.agency?.name}</TableCell>
                  )}
                  <TableCell align={"center"}>
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="center"
                      alignItems="center"
                      sx={{ width: "100%" }}
                    >
                      <IconButton
                        onClick={() => onEdit(user)}
                        color="primary"
                        aria-label="edit"
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => onDelete(user.id)}
                        color="error"
                        aria-label="delete"
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
