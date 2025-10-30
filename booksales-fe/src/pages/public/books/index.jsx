import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getBooks } from "../../../_services/books";
import BookSearch from "../../../components/booksearch";
import Pagination from "../../../components/pagination";

const ITEMS_PER_PAGE = 8;

export default function Books() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Ambil data dari API
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getBooks();
        setBooks(data);
        setFilteredBooks(data);
      } catch (err) {
        setError("Gagal memuat buku.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  // Filter berdasarkan pencarian
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredBooks(books);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      const filtered = books.filter((book) =>
        book.title.toLowerCase().includes(lowerQuery)
      );
      setFilteredBooks(filtered);
    }
    setCurrentPage(1); // Reset ke halaman 1 saat cari
  }, [searchQuery, books]);

  // Pagination logic
  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE);
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Memuat buku...</div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 p-8">{error}</div>;
  }

  return (
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        {/* Header + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Daftar Buku
          </h2>
        </div>
        
        <BookSearch onSearch={handleSearch} />

        {/* Hasil Pencarian */}
        {searchQuery && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Menampilkan hasil untuk: <strong>"{searchQuery}"</strong>
          </p>
        )}

        {/* Grid Buku */}
        <div className="grid gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {paginatedBooks.length > 0 ? (
            paginatedBooks.map((book) => (
              <div
                key={book.id}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="h-56 w-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center mb-4">
                  <span className="text-gray-500 text-sm">No Image</span>
                </div>

                <div className="pt-2">
                  <Link
                    to={`/books/${book.id}`}
                    className="text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-white line-clamp-2"
                  >
                    {book.title}
                  </Link>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    by {book.author?.name || "Unknown"}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
                      Rp {book.price?.toLocaleString("id-ID") || "0"}
                    </p>

                    <Link
                      to={`/books/${book.id}`}
                      className="inline-flex items-center rounded-lg bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800"
                    >
                      Lihat
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                Tidak ada buku ditemukan untuk "<strong>{searchQuery}</strong>"
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mt-2 text-indigo-600 hover:underline text-sm"
              >
                Reset pencarian
              </button>
            </div>
          )}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
}