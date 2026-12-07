export type Session = { accessToken: string; tokenType: string; expiresAt: string; userId: string; email: string; role: string }
export type Appointment = {
  id: string; patientId: string; doctorId: string; branchId: string; officeId: string;
  serviceId: string | null; startsAt: string; endsAt: string; status: string; cancellationReason: string | null
}
export type Patient = {
  id: string; documentType: string; documentNumber: string; firstName: string; lastName: string;
  birthDate: string | null; email: string; phone: string; address: string; affiliationType: string
}
export type Specialty = { id: string; name: string; description: string; active: boolean }
export type Service = { id: string; specialtyId: string; name: string; description: string; priceMinorUnits: number; currency: string; active: boolean }
export type Clinic = { id: string; name: string; taxId: string; email: string; phone: string; active: boolean }
export type Branch = { id: string; clinicId: string; name: string; address: string; phone: string; timeZone: string; active: boolean }
export type Office = { id: string; branchId: string; name: string; type: string; capacity: number; active: boolean }
export type Doctor = { id: string; userId: string; licenseNumber: string; firstName: string; lastName: string; specialtyId: string; status: string }
export type Medicine = { id: string; name: string; presentation: string; dosageForm: string; unit: string; active: boolean }
export type RolePermission = { role: string; permissionKey: string; description: string; allowed: boolean }
export type JsonRecord = Record<string, unknown>

