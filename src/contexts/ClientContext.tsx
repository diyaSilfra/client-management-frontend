import React, { createContext, useState, useCallback } from "react";
import { Client, ClientUser } from "../types";

// Mock data
const mockClients: Client[] = [
  {
    id: 1,
    name: "TechCorp Solutions",
    clientCode: "CLI-1a2b3c4d5e-ABC12",
    industry: "technology",
    status: "active",
    contactName: "Sarah Johnson",
    email: "sarah@techcorp.com",
    phone: "(555) 123-4567",
    designation: "Chief Technology Officer",
    address: "123 Tech Street, San Francisco, CA 94105",
    billingEmail: "billing@techcorp.com",
    preferredCurrency: "USD",
    paymentTerms: "net30",
    internalNotes:
      "Key technology partner for cloud infrastructure projects. Excellent payment history.",
    documents: ["contract.pdf", "nda.pdf"],
  },
  {
    id: 2,
    name: "Global Healthcare Inc",
    clientCode: "CLI-2b3c4d5e6f-DEF34",
    industry: "healthcare",
    status: "active",
    contactName: "Dr. Michael Chen",
    email: "mchen@globalhealth.com",
    phone: "(555) 234-5678",
    designation: "Chief Medical Officer",
    address: "456 Medical Center Dr, Boston, MA 02115",
    billingEmail: "accounts@globalhealth.com",
    preferredCurrency: "USD",
    paymentTerms: "net45",
    internalNotes:
      "Large healthcare network with multiple locations. Requires HIPAA compliance.",
    documents: ["service-agreement.pdf", "compliance-cert.pdf"],
  },
  {
    id: 3,
    name: "FinanceFirst Bank",
    clientCode: "CLI-3c4d5e6f7g-GHI56",
    industry: "finance",
    status: "active",
    contactName: "Jennifer Williams",
    email: "jwilliams@financefirst.com",
    phone: "(555) 345-6789",
    designation: "VP of Operations",
    address: "789 Financial Plaza, New York, NY 10001",
    billingEmail: "billing@financefirst.com",
    preferredCurrency: "USD",
    paymentTerms: "net30",
    internalNotes:
      "Major banking institution with strict compliance requirements.",
    documents: ["banking-agreement.pdf", "compliance-docs.pdf"],
  },
  {
    id: 4,
    name: "Manufacturing Plus",
    clientCode: "CLI-4d5e6f7g8h-JKL78",
    industry: "manufacturing",
    status: "active",
    contactName: "Robert Davis",
    email: "rdavis@manufacturingplus.com",
    phone: "(555) 456-7890",
    designation: "Operations Director",
    address: "321 Industrial Blvd, Detroit, MI 48201",
    billingEmail: "accounts@manufacturingplus.com",
    preferredCurrency: "USD",
    paymentTerms: "net45",
    internalNotes:
      "Large-scale manufacturing operations with multiple facilities.",
    documents: ["manufacturing-contract.pdf", "safety-cert.pdf"],
  },
  {
    id: 5,
    name: "Retail Solutions Co",
    clientCode: "CLI-5e6f7g8h9i-MNO90",
    industry: "retail",
    status: "active",
    contactName: "Amanda Rodriguez",
    email: "arodriguez@retailsolutions.com",
    phone: "(555) 567-8901",
    designation: "Retail Manager",
    address: "654 Shopping Center Dr, Chicago, IL 60601",
    billingEmail: "billing@retailsolutions.com",
    preferredCurrency: "USD",
    paymentTerms: "net30",
    internalNotes: "Multi-location retail chain with e-commerce platform.",
    documents: ["retail-agreement.pdf", "ecommerce-contract.pdf"],
  },
];

