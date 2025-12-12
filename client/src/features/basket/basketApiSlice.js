import { apiSlice } from "../../app/apiSlice";

const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllProducts: build.query({
            query: () => ({
                url: "/api/basket/",
                method: "GET"
            }),
            providesTags: ["basket"]
        }),
        addToBasket: build.mutation({
            query: ({ productId }) => ({
                url: "/api/basket/",
                method: "POST",
                body: { productId }
            }),
            invalidatesTags: ["basket"]
        }),
        quantityMinus: build.mutation({
            query: ({ productId }) => ({
                url: "/api/basket/minus",
                method: "PUT",
                body: { productId }
            }),
            invalidatesTags: ["basket"]
        }),
        quantityPlus: build.mutation({
            query: ({ productId }) => ({
                url: "/api/basket/plus",
                method: "PUT",
                body: { productId }
            }),
            invalidatesTags: ["basket"]
        })
    })
})

export const { useAddToBasketMutation, useGetAllProductsQuery ,useQuantityMinusMutation,useQuantityPlusMutation} = productApiSlice