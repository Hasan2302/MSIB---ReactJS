import { useState } from "react";
import { useGenres } from "../../../hooks/usegenres";
import SearchBar from "../../../components/searchbar";
import GenreTable from "../../../components/genretable";
import AddGenreModal from "../../../components/addgenremodal";

export default function AdminGenres() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { filteredGenres, search, setSearch, loading, error, handleAddGenre, handleDelete } = useGenres();

  if (loading) return <div className="text-center p-5">Loading...</div>;
  if (error) return (
      <div className="text-center p-5 text-red-500">
          {error}
          <button
              onClick={() => window.location.reload()}
              className="ml-4 text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg px-4 py-2"
          >
              Retry
          </button>
      </div>
  );

  return (
      <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
          <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
              <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">
                  <SearchBar search={search} setSearch={setSearch} />
                  <div className="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0">
                      <button
                          type="button"
                          onClick={() => setShowAddModal(true)}
                          className="flex items-center justify-center text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-indigo-600 dark:hover:bg-indigo-700 focus:outline-none dark:focus:ring-indigo-800"
                      >
                          <svg
                              className="h-3.5 w-3.5 mr-2"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                          >
                              <path
                                  clipRule="evenodd"
                                  fillRule="evenodd"
                                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                              />
                          </svg>
                          Add genre
                      </button>
                  </div>
              </div>
              <GenreTable filteredGenres={filteredGenres} handleDelete={handleDelete} />
              <nav
                  className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0 p-4"
                  aria-label="Table navigation"
              >
                  <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                      Showing
                      <span className="font-semibold text-gray-900 dark:text-white">{filteredGenres.length}</span>
                      of
                      <span className="font-semibold text-gray-900 dark:text-white">{filteredGenres.length}</span>
                  </span>
                  <ul className="inline-flex items-stretch -space-x-px">
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center h-full py-1.5 px-3 ml-0 text-gray-500 bg-white rounded-l-lg border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              <span className="sr-only">Previous</span>
                              <svg
                                  className="w-5 h-5"
                                  aria-hidden="true"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                  xmlns="http://www.w3.org/2000/svg"
                              >
                                  <path
                                      fillRule="evenodd"
                                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                  />
                              </svg>
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center text-sm py-2 px-3 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              1
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center text-sm py-2 px-3 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              2
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              aria-current="page"
                              className="flex items-center justify-center text-sm z-10 py-2 px-3 leading-tight text-indigo-600 bg-indigo-50 border border-indigo-300 hover:bg-indigo-100 hover:text-indigo-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
                          >
                              3
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center text-sm py-2 px-3 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              ...
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center text-sm py-2 px-3 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              100
                          </a>
                      </li>
                      <li>
                          <a
                              href="#"
                              className="flex items-center justify-center h-full py-1.5 px-3 leading-tight text-gray-500 bg-white rounded-r-lg border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                          >
                              <span className="sr-only">Next</span>
                              <svg
                                  className="w-5 h-5"
                                  aria-hidden="true"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                  xmlns="http://www.w3.org/2000/svg"
                              >
                                  <path
                                      fillRule="evenodd"
                                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                      clipRule="evenodd"
                                  />
                              </svg>
                          </a>
                      </li>
                  </ul>
              </nav>
          </div>
          <AddGenreModal
              show={showAddModal}
              onClose={() => setShowAddModal(false)}
              onSubmit={(formData, resetForm) => handleAddGenre(formData, resetForm, () => setShowAddModal(false))}
          />
      </section>
  );
}