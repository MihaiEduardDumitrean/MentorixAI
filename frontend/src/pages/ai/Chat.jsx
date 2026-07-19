import { useState } from "react";

import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import ConversationList from "./ConversationList";
import Message from "./Message";
import ChatInput from "./ChatInput";

function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello Mihai 👋 How can I help you today?",
    },
  ]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Adaugă mesajul utilizatorului
    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text,
      },
    ]);

    // Simulează răspunsul AI
    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: `I received your message: "${text}"`,
        },
      ]);
    }, 1000);
  };

  return (
    <Grid
      container
      spacing={3}
      sx={{
        height: "calc(100vh - 130px)",
      }}
    >
      <Grid size={{ xs: 12, md: 3 }}>
        <ConversationList />
      </Grid>

      <Grid size={{ xs: 12, md: 9 }}>
        <Paper
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              p: 3,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              MentorixAI Assistant
            </Typography>

            <Typography color="text.secondary">
              Ask anything. Your conversations will appear here.
            </Typography>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              overflowY: "auto",
              p: 3,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {messages.map((message, index) => (
              <Message
                key={index}
                role={message.role}
                text={message.text}
              />
            ))}
          </Box>

          <ChatInput onSend={handleSend} />
        </Paper>
      </Grid>
    </Grid>
  );
}

export default Chat;