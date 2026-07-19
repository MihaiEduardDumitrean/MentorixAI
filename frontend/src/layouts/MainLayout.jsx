import { useState } from "react";

import {
  Box,
  CssBaseline,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import {
  BusinessCenterOutlined,
  CodeOutlined,
  DashboardOutlined,
  DescriptionOutlined,
  FlightTakeoffOutlined,
  HistoryOutlined,
  LocalLibraryOutlined,
  PaymentsOutlined,
  SecurityOutlined,
  SettingsOutlined,
  StorefrontOutlined,
  ViewModuleOutlined,
} from "@mui/icons-material";

import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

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

const drawerWidth = 260;

function MainLayout() {
  const location = useLocation();

  const theme = useTheme();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const currentPage =
    menuItems.find(
      (item) => item.path === location.pathname
    )?.label || "MentorixAI";

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNavigation = () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <Topbar
        currentPage={currentPage}
        isMobile={isMobile}
        handleDrawerToggle={handleDrawerToggle}
      />

      <Sidebar
        menuItems={menuItems}
        location={location}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        handleNavigation={handleNavigation}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: {
            md: `${drawerWidth}px`,
          },
          p: 3,
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Toolbar />

        <Outlet />
      </Box>
    </Box>
  );
}

export default MainLayout;