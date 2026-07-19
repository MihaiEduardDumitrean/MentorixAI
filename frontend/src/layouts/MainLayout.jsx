import {
  AppBar,
  Avatar,
  Badge,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  BusinessCenterOutlined,
  CodeOutlined,
  DashboardOutlined,
  DarkModeOutlined,
  DescriptionOutlined,
  FlightTakeoffOutlined,
  HistoryOutlined,
  LocalLibraryOutlined,
  NotificationsOutlined,
  PaymentsOutlined,
  Search,
  SecurityOutlined,
  SettingsOutlined,
  StorefrontOutlined,
  ViewModuleOutlined,
} from "@mui/icons-material";

import { NavLink, Outlet, useLocation } from "react-router-dom";

const drawerWidth = 260;

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardOutlined />,
  },
  {
    label: "Business",
    path: "/business",
    icon: <BusinessCenterOutlined />,
  },
  {
    label: "Documents",
    path: "/documents",
    icon: <DescriptionOutlined />,
  },
  {
    label: "Marketing",
    path: "/marketing",
    icon: <StorefrontOutlined />,
  },
  {
    label: "Security",
    path: "/security",
    icon: <SecurityOutlined />,
  },
  {
    label: "Education",
    path: "/education",
    icon: <LocalLibraryOutlined />,
  },
  {
    label: "Travel",
    path: "/travel",
    icon: <FlightTakeoffOutlined />,
  },
  {
    label: "Developers",
    path: "/developers",
    icon: <CodeOutlined />,
  },
  {
    label: "Templates",
    path: "/templates",
    icon: <ViewModuleOutlined />,
  },
  {
    label: "History",
    path: "/history",
    icon: <HistoryOutlined />,
  },
  {
    label: "Billing",
    path: "/billing",
    icon: <PaymentsOutlined />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <SettingsOutlined />,
  },
];

function MainLayout() {
  const location = useLocation();

  const currentPage =
    menuItems.find((item) => item.path === location.pathname)?.label ||
    "MentorixAI";

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            noWrap
            sx={{
              minWidth: 180,
              fontWeight: 600,
            }}
          >
            {currentPage}
          </Typography>

          <Paper
            component="form"
            onSubmit={(event) => event.preventDefault()}
            sx={{
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              maxWidth: 600,
              px: 2,
              py: 0.5,
              bgcolor: "background.paper",
              boxShadow: "none",
            }}
          >
            <Search sx={{ color: "text.secondary", mr: 1 }} />

            <InputBase
              placeholder="Search MentorixAI..."
              inputProps={{
                "aria-label": "Search MentorixAI",
              }}
              sx={{ flexGrow: 1 }}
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
            <Tooltip title="Switch theme">
              <IconButton color="inherit" aria-label="Switch theme">
                <DarkModeOutlined />
              </IconButton>
            </Tooltip>

            <Tooltip title="Notifications">
              <IconButton color="inherit" aria-label="Notifications">
                <Badge badgeContent={3} color="error">
                  <NotificationsOutlined />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="User profile">
              <IconButton aria-label="User profile">
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    fontSize: 15,
                  }}
                >
                  MD
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: 24,
          }}
        >
          MentorixAI
        </Toolbar>

        <List sx={{ px: 1 }}>
          {menuItems.map((item) => (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={NavLink}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{
                  borderRadius: 2,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: "inherit",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: "background.default",
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

export default MainLayout;