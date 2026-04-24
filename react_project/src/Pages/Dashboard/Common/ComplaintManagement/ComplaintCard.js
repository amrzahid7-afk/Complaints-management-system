import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { useUserDetails } from "../../../../Contexts/UserDetails";

export default function ComplaintCard({ complaint, onDelete, role }) {
  const { userDetails } = useUserDetails();
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card
        variant="outlined"
        sx={{
          boxShadow: "0px 4px 4px rgba(0,0,0,0.15)",
          textAlign: "start",
        }}
      >
        <CardContent>
          <Typography variant="h5" component="div">
            {complaint.title}
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
            {complaint.status}
          </Typography>
        </CardContent>
        <CardActions>
          <Link to={`/${role}/complaints/${complaint.id}`}>
            <Button size="small">عرض التفاصيل</Button>
          </Link>
          {userDetails.role !== "employee" && (
            <Button
              size="small"
              color="error"
              onClick={() => onDelete(complaint.id)}
            >
              حذف
            </Button>
          )}
        </CardActions>
      </Card>
    </Box>
  );
}
