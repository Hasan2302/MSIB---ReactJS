import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBookById } from "../../../_services/books";

export default function ShowBook() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setError("ID buku tidak valid.");
      setLoading(false);
      return;
    }

    const fetchBook = async () => {
      try {
        console.log("Fetching book ID:", id);
        const data = await getBookById(id);
        console.log("Book data:", data);
        setBook(data);
      } catch (err) {
        console.error("Error fetching book:", err);
        setError("Buku tidak ditemukan atau gagal dimuat.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl animate-pulse">Memuat detail buku...</div>
      </div>
    );
  }

  // ERROR
  if (error || !book) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error || "Buku tidak ditemukan"}</p>
        <Link to="/books" className="text-indigo-600 hover:underline">
          Kembali ke daftar buku
        </Link>
      </div>
    );
  }

  // SUKSES
  return (
    <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
          {/* Gambar */}
          <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-96 h-96 flex items-center justify-center text-gray-500">
              No Image
            </div>
          </div>

          {/* Detail */}
          <div className="mt-6 sm:mt-8 lg:mt-0">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {book.title}
            </h1>

            <div className="mt-3 space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <p><strong>Penulis:</strong> {book.author?.name || "Tidak diketahui"}</p>
              <p><strong>Genre:</strong> {book.genre?.name || "Tidak diketahui"}</p>
              <p><strong>Stok:</strong> {book.stock} buah</p>
              <p><strong>ISBN:</strong> {book.isbn || "-"}</p>
            </div>

            <div className="mt-6">
              <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
                Rp {book.price?.toLocaleString("id-ID") || "0"}
              </p>
            </div>

            <div className="mt-6">
              <button className="w-full sm:w-auto inline-flex justify-center items-center rounded-lg bg-indigo-700 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-800">
                Tambah ke Keranjang
              </button>
            </div>

            <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />

            <div className="prose prose-sm dark:prose-invert">
              <h3 className="text-lg font-semibold mb-2">Deskripsi</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {book.description || "Tidak ada deskripsi."}
              </p>
            </div>

            <div className="mt-8">
              <Link to="/books" className="text-indigo-600 hover:underline text-sm">
                Kembali ke daftar buku
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}