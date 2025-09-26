import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Badge,
  Breadcrumbs,
  Link,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
  AccountTree as ProjectIcon,
  Assignment as TaskIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  ChevronRight as ChevronRightIcon,
} from "@mui/icons-material";

const DRAWER_WIDTH = 280;

const menuItems = [
  { text: "Dashboard", icon: <HomeIcon />, path: "/" },
  { text: "Clients", icon: <PeopleIcon />, path: "/" },
  { text: "Analytics", icon: <TrendingUpIcon />, path: "/analytics" },
  { text: "Projects", icon: <ProjectIcon />, path: "/projects" },
  { text: "Tasks", icon: <TaskIcon />, path: "/tasks" },
  { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === "/")
      return [
        { label: "Dashboard", href: "/" },
        { label: "Client Management" },
      ];
    if (path === "/add-client")
      return [
        { label: "Dashboard", href: "/" },
        { label: "Client Management", href: "/" },
        { label: "Add New Client" },
      ];
    if (path.includes("/edit-client"))
      return [
        { label: "Dashboard", href: "/" },
        { label: "Client Management", href: "/" },
        { label: "Edit Client" },
      ];
    return [{ label: "Dashboard" }];
  };

  const drawer = (
    <Box>
      <Box sx={{ p: 3, borderBottom: 1, borderColor: "divider" }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: "bold" }}>
          <Box component="span" sx={{ color: "primary.light" }}>
            Project
          </Box>
          <Box component="span" sx={{ color: "primary.dark" }}>
            Accel
          </Box>
        </Typography>
      </Box>
      <List sx={{ pt: 3 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ px: 2, mb: 1 }}>
            <ListItemButton
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
              sx={{
                borderRadius: 2,
                "&.Mui-selected": {
                  backgroundColor: "primary.main",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                  "& .MuiListItemIcon-root": {
                    color: "white",
                  },
                },
                "&:hover": {
                  backgroundColor: "action.hover",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const breadcrumbs = getBreadcrumbs();

  return (
    <Box sx={{ display: "flex" }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          backgroundColor: "white",
          color: "text.primary",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h5"
              component="h1"
              sx={{ fontWeight: 600, mb: 1 }}
            >
              Client Management
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton color="inherit">
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <IconButton color="inherit">
              <SettingsIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Navigation Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      >
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: DRAWER_WIDTH,
                background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)",
                color: "white",
              },
            }}
          >
            {drawer}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            sx={{
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: DRAWER_WIDTH,
                background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)",
                color: "white",
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        )}
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          backgroundColor: "background.default",
          minHeight: "100vh",
        }}
      >
        <Toolbar />

        {/* Breadcrumbs */}
        <Box
          sx={{
            px: 3,
            py: 2,
            backgroundColor: "#f9fafb",
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Breadcrumbs
            separator={<ChevronRightIcon fontSize="small" />}
            aria-label="breadcrumb"
          >
            {breadcrumbs.map((crumb, index) =>
              crumb.href ? (
                <Link
                  key={index}
                  color="inherit"
                  href={crumb.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(crumb.href!);
                  }}
                  sx={{ textDecoration: "none", fontSize: "0.875rem" }}
                >
                  {index === 0 && (
                    <HomeIcon sx={{ mr: 0.5, fontSize: "1rem" }} />
                  )}
                  {crumb.label}
                </Link>
              ) : (
                <Typography
                  key={index}
                  color="text.primary"
                  fontSize="0.875rem"
                >
                  {crumb.label}
                </Typography>
              )
            )}
          </Breadcrumbs>
        </Box>

        {/* Page Content */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
