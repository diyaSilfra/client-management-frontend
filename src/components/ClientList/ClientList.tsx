import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  //   Dialog,
  //   DialogTitle,
  //   DialogContent,
  //   DialogActions,
  //   Paper,
  Skeleton,
  //   Alert,
  Link,
} from "@mui/material";
import {
  Add as AddIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Edit as EditIcon,
  //   Visibility as ViewIcon,
  //   Close as CloseIcon,
} from "@mui/icons-material";
import { Client } from "../../types";
import ClientDetailsModal from "./ClientDetailsModal";
import { useClient } from "../../hooks/useClient";

type SortField = keyof Client;
type SortDirection = "asc" | "desc";

const ClientList: React.FC = () => {
  const navigate = useNavigate();
  const { clients, loading, searchClients } = useClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const filteredClients = useMemo(() => {
    return searchClients(searchQuery);
  }, [searchClients, searchQuery]);

  const sortedClients = useMemo(() => {
    return [...filteredClients].sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (!aValue && !bValue) return 0;
      if (!aValue) return 1;
      if (!bValue) return -1;

      const comparison = aValue.toString().localeCompare(bValue.toString());
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [filteredClients, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleViewClient = (client: Client) => {
    setSelectedClient(client);
    setEditMode(false);
    setDetailsModalOpen(true);
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setEditMode(true);
    setDetailsModalOpen(true);
  };

  const handleCloseModal = () => {
    setDetailsModalOpen(false);
    setSelectedClient(null);
    setEditMode(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "success";
      case "inactive":
        return "error";
      case "prospect":
        return "warning";
      default:
        return "default";
    }
  };

  //   const getIndustryDisplay = (industry: string) => {
  //     return (
  //       industry.charAt(0).toUpperCase() + industry.slice(1).replace("-", " ")
  //     );
  //   };

  if (loading && clients.length === 0) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" width="100%" height={400} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h2">
          Client Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/add-client")}
          sx={{ fontWeight: 500 }}
        >
          Add New Client
        </Button>
      </Box>

      {/* Search Section */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search clients by name, email, contact person, industry, or status..."
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton onClick={handleClearSearch} size="small">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary">
          {searchQuery
            ? `Found ${filteredClients.length} clients matching your search`
            : `Showing all ${clients.length} clients`}
        </Typography>
      </Card>

      {/* Client Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f9fafb" }}>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "name"}
                    direction={sortField === "name" ? sortDirection : "asc"}
                    onClick={() => handleSort("name")}
                  >
                    NAME
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "contactName"}
                    direction={
                      sortField === "contactName" ? sortDirection : "asc"
                    }
                    onClick={() => handleSort("contactName")}
                  >
                    CONTACT PERSON
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "email"}
                    direction={sortField === "email" ? sortDirection : "asc"}
                    onClick={() => handleSort("email")}
                  >
                    EMAIL
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "phone"}
                    direction={sortField === "phone" ? sortDirection : "asc"}
                    onClick={() => handleSort("phone")}
                  >
                    PHONE
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "address"}
                    direction={sortField === "address" ? sortDirection : "asc"}
                    onClick={() => handleSort("address")}
                  >
                    ADDRESS
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === "status"}
                    direction={sortField === "status" ? sortDirection : "asc"}
                    onClick={() => handleSort("status")}
                  >
                    STATUS
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">ACTIONS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedClients.map((client) => (
                <TableRow key={client.id} hover>
                  <TableCell>
                    <Link
                      component="button"
                      variant="body2"
                      onClick={() => handleViewClient(client)}
                      sx={{ fontWeight: 600, textAlign: "left" }}
                    >
                      {client.name}
                    </Link>
                  </TableCell>
                  <TableCell>{client.contactName}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.phone || "—"}</TableCell>
                  <TableCell>{client.address}</TableCell>
                  <TableCell>
                    <Chip
                      label={client.status}
                      color={
                        getStatusColor(client.status) as
                          | "success"
                          | "error"
                          | "warning"
                          | "default"
                      }
                      size="small"
                      sx={{ textTransform: "capitalize" }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleEditClient(client)}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {sortedClients.length === 0 && (
          <Box sx={{ p: 4, textAlign: "center" }}>
            <SearchIcon sx={{ fontSize: 48, color: "text.disabled", mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No clients found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search criteria or{" "}
              <Link component="button" onClick={() => navigate("/add-client")}>
                add a new client
              </Link>
              .
            </Typography>
          </Box>
        )}
      </Card>

      {/* Client Details Modal */}
      {selectedClient && (
        <ClientDetailsModal
          open={detailsModalOpen}
          client={selectedClient}
          editMode={editMode}
          onClose={handleCloseModal}
          onEdit={() => setEditMode(true)}
          onCancelEdit={() => setEditMode(false)}
        />
      )}
    </Box>
  );
};

export default ClientList;
