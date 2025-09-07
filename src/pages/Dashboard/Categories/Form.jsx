import {useState, useEffect} from 'react';
import {useNavigate, useSearchParams} from 'react-router-dom';
import {toast} from 'sonner';
import {
  useGetCategoriesQuery,
  useAddCategoryMutation,
  useUpdateCategoryMutation,
} from '../../../redux/api/categoriesApi';
import {apiSlice} from '../../../redux/api/apiSlice';

const CategoryForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');

  const {data: categoriesData, isFetching} = useGetCategoriesQuery();
  const categoryToEdit = categoriesData?.categories?.find((c) => c.id === id);

  const [form, setForm] = useState({name: ''});
  const [addCategory, {isLoading: adding}] = useAddCategoryMutation();
  const [updateCategory, {isLoading: updating}] = useUpdateCategoryMutation();

  useEffect(() => {
    if (categoryToEdit) {
      setForm({name: categoryToEdit.name});
    }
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
      if (id) {
        await updateCategory({id, ...form}).unwrap();
        apiSlice.util.updateQueryData('getCategories', undefined, (draft) => {
          const index = draft.categories.findIndex((c) => c.id === id);
          if (index !== -1) draft.categories[index] = {id, ...form};
        });
        toast.success('Category updated successfully!');
      } else {
        await addCategory(form).unwrap();
        toast.success('Category added successfully!');
      }
      navigate('/dashboard/categories');
      setForm({name: ''});
    } catch (error) {
      toast.error('Operation failed!');
    }
  };

  if (isFetching) {
    return <p className="text-center">Loading category data...</p>;
  }

  return (
    <div className="container">
      <div className="my-account-item-wrap">
        <h3 className="title">{id ? 'Edit Category' : 'Add Category'}</h3>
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
                  ? id
                    ? 'Updating...'
                    : 'Adding...'
                  : id
                  ? 'Update Category'
                  : 'Add Category'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CategoryForm;
