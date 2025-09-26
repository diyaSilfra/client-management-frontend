export interface Client {
  id: number;
  name: string;
  clientCode: string;
  industry: string;
  status: "active" | "inactive" | "prospect";
  contactName: string;
  email: string;
  phone?: string;
  designation?: string;
  address: string;
  billingEmail?: string;
  preferredCurrency: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY";
  paymentTerms:
    | "net15"
    | "net30"
    | "net45"
    | "net60"
    | "due-on-receipt"
    | "custom";
  internalNotes?: string;
  documents?: string[];
  dateAdded?: string;
  addedBy?: string;
}

export interface ClientUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  roles: string[];
  dateAdded: string;
  addedBy: string;
  status: "active" | "inactive";
  clientId: number;
}

export interface Industry {
  value: string;
  label: string;
}

export interface Currency {
  code: string;
  label: string;
}

export interface PaymentTerm {
  value: string;
  label: string;
}

export interface ClientFormData extends Omit<Client, "id"> {}

export interface UserRole {
  value: string;
  label: string;
}
