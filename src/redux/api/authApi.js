import {apiSlice} from './apiSlice';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getUser: builder.query({
      query: (id) => `/user/${id}`,
      providesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: ({id, ...data}) => ({
        url: `/user/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {useLoginMutation, useGetUserQuery, useUpdateUserMutation} =
  authApi;
