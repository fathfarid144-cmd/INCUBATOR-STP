// ── API Service Layer ──────────────────────────────────────────────────────
// Centralized API helpers for communicating with the backend.
// Uses Vite's proxy (/api → localhost:3000) so no need for absolute URLs.

const API_BASE = "/api";

// ── Auth Helpers ───────────────────────────────────────────────────────────

export function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ token: string; user: { id: number; nama: string; email: string; role: string } }> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  return data;
}

export async function registerUser(
  nama: string,
  email: string,
  password: string
): Promise<{ message: string; user: { id: number; nama: string; email: string; role: string } }> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nama, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || data.errors?.[0]?.msg || "Registration failed");
  return data;
}

export async function getMe(): Promise<{
  id: number;
  nama: string;
  email: string;
  role: string;
  createdAt: string;
}> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch user");
  return data;
}

export async function updatePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE}/auth/password`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update password");
  return data;
}

// ── Generic CRUD Helpers ───────────────────────────────────────────────────

export async function createResource(
  endpoint: string,
  formData: FormData
): Promise<any> {
  const res = await fetch(`${API_BASE}/${endpoint}`, {
    method: "POST",
    headers: { ...getAuthHeaders() },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create resource");
  return data;
}

export async function updateResource(
  endpoint: string,
  id: number | string,
  formData: FormData
): Promise<any> {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}`, {
    method: "PUT",
    headers: { ...getAuthHeaders() },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update resource");
  return data;
}

export async function deleteResource(
  endpoint: string,
  id: number | string
): Promise<any> {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete resource");
  return data;
}

// ── Fetch Helpers (Public Data) ────────────────────────────────────────────

async function fetchList<T>(endpoint: string): Promise<{ data: T[]; total: number }> {
  const res = await fetch(`${API_BASE}/${endpoint}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || `Failed to fetch ${endpoint}`);
  return json;
}

export const fetchArticles = () => fetchList<any>("articles");
export const fetchEvents = () => fetchList<any>("events");
export const fetchMentors = () => fetchList<any>("mentors");
export const fetchTeams = () => fetchList<any>("teams");
export const fetchPartners = () => fetchList<any>("partners");
export const fetchTenants = () => fetchList<any>("tenants");
export const fetchProducts = () => fetchList<any>("products");
export const fetchCommunity = () => fetchList<any>("community");
export const fetchProductCategories = () => fetchList<any>("product-categories");
export const fetchTenantCategories = () => fetchList<any>("tenant-categories");
export const fetchPrograms = () => fetchList<any>("programs");

// ── Admin Helpers ──────────────────────────────────────────────────────────

export async function fetchUsers(params?: {
  search?: string;
  type?: string;
  page?: number;
  limit?: number;
}): Promise<{ data: any[]; total: number; page: number; limit: number }> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set("search", params.search);
  if (params?.type && params.type !== "Semua") qs.set("type", params.type);
  if (params?.page) qs.set("page", String(params.page));
  if (params?.limit) qs.set("limit", String(params.limit));

  const res = await fetch(`${API_BASE}/users?${qs.toString()}`, {
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch users");
  return data;
}

export async function deleteUser(id: number | string): Promise<any> {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete user");
  return data;
}

export async function fetchStats(): Promise<any> {
  const res = await fetch(`${API_BASE}/stats`, {
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch stats");
  return data;
}

export async function fetchResource(endpoint: string): Promise<{ data: any[]; total: number }> {
  const res = await fetch(`${API_BASE}/${endpoint}`, {
    headers: { ...getAuthHeaders() },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Failed to fetch ${endpoint}`);
  return data;
}

