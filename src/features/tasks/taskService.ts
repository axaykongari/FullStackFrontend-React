import api from '../../utils/api';

export interface TaskDto { title: string; description?: string; dueDate?: string; }

const getTasks = async (params?: any) => (await api.get('/tasks', { params })).data;
const createTask = async (formData: FormData) => (await api.post('/tasks', formData)).data;
const updateTask = async (id: string, data: any) => (await api.patch(`/tasks/${id}`, data)).data;
const deleteTask = async (id: string) => (await api.delete(`/tasks/${id}`)).data;
const exportCSV = () => api.get('/tasks/export', { responseType: 'blob' });

export default { getTasks, createTask, updateTask, deleteTask, exportCSV };
