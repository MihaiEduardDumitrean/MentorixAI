import { useState } from "react";

import {
  Box,
  IconButton,
  TextField,
} from "@mui/material";

import SendRoundedIcon from "@mui/icons-material/SendRounded";

function ChatInput({ onSend }) {

  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;

    onSend(text);

    setText("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        p: 2,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <TextField
        fullWidth
        placeholder="Type your message..."
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        multiline
        maxRows={6}
      />

      <IconButton
        color="primary"
        onClick={sendMessage}
      >
        <SendRoundedIcon />
      </IconButton>
    </Box>
  );
}

export default ChatInput;