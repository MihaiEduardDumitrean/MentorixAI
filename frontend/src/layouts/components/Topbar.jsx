import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  InputBase,
  Paper,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  DarkModeOutlined,
  MenuOutlined,
  NotificationsOutlined,
  Search,
} from "@mui/icons-material";

function Topbar({
  currentPage,
  isMobile,
  handleDrawerToggle,
}) {
  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        {isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <MenuOutlined />
          </IconButton>
        )}

        <Typography
          variant="h6"
          noWrap
          sx={{
            minWidth: {
              xs: "auto",
              md: 180,
            },
            fontWeight: 600,
          }}
        >
          {currentPage}
        </Typography>

        <Paper
          component="form"
          onSubmit={(e) => e.preventDefault()}
          sx={{
            display: {
              xs: "none",
              sm: "flex",
            },
            alignItems: "center",
            flexGrow: 1,
            maxWidth: 600,
            px: 2,
            py: 0.5,
            bgcolor: "background.paper",
            boxShadow: "none",
          }}
        >
          <Search
            sx={{
              color: "text.secondary",
              mr: 1,
            }}
          />

          <InputBase
            placeholder="Search MentorixAI..."
            sx={{
              flexGrow: 1,
            }}
          />
        </Paper>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            ml: "auto",
          }}
        >
          <Tooltip title="Dark Mode">
            <IconButton color="inherit">
              <DarkModeOutlined />
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton color="inherit">
              <Badge
                badgeContent={3}
                color="error"
              >
                <NotificationsOutlined />
              </Badge>
            </IconButton>
          </Tooltip>

          <Avatar
            sx={{
              width: 34,
              height: 34,
              fontSize: 15,
            }}
          >
            MD
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Topbar;