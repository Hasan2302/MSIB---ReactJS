import { useEffect, useState } from "react";
import { getGenres, createGenre, deleteGenre } from "../_services/genres";
import api from "../_api";

export const useGenres = () => {
    const [genres, setGenres] = useState([]);
    const [filteredGenres, setFilteredGenres] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch Genres
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const genresData = await getGenres();
                setGenres(genresData);
                setFilteredGenres(genresData);
            } catch (error) {
                console.error("Error fetching genres:", {
                    message: error.message,
                    status: error.response?.status,
                    data: error.response?.data,
                });
                setError(`Failed to load genres: ${error.response?.data?.message || error.message}`);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Search Filter
    useEffect(() => {
        setFilteredGenres(
            genres.filter((genre) =>
                genre.name.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, genres]);

    // Handle Add Genre
    const handleAddGenre = async (formData, resetForm, closeModal) => {
        try {
            const payload = { name: formData.name };
            const newGenre = await createGenre(payload);
            setGenres([...genres, newGenre]);
            setFilteredGenres([...genres, newGenre]);
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error adding genre:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            setError(`Failed to add genre: ${error.response?.data?.message || error.message}`);
        }
    };

    // Handle Update Genre
    const handleUpdateGenre = async (id, formData, resetForm, closeModal) => {
        try {
            const payload = { name: formData.name };
            const updatedGenre = await api.put(`/genres/${id}`, payload);
            setGenres(genres.map((genre) => (genre.id === id ? updatedGenre.data : genre)));
            setFilteredGenres(filteredGenres.map((genre) => (genre.id === id ? updatedGenre.data : genre)));
            resetForm();
            closeModal();
        } catch (error) {
            console.error("Error updating genre:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            setError(`Failed to update genre: ${error.response?.data?.message || error.message}`);
        }
    };

    // Handle Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this genre?")) return;
        try {
            await deleteGenre(id);
            setGenres(genres.filter((genre) => genre.id !== id));
            setFilteredGenres(filteredGenres.filter((genre) => genre.id !== id));
        } catch (error) {
            console.error("Error deleting genre:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data,
            });
            setError(`Failed to delete genre: ${error.response?.data?.message || error.message}`);
        }
    };

    return {
        genres,
        filteredGenres,
        search,
        setSearch,
        loading,
        error,
        handleAddGenre,
        handleUpdateGenre,
        handleDelete,
    };
};