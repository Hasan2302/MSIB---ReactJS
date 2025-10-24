import { useEffect, useState } from "react";
import { getBooks, createBook } from "../_services/books";
import { getGenres } from "../_services/genres";
import api from "../_api";

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Books, Genres, dan Authors
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [booksData, genresData, authorsData] = await Promise.all([
          getBooks(),
          getGenres(),
          api.get("/authors").then(res => res.data),
        ]);
        setBooks(booksData);
        setFilteredBooks(booksData);
        setGenres(genresData);
        setAuthors(authorsData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Search Filter
  useEffect(() => {
    setFilteredBooks(
      books.filter(
        (book) =>
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, books]);

  // Handle Add Book
  const handleAddBook = async (formData, resetForm, closeModal) => {
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        genre_id: parseInt(formData.genre_id),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        author_id: parseInt(formData.author_id),
      };
      const newBook = await createBook(payload);
      setBooks([...books, newBook]);
      setFilteredBooks([...books, newBook]);
      resetForm();
      closeModal();
    } catch (error) {
      console.error("Error adding book:", error);
      if (error.response) {
        console.log("Server response:", error.response.data);
        setError(`Failed to add book: ${error.response.data.message || error.message}`);
      } else {
        setError("Failed to add book: Network error");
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
      console.error("Error deleting book:", error);
      setError("Failed to delete book");
    }
  };

  return {
    books,
    filteredBooks,
    genres,
    authors,
    search,
    setSearch,
    loading,
    error,
    handleAddBook,
    handleDelete,
  };
};