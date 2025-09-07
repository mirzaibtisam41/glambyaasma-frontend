import {apiSlice} from './apiSlice';

export const categoriesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/categories',
      providesTags: (result) =>
        result
          ? [
              ...result.categories.map(({_id}) => ({
                type: 'Category',
                id: _id,
              })),
              {type: 'Category', id: 'LIST'},
            ]
          : [{type: 'Category', id: 'LIST'}],
    }),
    getCategoryById: builder.query({
      query: (id) => `/categories/${id}`,
      providesTags: (result, error, id) => [{type: 'Category', id}],
    }),
    addCategory: builder.mutation({
      query: (data) => ({
        url: '/categories',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: 'Category', id: 'LIST'}],
    }),
    updateCategory: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/categories/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, {id}) => [
        {type: 'Category', id},
        {type: 'Category', id: 'LIST'},
      ],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({
        url: `/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{type: 'Product', id: 'LIST'}],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryByIdQuery,
  useAddCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
