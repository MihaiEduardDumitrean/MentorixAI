import {
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

const conversations = [
  {
    id: 1,
    title: "New Chat",
  },
  {
    id: 2,
    title: "Business Plan",
  },
  {
    id: 3,
    title: "Marketing Ideas",
  },
  {
    id: 4,
    title: "Travel to Japan",
  },
  {
    id: 5,
    title: "Security Report",
  },
];

function ConversationList() {
  return (
    <Paper
      sx={{
        height: "100%",
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box p={2}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 3,
            py: 1.2,
          }}
        >
          New Chat
        </Button>
      </Box>

      <Divider />

      <Box
        sx={{
          px: 2,
          py: 1,
        }}
      >
        <Typography
          variant="subtitle2"
          color="text.secondary"
        >
          Conversations
        </Typography>
      </Box>

      <List
        sx={{
          overflowY: "auto",
          flexGrow: 1,
        }}
      >
        {conversations.map((conversation) => (
          <ListItemButton
            key={conversation.id}
            sx={{
              mx: 1,
              mb: 1,
              borderRadius: 2,
            }}
          >
            <ListItemText
              primary={conversation.title}
            />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}

export default ConversationList;