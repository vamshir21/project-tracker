import client from "./client";

export const fetchTasks = async (projectId) => {
    const response = await client.get(`/projects/${projectId}/tasks`);
    return response.data;
};

export const createTask = async (projectId, data) => {
    const response = await client.post(
        `/projects/${projectId}/tasks`,
        data
    );
    return response.data;
};

export const updateTaskStatus = async (taskId, status) => {
    const response = await client.patch(
        `/tasks/${taskId}/status`,
        { status }
    );
    return response.data;
};

export const deleteTask = async (taskId) => {
    const response = await client.delete(`/tasks/${taskId}`);
    return response.data;
};