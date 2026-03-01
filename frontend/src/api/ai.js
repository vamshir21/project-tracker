import client from "./client";

export const fetchAISuggestions = async (projectId) => {
    const response = await client.post(
        `/projects/${projectId}/ai-suggest-tasks`
    );
    return response.data;
};