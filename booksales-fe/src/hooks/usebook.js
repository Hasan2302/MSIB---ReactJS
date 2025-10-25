import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../_api";

export const useBooks = () => {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch Books
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const { data } = await api.get("/books");
                setBooks(data);
                setFilteredBooks(data);
            } catch (error) {
                console.error("Error fetching books:", {
                    message: error.message,
                    status: error.response?.status,
                    data: error.response?.data,
                });
                if (error.response?.status === 401 || error.response?.status === 403) {
                    localStorage.removeItem("auth_token");
                    localStorage.removeItem("user_role");
                    navigate("/login");
                } else {
                    setError(`Failed to load books: ${error.response?.data?.message || error.message}`);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate]);

    // Search Filter
    useEffect(() => {
        setFilteredBooks(
            books.filter((book) =>
                book.title.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, books]);

    // Handle Add Book
    const handleAddBook = async (formData, resetForm, closeModal) => {
        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                author_id: formData.author_id,
                genre_id: formData.genre_id,
                price: parseFloat(formData.price) || null,
                stock: parseInt(formData.stock) || null,
            };
            const { data } = await api.post("/books", payload);
            setBooks([...books, data]);
            setFilteredBooks([...books, data]);
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error adding book:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to add book: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    // Handle Update Book
    const handleUpdateBook = async (id, formData, resetForm, closeModal) => {
        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                author_id: formData.author_id,
                genre_id: formData.genre_id,
                price: parseFloat(formData.price) || null,
                stock: parseInt(formData.stock) || null,
            };
            const { data } = await api.put(`/books/${id}`, payload);
            setBooks(books.map((book) => (book.id === id ? data : book)));
            setFilteredBooks(filteredBooks.map((book) => (book.id === id ? data : book)));
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error updating book:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to update book: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    // Handle Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this book?")) return;
        try {
            await api.delete(`/books/${id}`);
            setBooks(books.filter((book) => book.id !== id));
            setFilteredBooks(filteredBooks.filter((book) => book.id !== id));
        } catch (error) {
            console.error("Error deleting book:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to delete book: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    return {
        books,
        filteredBooks,
        search,
        setSearch,
        loading,
        error,
        handleAddBook,
        handleUpdateBook,
        handleDelete,
    };
};