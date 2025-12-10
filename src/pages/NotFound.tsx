import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(135deg, #d0d9e8, #b7c7df, #9db6d6)",
      }}
    >
      <Typography variant="h1" sx={{ fontWeight: "bold", mb: 2, color: "#3f51b5" }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 3, color: "#555" }}>
        Oops! Page Not Found
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: "#777", maxWidth: 400 }}>
        The page you are looking for might have been removed or is temporarily unavailable.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate("/Home")}
        sx={{ fontWeight: "bold", textTransform: "none" }}
      >
        Go to Home
      </Button>
    </Box>
  );
};

export default NotFound;
