import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeOutlined,
  BoltOutlined,
  BusinessCenterOutlined,
  DescriptionOutlined,
  FlightOutlined,
  FolderOutlined,
  SchoolOutlined,
  SecurityOutlined,
  StorefrontOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";

import { useAuth } from "../../context/AuthContext";

const statistics = [
  {
    title: "AI Requests",
    value: "248",
    icon: <AutoAwesomeOutlined fontSize="large" />,
  },
  {
    title: "Documents",
    value: "31",
    icon: <FolderOutlined fontSize="large" />,
  },
  {
    title: "Time Saved",
    value: "87 h",
    icon: <BoltOutlined fontSize="large" />,
  },
  {
    title: "Growth",
    value: "+18%",
    icon: <TrendingUpOutlined fontSize="large" />,
  },
];

const modules = [
  {
    title: "Business",
    description: "Business plans, invoices, finance and strategy.",
    icon: <BusinessCenterOutlined sx={{ fontSize: 45 }} />,
  },
  {
    title: "Documents",
    description: "Contracts, CVs and legal documents.",
    icon: <DescriptionOutlined sx={{ fontSize: 45 }} />,
  },
  {
    title: "Marketing",
    description: "Posts, ads and social media.",
    icon: <StorefrontOutlined sx={{ fontSize: 45 }} />,
  },
  {
    title: "Security",
    description: "Risk analysis and security reports.",
    icon: <SecurityOutlined sx={{ fontSize: 45 }} />,
  },
  {
    title: "Education",
    description: "Courses and AI tutoring.",
    icon: <SchoolOutlined sx={{ fontSize: 45 }} />,
  },
  {
    title: "Travel",
    description: "Travel planning and itineraries.",
    icon: <FlightOutlined sx={{ fontSize: 45 }} />,
  },
];

function Dashboard() {
  const { user } = useAuth();

  console.log("Authenticated user:", user);

  const firstName = user?.name?.trim().split(" ")[0] || "User";

  return (
    <Box>
      <Typography variant="h3" fontWeight="bold">
        Welcome back, {firstName} 👋
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Your AI workspace is ready.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {statistics.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 4,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography color="text.secondary">
                    {item.title}
                  </Typography>

                  <Typography variant="h4" fontWeight="bold">
                    {item.value}
                  </Typography>
                </Box>

                {item.icon}
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 5,
          borderRadius: 4,
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Quick Actions
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          flexWrap="wrap"
          useFlexGap
        >
          <Button variant="contained">
            New Document
          </Button>

          <Button variant="contained">
            AI Chat
          </Button>

          <Button variant="contained">
            Business Plan
          </Button>

          <Button variant="contained">
            Marketing Post
          </Button>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        {modules.map((module) => (
          <Grid
            key={module.title}
            size={{ xs: 12, md: 6, lg: 4 }}
          >
            <Card
              sx={{
                height: "100%",
                borderRadius: 4,
                transition: ".25s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 10,
                },
              }}
            >
              <CardActionArea sx={{ height: "100%" }}>
                <CardContent>
                  <Stack spacing={2} alignItems="center" py={2}>
                    {module.icon}

                    <Typography variant="h5" fontWeight="bold">
                      {module.title}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      sx={{ textAlign: "center" }}
                    >
                      {module.description}
                    </Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;