interface ClientContextData {
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  users: ClientUser[];
  setUsers: React.Dispatch<React.SetStateAction<ClientUser[]>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  addClient: (client: Omit<Client, "id">) => Promise<Client>;
  updateClient: (id: number, client: Partial<Client>) => Promise<void>;
  deleteClient: (id: number) => Promise<void>;
  getClient: (id: number) => Client | undefined;
  searchClients: (query: string) => Client[];
  addUser: (user: Omit<ClientUser, "id">) => Promise<ClientUser>;
  updateUser: (id: number, user: Partial<ClientUser>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
  getUsersByClient: (clientId: number) => ClientUser[];
  generateClientCode: () => string;
}

const ClientContext = createContext<ClientContextData | undefined>(undefined);

const ClientContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [users, setUsers] = useState<ClientUser[]>([]);
  const [loading, setLoading] = useState(false);

  const generateClientCode = useCallback(() => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    return `CLI-${timestamp}-${random}`;
  }, []);

  const addClient = useCallback(
    async (clientData: Omit<Client, "id">): Promise<Client> => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const newClient: Client = {
          ...clientData,
          id: Math.max(...clients.map((c) => c.id), 0) + 1,
          clientCode: clientData.clientCode || generateClientCode(),
          dateAdded: new Date().toISOString().split("T")[0],
          addedBy: "Current User",
        };

        setClients((prev) => [...prev, newClient]);
        return newClient;
      } finally {
        setLoading(false);
      }
    },
    [clients, generateClientCode]
  );

  const updateClient = useCallback(
    async (id: number, clientData: Partial<Client>): Promise<void> => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        setClients((prev) =>
          prev.map((client) =>
            client.id === id ? { ...client, ...clientData } : client
          )
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const deleteClient = useCallback(async (id: number): Promise<void> => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setClients((prev) => prev.filter((client) => client.id !== id));
      setUsers((prev) => prev.filter((user) => user.clientId !== id));
    } finally {
      setLoading(false);
    }
  }, []);

  const getClient = useCallback(
    (id: number): Client | undefined => {
      return clients.find((client) => client.id === id);
    },
    [clients]
  );

  const searchClients = useCallback(
    (query: string): Client[] => {
      if (!query.trim()) return clients;

      const searchTerm = query.toLowerCase();
      return clients.filter(
        (client) =>
          client.name.toLowerCase().includes(searchTerm) ||
          client.contactName.toLowerCase().includes(searchTerm) ||
          client.email.toLowerCase().includes(searchTerm) ||
          client.industry.toLowerCase().includes(searchTerm) ||
          client.status.toLowerCase().includes(searchTerm) ||
          client.address.toLowerCase().includes(searchTerm)
      );
    },
    [clients]
  );

  const addUser = useCallback(
    async (userData: Omit<ClientUser, "id">): Promise<ClientUser> => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const newUser: ClientUser = {
          ...userData,
          id: Math.max(...users.map((u) => u.id), 0) + 1,
          dateAdded: new Date().toISOString().split("T")[0],
          addedBy: "Current User",
        };

        setUsers((prev) => [...prev, newUser]);
        return newUser;
      } finally {
        setLoading(false);
      }
    },
    [users]
  );

  const updateUser = useCallback(
    async (id: number, userData: Partial<ClientUser>): Promise<void> => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        setUsers((prev) =>
          prev.map((user) => (user.id === id ? { ...user, ...userData } : user))
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const deleteUser = useCallback(async (id: number): Promise<void> => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setUsers((prev) => prev.filter((user) => user.id !== id));
    } finally {
      setLoading(false);
    }
  }, []);

  const getUsersByClient = useCallback(
    (clientId: number): ClientUser[] => {
      return users.filter((user) => user.clientId === clientId);
    },
    [users]
  );

  return (
    <ClientContext.Provider
      value={{
        clients,
        setClients,
        users,
        setUsers,
        loading,
        setLoading,
        addClient,
        updateClient,
        deleteClient,
        getClient,
        searchClients,
        addUser,
        updateUser,
        deleteUser,
        getUsersByClient,
        generateClientCode,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
};

export { ClientContext, ClientContextProvider };
