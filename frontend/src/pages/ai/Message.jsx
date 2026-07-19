import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

function Message({ role, text }) {
  const isAssistant = role === "assistant";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isAssistant
          ? "flex-start"
          : "flex-end",
        mb: 2,
      }}
    >
      <Paper
        sx={{
          p: 2,
          maxWidth: "75%",
          borderRadius: 3,
        }}
      >
        <Typography>
          {text}
        </Typography>
      </Paper>
    </Box>
  );
}

export default Message;