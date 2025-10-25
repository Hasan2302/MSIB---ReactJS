import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthors, createAuthor, updateAuthor, deleteAuthor } from "../_services/authors";

export const useAuthors = () => {
    const [authors, setAuthors] = useState([]);
    const [filteredAuthors, setFilteredAuthors] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch Authors
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const authorsData = await getAuthors();
                setAuthors(authorsData);
                setFilteredAuthors(authorsData);
            } catch (error) {
                console.error("Error fetching authors:", {
                    message: error.message,
                    status: error.response?.status,
                    data: error.response?.data,
                });
                if (error.response?.status === 401 || error.response?.status === 403) {
                    localStorage.removeItem("auth_token");
                    localStorage.removeItem("user_role");
                    navigate("/login");
                } else {
                    setError(`Failed to load authors: ${error.response?.data?.message || error.message}`);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate]);

    // Search Filter
    useEffect(() => {
        setFilteredAuthors(
            authors.filter((author) =>
                author.name.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, authors]);

    // Handle Add Author
    const handleAddAuthor = async (formData, resetForm, closeModal) => {
        try {
            const payload = { name: formData.name };
            const newAuthor = await createAuthor(payload);
            setAuthors([...authors, newAuthor]);
            setFilteredAuthors([...authors, newAuthor]);
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error adding author:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to add author: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    // Handle Update Author
    const handleUpdateAuthor = async (id, formData, resetForm, closeModal) => {
        try {
            const payload = { name: formData.name };
            const updatedAuthor = await updateAuthor(id, payload);
            setAuthors(authors.map((author) => (author.id === id ? updatedAuthor : author)));
            setFilteredAuthors(filteredAuthors.map((author) => (author.id === id ? updatedAuthor : author)));
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error updating author:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to update author: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    // Handle Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this author?")) return;
        try {
            await deleteAuthor(id);
            setAuthors(authors.filter((author) => author.id !== id));
            setFilteredAuthors(filteredAuthors.filter((author) => author.id !== id));
        } catch (error) {
            console.error("Error deleting author:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("user_role");
                navigate("/login");
            } else {
                setError(`Failed to delete author: ${error.response?.data?.message || error.message}`);
            }
        }
    };

    return {
        authors,
        filteredAuthors,
        search,
        setSearch,
        loading,
        error,
        handleAddAuthor,
        handleUpdateAuthor,
        handleDelete,
    };
};