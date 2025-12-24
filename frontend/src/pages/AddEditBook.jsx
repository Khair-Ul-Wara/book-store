import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm';
import { bookAPI } from '../services/api';
import { showSuccess, showError, showLoading, dismissToast } from '../components/Alert';

const AddEditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [bookData, setBookData] = useState({});

  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      fetchBook();
    }
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await bookAPI.getById(id);
      setBookData(response.data.data);
    } catch (error) {
      showError('Failed to fetch book data');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    const toastId = showLoading(
      isEditing ? 'Updating book...' : 'Creating book...'
    );

    try {
      if (isEditing) {
        await bookAPI.update(id, formData);
        dismissToast(toastId);
        showSuccess('Book updated successfully!');
      } else {
        await bookAPI.create(formData);
        dismissToast(toastId);
        showSuccess('Book created successfully!');
      }
      navigate('/books');
    } catch (error) {
      dismissToast(toastId);
      const errorMessage = error.response?.data?.error || 'Failed to save book';
      showError(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <BookForm
        initialData={bookData}
        onSubmit={handleSubmit}
        isEditing={isEditing}
      />
    </div>
  );
};

export default AddEditBook;