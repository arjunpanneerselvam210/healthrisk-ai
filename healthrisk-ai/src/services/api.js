import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const USER_KEY = 'healthrisk-user';

export const isAuthenticated = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return Boolean(user && JSON.parse(user)?.id);
  } catch (error) {
    return false;
  }
};

const notifyAuthChange = () => {
  window.dispatchEvent(new Event('healthrisk-auth-change'));
};

const handleAuthFailure = (error) => {
  const status = error?.response?.status;
  if (status === 401 || status === 404) {
    logoutUser();
  }
};

const getStoredUser = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
};

const setStoredUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChange();
};

export const logoutUser = () => {
  localStorage.removeItem(USER_KEY);
  notifyAuthChange();
};

const normalizeUser = (user) => ({
  id: user?.id ?? null,
  name: user?.name ?? '',
  email: user?.email ?? '',
});

const normalizeAssessment = (item) => ({
  id: item?.id ?? null,
  userId: item?.userId ?? getStoredUser()?.id ?? null,
  age: item?.age ?? null,
  gender: item?.gender ?? 'Unknown',
  height: item?.height ?? null,
  weight: item?.weight ?? null,
  bmi: item?.bmi ?? null,
  systolic: item?.systolicBP ?? item?.systolic ?? null,
  diastolic: item?.diastolicBP ?? item?.diastolic ?? null,
  glucose: item?.glucose ?? null,
  cholesterol: item?.cholesterol ?? null,
  heartRate: item?.heartRate ?? null,
  risk: (item?.riskLevel ?? item?.risk ?? 'LOW').toString().toUpperCase(),
  flags: item?.contributingFactors ?? item?.flags ?? [],
  message: item?.message ?? '',
  date: item?.createdAt ? new Date(item.createdAt).toISOString().slice(0, 10) : null,
});

// ---------------- AUTH ----------------

export const registerUser = async (formData) => {
  const payload = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
  };

  const response = await apiClient.post('/users/register', payload);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await apiClient.post('/users/login', credentials);
  const user = normalizeUser(response.data);
  setStoredUser(user);

  return {
    success: true,
    token: 'backend-session',
    user,
  };
};

// ---------------- PROFILE ----------------

export const getProfile = async () => {
  const user = getStoredUser();
  if (!user?.id) {
    return null;
  }

  try {
    const response = await apiClient.get(`/users/${user.id}`);
    const profile = normalizeUser(response.data);
    const history = await getHistory();

    return {
      ...profile,
      assessmentsCount: Array.isArray(history) ? history.length : 0,
    };
  } catch (error) {
    handleAuthFailure(error);
    return null;
  }
};

// ---------------- HEALTH ASSESSMENT ----------------

export const submitAssessment = async (formValues) => {
  const user = getStoredUser();
  if (!user?.id) {
    throw new Error('User not logged in.');
  }

  try {
    const payload = {
      userId: user.id,
      age: Number(formValues.age),
      gender: formValues.gender,
      height: Number(formValues.height),
      weight: Number(formValues.weight),
      systolicBP: Number(formValues.systolic),
      diastolicBP: Number(formValues.diastolic),
      glucose: Number(formValues.glucose),
      cholesterol: Number(formValues.cholesterol),
      heartRate: Number(formValues.heartRate),
    };

    const response = await apiClient.post('/assessments', payload);
    return normalizeAssessment(response.data);
  } catch (error) {
    handleAuthFailure(error);
    throw error;
  }
};

// ---------------- HISTORY / DASHBOARD ----------------

export const getHistory = async () => {
  const user = getStoredUser();
  if (!user?.id) {
    return [];
  }

  try {
    const response = await apiClient.get(`/assessments/user/${user.id}`);
    return Array.isArray(response.data) ? response.data.map(normalizeAssessment) : [];
  } catch (error) {
    handleAuthFailure(error);
    return [];
  }
};

export const getLatestAssessment = async () => {
  try {
    const history = await getHistory();
    return history.length > 0 ? history[0] : null;
  } catch (error) {
    handleAuthFailure(error);
    return null;
  }
};
