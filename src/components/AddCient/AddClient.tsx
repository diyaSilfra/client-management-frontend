import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
  Alert,
  Snackbar,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stepper,
  Step,
  StepLabel,
  IconButton,
  Chip,
  FormControlLabel,
  Checkbox,
  FormGroup,
} from "@mui/material";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  Business as BusinessIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  CreditCard as CreditCardIcon,
  Notes as NotesIcon,
  People as PeopleIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import { ClientFormData, ClientUser } from "../../types";
import { useClient } from "../../hooks/useClient";

const industries = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "retail", label: "Retail" },
  { value: "education", label: "Education" },
  { value: "consulting", label: "Consulting" },
  { value: "real-estate", label: "Real Estate" },
  { value: "media", label: "Media & Entertainment" },
  { value: "other", label: "Other" },
];

const currencies = [
  { code: "USD", label: "USD - US Dollar" },
  { code: "EUR", label: "EUR - Euro" },
  { code: "GBP", label: "GBP - British Pound" },
  { code: "CAD", label: "CAD - Canadian Dollar" },
  { code: "AUD", label: "AUD - Australian Dollar" },
  { code: "JPY", label: "JPY - Japanese Yen" },
];

const paymentTerms = [
  { value: "net15", label: "Net 15" },
  { value: "net30", label: "Net 30" },
  { value: "net45", label: "Net 45" },
  { value: "net60", label: "Net 60" },
  { value: "due-on-receipt", label: "Due on Receipt" },
  { value: "custom", label: "Custom Terms" },
];

const userRoles = [
  { value: "client-approver", label: "Client Approver" },
  { value: "client-user", label: "Client User" },
  { value: "client-tester", label: "Client Tester" },
];

const steps = ["Basic Details", "Client Users"];

