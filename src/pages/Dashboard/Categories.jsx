import {useState, useEffect} from 'react';
import {toast} from 'sonner';
import {
  useGetCategoriesQuery,
  useAddCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from '../../../redux/api/categoriesApi';
import {X} from 'lucide-react';
import {useSearchParams, useNavigate} from 'react-router-dom';

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  // RTK Query hooks
  const {data: categoriesData, isFetching} = useGetCategoriesQuery();
  const [addCategory, {isLoading: adding}] = useAddCategoryMutation();
  const [updateCategory, {isLoading: updating}] = useUpdateCategoryMutation();
  const [deleteCategory, {isLoading: deleting}] = useDeleteCategoryMutation();

  // Local form state
  const [form, setForm] = useState({name: ''});
  const categoryToEdit = categoriesData?.categories?.find(
    (c) => c.id === editId
  );

  // Fill form when editing
  useEffect(() => {
    if (categoryToEdit) setForm({name: categoryToEdit.name});
  }, [categoryToEdit]);

  const handleChange = (e) =>
    setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Category name is required!');
      return;
    }

    try {
      if (editId) {
        await updateCategory({id: editId, ...form}).unwrap();
        toast.success('Category updated successfully!');
      } else {
        await addCategory(form).unwrap();
        toast.success('Category added successfully!');
      }
      setForm({name: ''});
      navigate('/dashboard/categories');
    } catch {
      toast.error('Operation failed!');
    }
  };

  const handleEdit = (id) => {
    navigate(`/dashboard/categories?id=${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure to delete this category?')) {
      try {
        await deleteCategory(id).unwrap();
        toast.success('Category deleted successfully!');
      } catch {
        toast.error('Failed to delete category.');
      }
    }
  };

  if (isFetching) return <p className="text-center">Loading categories...</p>;

  return (
    <div className="container">
      {/* Form */}
      <div className="my-account-item-wrap mb-10">
        <h3 className="title">{editId ? 'Edit Category' : 'Add Category'}</h3>
        <div className="my-account-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-6">
              <label htmlFor="name">
                Category Name <sup>*</sup>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group d-flex align-items-center mb-14">
              <button
                type="submit"
                className="btn"
                disabled={adding || updating}
              >
                {adding || updating
                  ? editId
                    ? 'Updating...'
                    : 'Adding...'
                  : editId
                  ? 'Update Category'
                  : 'Add Category'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Categories List */}
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Remove</th>
              <th className="border p-2">Category Name</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categoriesData?.categories?.length > 0 ? (
              categoriesData.categories.map((c) => (
                <tr key={c.id}>
                  <td className="border p-2">
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center"
                    >
                      <X size={16} />
                    </button>
                  </td>
                  <td className="border p-2">{c.name}</td>
                  <td className="border p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(c.id)}
                      className="bg-yellow-500 text-white px-2"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center p-4">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoriesPage;
