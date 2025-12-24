import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Welcome to <span className="text-primary-600">Bookstore</span>
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          A complete MERN stack application for managing your book collection.
          Create, read, update, and delete books with a beautiful interface.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/books"
            className="btn btn-primary px-8 py-3 text-lg"
          >
            Browse Books
          </Link>
          <Link
            to="/books/add"
            className="btn btn-secondary px-8 py-3 text-lg"
          >
            Add New Book
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;