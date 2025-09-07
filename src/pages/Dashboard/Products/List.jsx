import {X} from 'lucide-react';
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from '../../../redux/api/productApi';
import {toast} from 'sonner';
import {Link} from 'react-router-dom';

const ProductsList = () => {
  const {data, isLoading, isError, refetch} = useGetProductsQuery();
  const [deleteProduct, {isLoading: isDeleting}] = useDeleteProductMutation();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        toast.success('Product deleted!');
        refetch();
      } catch {
        toast.error('Failed to delete product.');
      }
    }
  };

  if (isLoading) return <p className="text-center">Loading products...</p>;
  if (isError)
    return <p className="text-center text-red-500">Error loading products.</p>;

  return (
    <div className="mt-10 table-dashboard">
      <table className="text-center border-collapse" style={{width: '100%'}}>
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Image</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Discount</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.products?.length > 0 ? (
            data.products.map((p) => (
              <tr key={p._id}>
                <td className="border p-2">
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{
                      width: '50px',
                      height: '50px',
                      objectFit: 'cover',
                    }}
                  />
                </td>
                <td className="border p-2">{p.title}</td>
                <td className="border p-2">PKR {p.price}</td>
                <td className="border p-2">{p.discountPrice || '-'}</td>
                <td className="border p-2">{p.category?.name || '-'}</td>
                <td className="border p-2 flex gap-2 justify-center">
                  <Link to={`/dashboard/products/form/?id=${p.id}`}>
                    <button
                      className="btn bg-blue-500 text-white px-3 py-1 rounded"
                      style={{letterSpacing: '1px', marginRight: '10px'}}
                      disabled={isDeleting}
                    >
                      Edit
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="btn bg-red-500 text-white px-3 py-1 rounded"
                    style={{letterSpacing: '1px'}}
                    disabled={isDeleting}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="p-4 text-center">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsList;
