import {useState, useEffect} from 'react';
import {useSearchParams, useNavigate} from 'react-router-dom';
import {toast} from 'sonner';
import {
  useGetProductByIdQuery,
  useAddProductMutation,
  useUpdateProductMutation,
} from '../../../redux/api/productApi';
import {useGetCategoriesQuery} from '../../../redux/api/categoriesApi';
import {apiSlice} from '../../../redux/api/apiSlice';

const ProductsForm = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const navigate = useNavigate();

  const {data: categoriesData} = useGetCategoriesQuery();
  const {data: productData, isLoading: productLoading} = useGetProductByIdQuery(
    id,
    {
      skip: !id,
    }
  );

  const [addProduct, {isLoading: adding}] = useAddProductMutation();
  const [updateProduct, {isLoading: updating}] = useUpdateProductMutation();

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    imageFile: null,
    imageUrl: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (productData) {
      const p = productData;
      setForm({
        title: p.title || '',
        description: p.description || '',
        price: p.price || '',
        discountPrice: p.discountPrice || '',
        category: p.category?.id || '',
        imageFile: null,
        imageUrl: p.image || '',
      });
    }
  }, [productData]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim())
      newErrors.description = 'Description is required';
    if (!form.price) newErrors.price = 'Price is required';
    else if (Number(form.price) < 0)
      newErrors.price = 'Price cannot be negative';
    if (!form.discountPrice)
      newErrors.discountPrice = 'Discount Price is required';
    else if (Number(form.discountPrice) < 0)
      newErrors.discountPrice = 'Discount Price cannot be negative';
    else if (Number(form.discountPrice) > Number(form.price))
      newErrors.discountPrice = 'Discount Price cannot be more than Price';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.imageFile && !form.imageUrl)
      newErrors.image = 'Product Image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const {name, value, type, files} = e.target;
    if (type === 'file') {
      const file = files[0];
      if (file) {
        setForm({
          ...form,
          imageFile: file,
          imageUrl: URL.createObjectURL(file),
        });
      }
    } else {
      setForm({...form, [name]: value});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors before submitting!');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('price', form.price);
      formData.append('discountPrice', form.discountPrice);
      formData.append('category', form.category);
      if (form.imageFile) formData.append('image', form.imageFile);

      if (id) {
        const updated = await updateProduct({id, formData}).unwrap();

        apiSlice.util.updateQueryData('getProductById', id, (draft) => {
          Object.assign(draft, updated);
        });

        toast.success('Product updated successfully!');
      } else {
        await addProduct(formData).unwrap();
        toast.success('Product added successfully!');
      }

      navigate('/dashboard/products');
    } catch (error) {
      toast.error('Operation failed!');
    }
  };

  if (productLoading) return <p className="text-center">Loading product...</p>;

  return (
    <div className="container">
      <div className="my-account-item-wrap">
        <h3 className="title">{id ? 'Edit Product' : 'New Product'}</h3>
        <div className="my-account-form">
          <form onSubmit={handleSubmit} noValidate>
            {/* Title */}
            <div className="form-group mb-6">
              <label>
                Product Title <sup>*</sup>
              </label>
              <input
                type="text"
                name="title"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                value={form.title}
                onChange={handleChange}
              />
              {errors.title && (
                <small className="text-danger">{errors.title}</small>
              )}
            </div>

            {/* Description */}
            <div className="form-group mb-6">
              <label>
                Description <sup>*</sup>
              </label>
              <textarea
                name="description"
                className={`form-control ${
                  errors.description ? 'is-invalid' : ''
                }`}
                value={form.description}
                onChange={handleChange}
                rows={3}
              />
              {errors.description && (
                <small className="text-danger">{errors.description}</small>
              )}
            </div>

            {/* Price */}
            <div className="form-group mb-6">
              <label>
                Price <sup>*</sup>
              </label>
              <input
                type="number"
                name="price"
                className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                value={form.price}
                onChange={handleChange}
                min={0}
              />
              {errors.price && (
                <small className="text-danger">{errors.price}</small>
              )}
            </div>

            {/* Discount Price */}
            <div className="form-group mb-6">
              <label>
                Discount Price <sup>*</sup>
              </label>
              <input
                type="number"
                name="discountPrice"
                className={`form-control ${
                  errors.discountPrice ? 'is-invalid' : ''
                }`}
                value={form.discountPrice}
                onChange={handleChange}
                min={0}
              />
              {errors.discountPrice && (
                <small className="text-danger">{errors.discountPrice}</small>
              )}
            </div>

            {/* Image */}
            <div className="form-group mb-6">
              <label>
                Product Image <sup>*</sup>
              </label>
              <input
                type="file"
                name="image"
                className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                accept="image/*"
                onChange={handleChange}
              />
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
                  alt="Preview"
                  className="mt-2"
                  style={{width: '100px', height: '100px', objectFit: 'cover'}}
                />
              )}
              {errors.image && (
                <small className="text-danger">{errors.image}</small>
              )}
            </div>

            {/* Category */}
            <div className="form-group mb-6">
              <label>
                Category <sup>*</sup>
              </label>
              <select
                name="category"
                className={`form-control ${
                  errors.category ? 'is-invalid' : ''
                }`}
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                {categoriesData?.categories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <small className="text-danger">{errors.category}</small>
              )}
            </div>

            {/* Submit */}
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
                  ? 'Update Product'
                  : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductsForm;
