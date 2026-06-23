const API_BASE_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const loginAdmin = async (email, password) => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Invalid credentials');
  return res.json();
};

export const registerAdmin = async (name, email, password) => {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Registration failed');
  }
  return res.json();
};

export const fetchFarmers = async () => {
  const res = await fetch(`${API_BASE_URL}/farmers`);
  if (!res.ok) throw new Error('Failed to fetch farmers');
  return res.json();
};

export const createFarmer = async (farmerData) => {
  const res = await fetch(`${API_BASE_URL}/farmers`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(farmerData)
  });
  if (!res.ok) throw new Error('Failed to create farmer');
  return res.json();
};

export const updateFarmer = async (id, farmerData) => {
  const res = await fetch(`${API_BASE_URL}/farmers/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(farmerData)
  });
  if (!res.ok) throw new Error('Failed to update farmer');
  return res.json();
};

export const deleteFarmer = async (id) => {
  const res = await fetch(`${API_BASE_URL}/farmers/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to delete farmer');
  return res.json();
};

export const fetchCrops = async () => {
  const res = await fetch(`${API_BASE_URL}/crops`);
  if (!res.ok) throw new Error('Failed to fetch crops');
  return res.json();
};

export const createCrop = async (cropData) => {
  const res = await fetch(`${API_BASE_URL}/crops`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(cropData)
  });
  if (!res.ok) throw new Error('Failed to create crop');
  return res.json();
};

export const updateCrop = async (id, cropData) => {
  const res = await fetch(`${API_BASE_URL}/crops/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(cropData)
  });
  if (!res.ok) throw new Error('Failed to update crop');
  return res.json();
};

export const deleteCrop = async (id) => {
  const res = await fetch(`${API_BASE_URL}/crops/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to delete crop');
  return res.json();
};

export const predictCropPlan = async (data) => {
  const res = await fetch(`${API_BASE_URL}/ai/crop-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.details || errorData.error || 'Failed to get crop plan prediction');
  }
  return res.json();
};

export const predictDisease = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_BASE_URL}/ai/disease`, {
    method: 'POST',
    body: formData // DO NOT set Content-Type to application/json for FormData
  });
  if (!res.ok) throw new Error('Failed to predict disease');
  return res.json();
};

export const fetchTrendingCrops = async () => {
  const res = await fetch(`${API_BASE_URL}/trends`);
  if (!res.ok) throw new Error('Failed to fetch trending crops');
  return res.json();
};

export const fetchUsers = async (token) => {
  const res = await fetch(`${API_BASE_URL}/users`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
};

export const updateUserRole = async (userId, role, token) => {
  const res = await fetch(`${API_BASE_URL}/users/${userId}/role`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ role })
  });
  if (!res.ok) throw new Error('Failed to update user role');
  return res.json();
};
