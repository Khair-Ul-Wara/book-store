import { Link } from 'react-router-dom';

const BookCard = ({ book, onDelete }) => {
  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{book.title}</h3>
          <p className="text-gray-600 mb-2">By {book.author}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>📅 {book.publishYear}</span>
            <span>💲 ${book.price}</span>
          </div>
        </div>
      </div>
      
      {book.description && (
        <p className="text-gray-700 mb-4 line-clamp-2">
          {book.description}
        </p>
      )}
      
      <div className="flex space-x-2">
        <Link
          to={`/books/${book._id}`}
          className="btn btn-primary flex-1 text-center"
        >
          View
        </Link>
        <Link
          to={`/books/edit/${book._id}`}
          className="btn btn-secondary flex-1 text-center"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(book._id)}
          className="btn btn-danger flex-1"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;