const API = import.meta.env.VITE_API_URL ?? ''
export async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const response = await fetch(`${API}${path}`, { ...init, headers })
  if (!response.ok) {
    let message = `No se pudo completar la solicitud (${response.status})`
    try {
      const body = await response.json() as { message?: string; error?: string }
      message = body.message ?? body.error ?? message
    } catch { /* respuesta sin JSON */ }
    throw new Error(message)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const authApi = {
  login: (email: string, password: string) => request<Session>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email: string, password: string, documentType: string, documentNumber: string) => request<{ userId: string }>('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password, documentType, documentNumber }) }),
  logout: (token: string) => request<void>('/api/auth/logout', { method: 'POST' }, token),
  requestReset: (email: string) => request<{ message: string }>('/api/auth/password-reset/request', { method: 'POST', body: JSON.stringify({ email }) }),
  confirmReset: (token: string, newPassword: string) => request<void>('/api/auth/password-reset/confirm', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),
}
export const patientApi = {
  me: (token: string) => request<Patient>('/api/patients/me', {}, token),
  update: (token: string, body: Partial<Patient>) => request<Patient>('/api/patients/me', { method: 'PUT', body: JSON.stringify(body) }, token),
}
export const appointmentApi = {
  mine: (token: string) => {
    const range = new URLSearchParams({ from: '1900-01-01T00:00:00Z', until: '2100-01-01T00:00:00Z' })
    return request<Appointment[]>(`/api/appointments/mine?${range}`, {}, token)
  },
  cancel: (token: string, id: string) => request<Appointment>(`/api/appointments/${id}/cancel`, { method: 'PUT' }, token),
}
export const recordApi = {
  encounters: (token: string) => request<unknown[]>('/api/clinical-records/mine/encounters', {}, token),
  allergies: (token: string) => request<unknown[]>('/api/clinical-records/mine/allergies', {}, token),
  history: (token: string) => request<unknown[]>('/api/clinical-records/mine/medical-history', {}, token),
}

const json = (method: string, body: unknown): RequestInit => ({ method, body: JSON.stringify(body) })
const query = (values: Record<string, string | undefined>) => {
  const params = new URLSearchParams()
  Object.entries(values).forEach(([key, value]) => { if (value) params.set(key, value) })
  const value = params.toString()
  return value ? `?${value}` : ''
}
export const adminApi = {
  dashboard: (token: string, from: string, until: string) => request<JsonRecord>(`/api/reports/dashboard${query({ from, until })}`, {}, token),
  patients: (token: string, q = '') => request<Patient[]>(`/api/patients${query({ q })}`, {}, token),
  createPatient: (token: string, body: Omit<Patient, 'id'>) => request<Patient>('/api/patients', json('POST', body), token),
  updatePatient: (token: string, id: string, body: Omit<Patient, 'id'>) => request<Patient>(`/api/patients/${id}`, json('PUT', body), token),
  staff: (token: string, email: string, password: string, role: string) => request<{ userId: string }>('/api/auth/staff', json('POST', { email, password, role }), token),
  staffStatus: (token: string, id: string, active: boolean) => request<JsonRecord>(`/api/auth/staff/${id}/status?active=${active}`, { method: 'PUT' }, token),
  staffRole: (token: string, id: string, role: string) => request<JsonRecord>(`/api/auth/staff/${id}/role`, json('PUT', { role }), token),
  doctors: (token: string) => request<Doctor[]>('/api/doctors/active', {}, token),
  createDoctor: (token: string, body: JsonRecord) => request<Doctor>('/api/doctors/register', json('POST', body), token),
  requestStatus: (token: string, id: string, active: boolean) => request<Doctor>(`/api/doctors/${id}/status${query({ status: active ? 'ACTIVE' : 'INACTIVE' })}`, { method: 'PUT' }, token),
  doctorAvailability: (token: string, id: string) => request<JsonRecord[]>(`/api/doctors/${id}/availability`, {}, token),
  addAvailability: (token: string, body: JsonRecord) => request<JsonRecord>('/api/doctors/availability', json('POST', body), token),
  specialties: () => request<Specialty[]>('/api/catalog/specialties'),
  createSpecialty: (token: string, body: JsonRecord) => request<Specialty>('/api/catalog/specialties', json('POST', body), token),
  services: () => request<Service[]>('/api/catalog/services'),
  createService: (token: string, body: JsonRecord) => request<Service>('/api/catalog/services', json('POST', body), token),
  clinics: (token: string) => request<Clinic[]>('/api/clinics/active', {}, token),
  createClinic: (token: string, body: JsonRecord) => request<Clinic>('/api/clinics/register', json('POST', body), token),
  branches: (token: string, clinicId: string) => request<Branch[]>(`/api/clinics/branches/clinic/${clinicId}`, {}, token),
  createBranch: (token: string, body: JsonRecord) => request<Branch>('/api/clinics/branches', json('POST', body), token),
  offices: (token: string, branchId: string) => request<Office[]>(`/api/clinics/offices/branch/${branchId}`, {}, token),
  createOffice: (token: string, body: JsonRecord) => request<Office>('/api/clinics/offices', json('POST', body), token),
  openingHours: (token: string, branchId: string) => request<JsonRecord[]>(`/api/clinics/opening-hours/branch/${branchId}`, {}, token),
  setOpeningHours: (token: string, body: JsonRecord) => request<JsonRecord>('/api/clinics/opening-hours', json('POST', body), token),
  holidays: (token: string, branchId: string) => request<JsonRecord[]>(`/api/clinics/holidays/branch/${branchId}`, {}, token),
  createHoliday: (token: string, body: JsonRecord) => request<JsonRecord>('/api/clinics/holidays', json('POST', body), token),
  doctorAgenda: (token: string, doctorId: string, from: string, until: string) => request<Appointment[]>(`/api/appointments/doctor/${doctorId}${query({ from, until })}`, {}, token),
  doctorMineAgenda: (token: string, from: string, until: string) => request<Appointment[]>(`/api/appointments/doctor/mine${query({ from, until })}`, {}, token),
  scheduleReception: (token: string, body: JsonRecord) => request<Appointment>('/api/appointments/reception', json('POST', body), token),
  changeAppointmentStatus: (token: string, id: string, status: string, reason?: string) => request<Appointment>(`/api/appointments/${id}/status${query({ status, reason })}`, { method: 'PUT' }, token),
  medicines: (token: string) => request<Medicine[]>('/api/inventory/medicines', {}, token),
  createMedicine: (token: string, body: JsonRecord) => request<Medicine>('/api/inventory/medicines', json('POST', body), token),
  createStockLot: (token: string, body: JsonRecord) => request<JsonRecord>('/api/inventory/stock-lots', json('POST', body), token),
  recordMovement: (token: string, body: JsonRecord) => request<JsonRecord>('/api/inventory/movements', json('POST', body), token),
  lowStock: (token: string, branchId?: string) => request<JsonRecord[]>(`/api/inventory/alerts/low-stock${query({ branchId })}`, {}, token),
  expiring: (token: string, before: string, branchId?: string) => request<JsonRecord[]>(`/api/inventory/alerts/expiring${query({ before, branchId })}`, {}, token),
  invoicesForPatient: (token: string, patientId: string) => request<JsonRecord[]>(`/api/invoices/patient/${patientId}`, {}, token),
  createInvoice: (token: string, body: JsonRecord) => request<JsonRecord>('/api/invoices', json('POST', body), token),
  changeInvoiceStatus: (token: string, id: string, status: string) => request<JsonRecord>(`/api/invoices/${id}/status${query({ status })}`, { method: 'PUT' }, token),
  permissions: (token: string) => request<RolePermission[]>('/api/auth/permissions', {}, token),
  setPermission: (token: string, role: string, key: string, allowed: boolean) => request<JsonRecord>(`/api/auth/roles/${encodeURIComponent(role)}/permissions/${encodeURIComponent(key)}?allowed=${allowed}`, { method: 'PUT' }, token),
  notices: (token: string, branchId: string) => request<JsonRecord[]>(`/api/communication/notices/branch/${branchId}`, {}, token),
  publishNotice: (token: string, body: JsonRecord) => request<JsonRecord>('/api/communication/notices', json('POST', body), token),
  messages: (token: string) => request<JsonRecord[]>('/api/communication/messages/mine', {}, token),
  createEncounter: (token: string, body: JsonRecord) => request<JsonRecord>('/api/clinical-records/encounters', json('POST', body), token),
  recordVitalSigns: (token: string, body: JsonRecord) => request<JsonRecord>('/api/clinical-records/vital-signs', json('POST', body), token),
}

export function explainError(error: unknown) {
  if (error instanceof TypeError) return 'No pudimos conectar con la clínica. Comprueba que el servicio esté disponible e inténtalo de nuevo.'
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.'
}