const AddClient: React.FC = () => {
  const navigate = useNavigate();
  const { addClient, addUser, loading } = useClient();
  const [activeStep, setActiveStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Client form state
  const [formData, setFormData] = useState<ClientFormData>({
    name: "",
    clientCode: "",
    industry: "",
    status: "active",
    contactName: "",
    email: "",
    phone: "",
    designation: "",
    address: "",
    billingEmail: "",
    preferredCurrency: "USD",
    paymentTerms: "net30",
    internalNotes: "",
    documents: [],
  });

  // Users state
  const [users, setUsers] = useState<Omit<ClientUser, "id" | "clientId">[]>([]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    roles: [] as string[],
    dateAdded: new Date().toISOString().split("T")[0],
    addedBy: "Current User",
    status: "active" as const,
  });

  const generateClientCode = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    const code = `CLI-${timestamp}-${random}`;
    setFormData((prev) => ({ ...prev, clientCode: code }));
  };

  useEffect(() => {
    generateClientCode();
  }, []);

  const handleInputChange = (field: keyof ClientFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleUserInputChange = (field: string, value: string) => {
    setNewUser((prev) => ({ ...prev, [field]: value }));
  };

  const handleUserRoleChange = (role: string, checked: boolean) => {
    setNewUser((prev) => ({
      ...prev,
      roles: checked
        ? [...prev.roles, role]
        : prev.roles.filter((r) => r !== role),
    }));
  };

  const validateClientForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Client name is required";
    }
    if (!formData.contactName.trim()) {
      newErrors.contactName = "Contact name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateUserForm = (): boolean => {
    return Boolean(
      newUser.firstName.trim() &&
        newUser.lastName.trim() &&
        newUser.email.trim() &&
        newUser.roles.length > 0 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email)
    );
  };

  const handleAddUser = () => {
    if (validateUserForm()) {
      setUsers((prev) => [...prev, newUser]);
      setNewUser({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        roles: [],
        dateAdded: new Date().toISOString().split("T")[0],
        addedBy: "Current User",
        status: "active",
      });
      setShowAddUser(false);
    }
  };

  const handleRemoveUser = (index: number) => {
    setUsers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (activeStep === 0) {
      if (validateClientForm()) {
        setActiveStep(1);
      }
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateClientForm()) {
      setActiveStep(0);
      return;
    }

    try {
      const newClient = await addClient(formData);

      // Add users if any
      for (const user of users) {
        await addUser({
          ...user,
          clientId: newClient.id,
        });
      }

      setShowSuccess(true);

      // Redirect after success
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error creating client:", error);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  const SectionTitle: React.FC<{ icon: React.ReactNode; title: string }> = ({
    icon,
    title,
  }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
      {icon}
      <Typography variant="h6" component="h3">
        {title}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Typography variant="h4" component="h1" gutterBottom>
        Add New Client
      </Typography>

      {/* Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stepper activeStep={activeStep}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Form Content */}
      <Box sx={{ display: "flex", gap: 3 }}>
        {/* Navigation Sidebar */}
        <Paper sx={{ width: 220, flexShrink: 0, p: 2 }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton
                selected={activeStep === 0}
                onClick={() => setActiveStep(0)}
              >
                <ListItemIcon>
                  <BusinessIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Basic Details"
                  primaryTypographyProps={{ fontSize: "0.875rem" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                selected={activeStep === 1}
                onClick={() => setActiveStep(1)}
              >
                <ListItemIcon>
                  <PeopleIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Client Users"
                  primaryTypographyProps={{ fontSize: "0.875rem" }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Paper>

        {/* Main Form */}
        <Card sx={{ flex: 1 }}>
          <CardContent sx={{ p: 4 }}>
            {activeStep === 0 && (
              <Box>
                {/* Basic Details */}
                <SectionTitle
                  icon={<BusinessIcon color="primary" />}
                  title="Basic Details"
                />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Client Name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      required
                      error={!!errors.name}
                      helperText={errors.name}
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <TextField
                        fullWidth
                        label="Client Code / ID"
                        value={formData.clientCode}
                        onChange={(e) =>
                          handleInputChange("clientCode", e.target.value)
                        }
                        size="small"
                        placeholder="Auto-generated"
                      />
                      <IconButton onClick={generateClientCode} color="primary">
                        <RefreshIcon />
                      </IconButton>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Industry</InputLabel>
                      <Select
                        value={formData.industry}
                        onChange={(e) =>
                          handleInputChange("industry", e.target.value)
                        }
                        label="Industry"
                      >
                        <MenuItem value="">Select Industry</MenuItem>
                        {industries.map((industry) => (
                          <MenuItem key={industry.value} value={industry.value}>
                            {industry.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Status</InputLabel>
                      <Select
                        value={formData.status}
                        onChange={(e) =>
                          handleInputChange("status", e.target.value)
                        }
                        label="Status"
                      >
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                        <MenuItem value="prospect">Prospect</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                {/* Primary Contact */}
                <SectionTitle
                  icon={<PersonIcon color="primary" />}
                  title="Primary Contact"
                />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Contact Name"
                      value={formData.contactName}
                      onChange={(e) =>
                        handleInputChange("contactName", e.target.value)
                      }
                      required
                      error={!!errors.contactName}
                      helperText={errors.contactName}
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      required
                      error={!!errors.email}
                      helperText={errors.email}
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Phone"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Designation"
                      value={formData.designation}
                      onChange={(e) =>
                        handleInputChange("designation", e.target.value)
                      }
                      size="small"
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                {/* Address */}
                <SectionTitle
                  icon={<LocationIcon color="primary" />}
                  title="Address"
                />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid size={12}>
                    <TextField
                      fullWidth
                      label="Full Address"
                      value={formData.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      size="small"
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                {/* Billing Information */}
                <SectionTitle
                  icon={<CreditCardIcon color="primary" />}
                  title="Billing Information"
                />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Billing Email"
                      type="email"
                      value={formData.billingEmail}
                      onChange={(e) =>
                        handleInputChange("billingEmail", e.target.value)
                      }
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Preferred Currency</InputLabel>
                      <Select
                        value={formData.preferredCurrency}
                        onChange={(e) =>
                          handleInputChange("preferredCurrency", e.target.value)
                        }
                        label="Preferred Currency"
                      >
                        {currencies.map((currency) => (
                          <MenuItem key={currency.code} value={currency.code}>
                            {currency.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Payment Terms</InputLabel>
                      <Select
                        value={formData.paymentTerms}
                        onChange={(e) =>
                          handleInputChange("paymentTerms", e.target.value)
                        }
                        label="Payment Terms"
                      >
                        {paymentTerms.map((term) => (
                          <MenuItem key={term.value} value={term.value}>
                            {term.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                {/* Notes */}
                <SectionTitle
                  icon={<NotesIcon color="primary" />}
                  title="Notes & Attachments"
                />
                <Grid container spacing={3}>
                  <Grid size={12}>
                    <TextField
                      fullWidth
                      label="Internal Notes"
                      multiline
                      rows={4}
                      value={formData.internalNotes}
                      onChange={(e) =>
                        handleInputChange("internalNotes", e.target.value)
                      }
                      size="small"
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {activeStep === 1 && (
              <Box>
                <SectionTitle
                  icon={<PeopleIcon color="primary" />}
                  title="Client Users"
                />

                {/* Existing Users */}
                {users.length > 0 && (
                  <Box sx={{ mb: 3 }}>
                    {users.map((user, index) => (
                      <Card
                        key={index}
                        variant="outlined"
                        sx={{
                          p: 2,
                          mb: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle1">
                            {user.firstName} {user.lastName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {user.department} • {user.email}
                          </Typography>
                          <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                            {user.roles.map((role) => (
                              <Chip
                                key={role}
                                label={role.replace("-", " ")}
                                size="small"
                              />
                            ))}
                          </Box>
                        </Box>
                        <IconButton
                          onClick={() => handleRemoveUser(index)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Card>
                    ))}
                  </Box>
                )}

                {/* Add User Form */}
                {showAddUser ? (
                  <Card variant="outlined" sx={{ p: 3, mb: 3 }}>
                    <Typography variant="h6" gutterBottom>
                      Add New User
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="First Name"
                          value={newUser.firstName}
                          onChange={(e) =>
                            handleUserInputChange("firstName", e.target.value)
                          }
                          required
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Last Name"
                          value={newUser.lastName}
                          onChange={(e) =>
                            handleUserInputChange("lastName", e.target.value)
                          }
                          required
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Email"
                          type="email"
                          value={newUser.email}
                          onChange={(e) =>
                            handleUserInputChange("email", e.target.value)
                          }
                          required
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Phone"
                          value={newUser.phone}
                          onChange={(e) =>
                            handleUserInputChange("phone", e.target.value)
                          }
                          size="small"
                        />
                      </Grid>
                      <Grid size={12}>
                        <TextField
                          fullWidth
                          label="Department"
                          value={newUser.department}
                          onChange={(e) =>
                            handleUserInputChange("department", e.target.value)
                          }
                          size="small"
                        />
                      </Grid>
                      <Grid size={12}>
                        <Typography variant="subtitle2" gutterBottom>
                          Roles *
                        </Typography>
                        <FormGroup row>
                          {userRoles.map((role) => (
                            <FormControlLabel
                              key={role.value}
                              control={
                                <Checkbox
                                  checked={newUser.roles.includes(role.value)}
                                  onChange={(e) =>
                                    handleUserRoleChange(
                                      role.value,
                                      e.target.checked
                                    )
                                  }
                                />
                              }
                              label={role.label}
                            />
                          ))}
                        </FormGroup>
                      </Grid>
                      <Grid size={12}>
                        <Box sx={{ display: "flex", gap: 2 }}>
                          <Button
                            variant="contained"
                            onClick={handleAddUser}
                            disabled={!validateUserForm()}
                            startIcon={<SaveIcon />}
                          >
                            Create User
                          </Button>
                          <Button
                            variant="outlined"
                            onClick={() => setShowAddUser(false)}
                            startIcon={<CancelIcon />}
                          >
                            Cancel
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </Card>
                ) : (
                  <Card
                    variant="outlined"
                    sx={{
                      p: 3,
                      //   textAlign: "center",
                      border: "2px dashed",
                      borderColor: "divider",
                      cursor: "pointer",
                      "&:hover": {
                        borderColor: "primary.main",
                        backgroundColor: "action.hover",
                      },
                    }}
                    onClick={() => setShowAddUser(true)}
                  >
                    <PeopleIcon
                      sx={{ fontSize: 32, color: "primary.main", mb: 1 }}
                    />
                    <Typography variant="body1" gutterBottom>
                      Add New User
                    </Typography>
                    <Button variant="contained" startIcon={<PeopleIcon />}>
                      Add User
                    </Button>
                  </Card>
                )}
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>

      {/* Form Actions */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={handleCancel}
              startIcon={<CancelIcon />}
            >
              Cancel
            </Button>
            {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={loading}
                startIcon={<SaveIcon />}
              >
                {loading ? "Creating..." : "Create Client"}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Client created successfully! Redirecting to client list...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddClient;
