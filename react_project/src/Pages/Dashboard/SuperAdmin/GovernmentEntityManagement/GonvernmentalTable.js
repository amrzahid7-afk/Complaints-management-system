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

const columns = [
  { id: "name", label: "الاسم", minWidth: 170 },
  {
    id: "description",
    label: "الوصف",
    minWidth: 170,
  },
  {
    id: "address",
    label: "العنوان",
    minWidth: 170,
  },
  {
    id: "contact",
    label: "تواصل",
    minWidth: 170,
  },
  // {
  //   id: "supervisor",
  //   label: "المشرف",
  //   minWidth: 170,
  // },
  {
    id: "actions",
    label: "Actions",
    minWidth: 170,
  },
];

export default function GonvernmentalTable({ agencies, onEdit, onDelete }) {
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
            {agencies.map((row) => {
              return (
                <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                  <TableCell align={"center"}>{row.name}</TableCell>
                  <TableCell align={"center"}>{row.description}</TableCell>
                  <TableCell align={"center"}>{row.address}</TableCell>
                  <TableCell align={"center"}>
                    <Stack direction="column">
                      <Typography variant="body2" component="h2">
                        {row.contact_email}
                      </Typography>
                      <Typography variant="body2" component="h2">
                        {row.contact_phone}
                      </Typography>
                    </Stack>
                  </TableCell>
                  {/* <TableCell align={"center"}>
                    {row.supervisor ?? "Not found"}
                  </TableCell> */}
                  <TableCell>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        onClick={() => onEdit(row)}
                        color="primary"
                        aria-label="edit"
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => onDelete(row.id)}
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
