import api from "../_api";

export const getBooks = async () => {
  const { data } = await api.get("/books");
  return data;
};

export const createBook = async (data) => {
  try {
    const response = await api.post("/books", data);
    return response.data;
  } catch (error) {
    console.log("Error creating book:", error);
    throw error;
  }
};

export const getBookById = async (id) => {
  const { data } = await api.get(`/books/${id}`);
  return data;
};