import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_URL}/`,
    prepareHeaders: async (headers) => {
      return new Promise((resolve) => {
        async function checkToken() {
          const clerk = window.Clerk;
          if (clerk) {
            const token = await clerk.session?.getToken();
            headers.set("Authorization", `Bearer ${token}`);
            resolve(headers);
          } else {
            setTimeout(checkToken, 500);
          }
        }
        checkToken();
      });
    },
  }),
  tagTypes: ["Hotels", "Locations", "Bookings", "Users", "Stats", "Reviews"],
  endpoints: (build) => ({
    getAllHotels: build.query({
      query: () => "hotels",
      providesTags: (result, error, id) => [{ type: "Hotels", id: "LIST" }],
    }),
    getHotelsBySearch: build.query({
  query: (search) => `hotels/search?query=${search}`,
  providesTags: (result, error, search) => [
    { type: "Hotels", id: `SEARCH_${search}` },
  ],
}),

    getHotelById: build.query({
      query: (id) => `hotels/${id}`,
      providesTags: (result, error, id) => [{ type: "Hotels", id }],
    }),
    createHotel: build.mutation({
      query: (hotel) => ({
        url: "hotels",
        method: "POST",
        body: hotel,
      }),
      invalidatesTags: (result, error, id) => [{ type: "Hotels", id: "LIST" }],
    }),
    updateHotel: build.mutation({
      query: ({ id, ...hotel }) => ({
        url: `hotels/${id}`,
        method: "PUT",
        body: hotel,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Hotels", id: "LIST" },
        { type: "Hotels", id: arg.id },
      ],
    }),
    deleteHotel: build.mutation({
      query: (id) => ({
        url: `hotels/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Hotels", id: "LIST" }],
    }),
    getAllLocations: build.query({
      query: () => "locations",
      providesTags: (result, error, id) => [{ type: "Locations", id: "LIST" }],
    }),
    addLocation: build.mutation({
      query: (location) => ({
        url: "locations",
        method: "POST",
        body: {
          name: location.name,
        },
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Locations", id: "LIST" },
      ],
    }),
    addReview: build.mutation({
      query: (review) => ({
        url: "reviews",
        method: "POST",
        body: review,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Reviews", id: arg.hotelId },
        { type: "Hotels", id: arg.hotelId },
      ],
    }),
    getReviewsForHotel: build.query({
      query: (hotelId) => `reviews/hotel/${hotelId}`,
      providesTags: (result, error, hotelId) => [
        { type: "Reviews", id: hotelId },
      ],
    }),
    getAverageRatingForHotel: build.query({
      query: (hotelId) => `reviews/hotel/${hotelId}/rating`,
      providesTags: (result, error, hotelId) => [
        { type: "Reviews", id: hotelId },
      ],
    }),
    // Booking endpoints
    createBooking: build.mutation({
      query: (booking) => ({
        url: "bookings",
        method: "POST",
        body: booking,
      }),
      invalidatesTags: [{ type: "Bookings", id: "LIST" }, { type: "Stats", id: "LIST" }],
    }),
    getBookingById: build.query({
      query: (id) => `bookings/${id}`,
      providesTags: (result, error, id) => [{ type: "Bookings", id }],
    }),
    getUserBookings: build.query({
      query: () => "bookings",
      providesTags: [{ type: "Bookings", id: "LIST" }],
    }),
    getAllBookings: build.query({
      query: () => "bookings/all",
      providesTags: [{ type: "Bookings", id: "ALL" }],
    }),
    checkRoomAvailability: build.query({
      query: ({ hotelId, checkIn, checkOut }) => 
        `bookings/availability?hotelId=${hotelId}&checkIn=${checkIn}&checkOut=${checkOut}`,
    }),
    // Payment endpoints
    createCheckoutSession: build.mutation({
      query: (data) => ({
        url: "payments/create-checkout-session",
        method: "POST",
        body: data,
      }),
    }),
    getCheckoutSessionStatus: build.query({
      query: (sessionId) => `payments/session-status?session_id=${sessionId}`,
    }),
    // User endpoints
    getAllClerkUsers: build.query({
      query: () => "clerk/users", 
      providesTags: [{ type: "Users", id: "LIST" }],
    }),
    // Admin Stats endpoints
    getAdminStats: build.query({
      query: () => "admin/stats",
      providesTags: [{ type: "Stats", id: "LIST" }],
      transformResponse: (response) => {
        return response.data || response;
      },
    }),
    deleteUserAccount: build.mutation({
      query: () => ({
        url: "user/delete",
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllHotelsQuery,
  useGetHotelByIdQuery,
  useGetHotelsBySearchQuery,
  useCreateHotelMutation,
  useUpdateHotelMutation,
  useDeleteHotelMutation,
  useAddLocationMutation,
  useGetAllLocationsQuery,
  useAddReviewMutation,
  useGetReviewsForHotelQuery,
  useGetAverageRatingForHotelQuery,
  useCreateBookingMutation,
  useGetBookingByIdQuery,
  useGetUserBookingsQuery,
  useGetAllBookingsQuery,
  useCheckRoomAvailabilityQuery,
  useCreateCheckoutSessionMutation,
  useGetCheckoutSessionStatusQuery,
  useGetAllClerkUsersQuery,
  useGetAdminStatsQuery,
  useDeleteUserAccountMutation,
} = api;