import { useEffect, useState } from "react";
import { getGenres, createGenre, deleteGenre } from "../_services/genres";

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
                console.error("Error fetching genres:", error);
                setError("Failed to load genres");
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
            console.error("Error adding genre:", error);
            if (error.response) {
                console.log("Server response:", error.response.data);
                setError(`Failed to add genre: ${error.response.data.message || error.message}`);
            } else {
                setError("Failed to add genre: Network error");
            }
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
            console.error("Error deleting genre:", error);
            setError("Failed to delete genre");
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
        handleDelete,
    };
};