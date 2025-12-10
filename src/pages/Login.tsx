import { useState } from "react";
import { Box, TextField, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Button"; // your custom button

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username && password) {
      localStorage.setItem("token", "demo-token");
      localStorage.setItem("User",username);
      navigate("/Home");
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        background: "linear-gradient(135deg, #d0d9e8, #b7c7df, #9db6d6)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: 380,
          padding: 4,
          borderRadius: 3,
          background: "linear-gradient(145deg, #ffffff, #f0f4f9)",
          boxShadow:
            "10px 10px 20px rgba(0,0,0,0.15), -10px -10px 20px rgba(255,255,255,0.7)",

          display: "flex",
          flexDirection: "column",
          alignItems: "center", // ensures inner content is centered
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          mb={1.5}
          fontWeight="bold"
          sx={{ color: "#2c3e50", letterSpacing: "1px" }}
        >
          Welcome
        </Typography>

        <Typography variant="body1" mb={3} sx={{ color: "#5a6773" }}>
          Please login to continue
        </Typography>

        <TextField
          label="Username"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#fff",
            },
          }}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#fff",
            },
          }}
        />

        <Box mt={3} width="100%">
          <Button
            label="Login"
            onClick={handleLogin}
            fullWidth
            style={{ height: "45px", fontSize: "16px" }}
          />
        </Box>

        <Typography mt={3} sx={{ color: "#7a8a99", fontSize: "14px" }}>
          © {new Date().getFullYear()} VECV MES-IT
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
