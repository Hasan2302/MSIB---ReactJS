import api from "../_api";

export const getAuthors = async () => {
    const { data } = await api.get("/authors");
    return data;
};

export const createAuthor = async (data) => {
    try {
        const response = await api.post("/authors", data);
        return response.data;
    } catch (error) {
        console.log("Error creating author:", error);
        throw error;
    }
};

export const updateAuthor = async (id, data) => {
    try {
        const response = await api.put(`/authors/${id}`, data);
        return response.data;
    } catch (error) {
        console.log("Error updating author:", error);
        throw error;
    }
};

export const deleteAuthor = async (id) => {
    try {
        await api.delete(`/authors/${id}`);
    } catch (error) {
        console.log("Error deleting author:", error);
        throw error;
    }
};