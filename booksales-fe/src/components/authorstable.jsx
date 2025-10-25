import PropTypes from "prop-types";

const AuthorTable = ({ filteredAuthors, handleDelete, handleEdit }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" className="px-4 py-3">Author name</th>
                        <th scope="col" className="px-4 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAuthors.map((author) => (
                        <tr key={author.id} className="border-b dark:border-gray-700">
                            <th scope="row" className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {author.name}
                            </th>
                            <td className="px-4 py-3 flex items-center justify-end space-x-2">
                                <button
                                    onClick={() => handleEdit(author)}
                                    className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-600"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(author.id)}
                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-600"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

AuthorTable.propTypes = {
    filteredAuthors: PropTypes.array.isRequired,
    handleDelete: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
};

export default AuthorTable;