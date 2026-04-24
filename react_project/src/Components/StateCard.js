import { Card, CardContent, Typography, Box, Avatar } from "@mui/material";

export const StateCard = ({ cards }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 4,
        borderBottom: 1,
        borderColor: "grey.300",
        pb: 6,
      }}
    >
      {cards.map((card, index) => (
        <Card
          key={index}
          sx={{
            flex: "1 1 250px",
            maxWidth: 300,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            borderRadius: 2,
            border: 1,
            borderColor: "grey.200",
            transition: "box-shadow 0.3s",
            "&:hover": {
              boxShadow: 3,
            },
          }}
        >
          <CardContent sx={{ p: 0 }}>
            <Typography variant="body2" color="text.secondary">
              {card.name}
            </Typography>
            <Typography variant="h4" sx={{ mt: 1 }}>
              {card.value}
            </Typography>
          </CardContent>
          <Avatar
            sx={{
              bgcolor: card.color || "primary.main",
              width: 40,
              height: 40,
            }}
          >
            {card.icon}
          </Avatar>
        </Card>
      ))}
    </Box>
  );
};
