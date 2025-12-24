import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import AddEditBook from './pages/AddEditBook';
import Alert from './components/Alert';

// ...existing code...

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="text-2xl font-bold text-primary-600 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Bookstore
              </Link>
              
              <div className="flex space-x-4">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-primary-600 font-medium px-3 py-2 rounded-md transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/books"
                  className="text-gray-700 hover:text-primary-600 font-medium px-3 py-2 rounded-md transition-colors"
                >
                  Books
                </Link>
                <Link
                  to="/books/add"
                  className="bg-primary-600 text-white hover:bg-primary-700 font-medium px-4 py-2 rounded-md transition-colors"
                >
                  + Add Book
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<BookList />} />
            <Route path="/books/add" element={<AddEditBook />} />
            <Route path="/books/edit/:id" element={<AddEditBook />} />
            <Route path="/books/:id" element={<BookDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-12">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-primary-600 mb-2">Bookstore</h3>
                <p className="text-gray-600">A complete MERN stack application</p>
              </div>
              <div className="text-gray-600">
                <p>© {new Date().getFullYear()} Bookstore. All rights reserved.</p>
                <p className="text-sm mt-1">Built with MongoDB, Express, React & Node.js</p>
              </div>
            </div>
          </div>
        </footer>

        {/* Toast Alerts */}
        <Alert />
      </div>
    </Router>
  );
}

export default App;