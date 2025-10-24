import api from "../_api";

export const getGenres = async () => {
  const { data } = await api.get("/genres");
  return data;
};

export const createGenre = async (data) => {
  try {
    const response = await api.post("/genres", data);
    return response.data;
  } catch (error) {
    console.log("Error creating genre:", error);
    throw error;
  }
};

export const deleteGenre = async (id) => {
  try {
    await api.delete(`/genres/${id}`);
  } catch (error) {
    console.log("Error deleting genre:", error);
    throw error;
  }
};