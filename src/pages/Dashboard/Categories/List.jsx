import {toast} from 'sonner';
import {
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
} from '../../../redux/api/categoriesApi';
import {useNavigate} from 'react-router-dom';

const CategoryList = ({onEdit}) => {
  const navigate = useNavigate();
  const {data, isLoading, isError} = useGetCategoriesQuery();
  const [deleteCategory, {isLoading: deleting}] = useDeleteCategoryMutation();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(id).unwrap();
        toast.success('Category deleted successfully!');
      } catch (err) {
        toast.error('Failed to delete category!');
      }
    }
  };

  const handleEdit = (category) => {
    navigate('/dashboard/categories/form?id=' + category.id);
  };

  if (isLoading) return <p className="text-center">Loading categories...</p>;
  if (isError) return <p className="text-center">Error loading categories.</p>;

  return (
    <div className="container table-dashboard-categories">
      <div className="mt-10">
        <table className="text-center border-collapse" style={{width: '100%'}}>
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Category Name</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.categories.length > 0 ? (
              data.categories.map((c) => (
                <tr key={c.id}>
                  <td className="border p-2">{c.name}</td>
                  <td className="border p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(c)}
                      className="btn bg-red-500 text-white px-3 py-1 rounded"
                      style={{letterSpacing: '1px', marginRight: '10px'}}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(c.id)}
                      className="btn bg-red-500 text-white px-3 py-1 rounded"
                      style={{letterSpacing: '1px'}}
                    >
                      Delete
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

export default CategoryList;
