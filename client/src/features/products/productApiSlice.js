import { apiSlice } from "../../app/apiSlice";

const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query({
            query: () => ({
                url: "/api/product"
            }),
            providesTags: ["product"]
        }),
        getProductById: build.query({
            query: (id) => ({
                url: `/api/product/${id}`
            }),
            providesTags: ["product"]
        }),
        deleteProduct: build.mutation({
            query: (id) => ({
                url: `/api/product/${id}`,
                method: "DELETE",
                body: id
            }),
            invalidatesTags: ["product"]
        }),
        createProduct: build.mutation({
            query: (product) => ({
                url: "/api/product/",
                method: "POST",
                body: product
            }),
            invalidatesTags: ["product"]
        }),
        updateProduct: build.mutation({
            query: (product) => ({
                url: "/api/product/",
                method: "PUT",
                body: product
            }),
            invalidatesTags: ["product"]
        })
    })
})

export const { useGetProductsQuery, useDeleteProductMutation,
    useCreateProductMutation, useGetProductByIdQuery,useUpdateProductMutation } = productApiSlice