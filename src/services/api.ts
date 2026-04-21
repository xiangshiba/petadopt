import { Pet } from '../data/pets';

const API_BASE_URL = '/api';

export const api = {
  // Pets
  async getPets(): Promise<Pet[]> {
    const response = await fetch(`${API_BASE_URL}/pets`);
    if (!response.ok) throw new Error('Failed to fetch pets');
    return response.json();
  },

  async getPet(id: string): Promise<Pet> {
    const response = await fetch(`${API_BASE_URL}/pets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch pet');
    return response.json();
  },

  async createPet(petData: Omit<Pet, 'id'>): Promise<Pet> {
    const response = await fetch(`${API_BASE_URL}/pets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(petData),
    });
    if (!response.ok) throw new Error('Failed to create pet');
    return response.json();
  },

  // Applications
  async getApplications(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/applications`);
    if (!response.ok) throw new Error('Failed to fetch applications');
    return response.json();
  },

  async submitApplication(applicationData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(applicationData),
    });
    if (!response.ok) throw new Error('Failed to submit application');
    return response.json();
  }
};
