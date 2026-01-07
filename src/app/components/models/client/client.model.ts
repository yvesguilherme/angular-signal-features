export interface IClientAddress {
  contactName: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface IClient {
  id?: number;
  name: string;
  industry: string;
  status: 'Active' | 'Inactive' | 'Prospect';
  primaryAddress: IClientAddress;
  billingSameAsPrimary: boolean;
  billingAddress: IClientAddress;
}

export function emptyAddress(): IClientAddress {
  return {
    contactName: '',
    street: '',
    number: '',
    complement: '',
    city: '',
    neighborhood: '',
    state: '',
    zip: '',
    country: ''
  };
};