import { apiSlice } from "../../app/apiSlice";

const gameApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        startGame: build.mutation({
            query: () => ({
                url: "/api/game",
                method: "POST"
            }),
            invalidatesTags: ["game"]
        }),
        updateWinner: build.mutation({
            query: (winnerId) => ({
                url: "/api/game",
                method: "PUT",
                body: winnerId
            }),
            invalidatesTags: ["game"]
        })
    })
})
export const { useStartGameMutation , useUpdateWinnerMutation} = gameApiSlice