import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";


export const getUsers = createAsyncThunk(
  "users/getUsers",
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    console.log("Fetching page:", page, "with limit:", limit);
    try {
      const response = await api.get(`api/user/list?limit=${limit}&page=${page}`);
      if (response?.data?.status_code === 200) {
        return response.data;
      } else {
        return rejectWithValue(response?.data?.errors || "Something went wrong.");
      }
    } catch (err) {
      return rejectWithValue(err.message || "Server error");
    }
  }
);


export const userActiveDeactive = createAsyncThunk(
  "users/userActiveDeactive",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/user/status?id=${userId}`);
      if (response?.data?.status_code === 200) {
        return { userId, ...response.data };
      } else {
        return rejectWithValue(response?.data?.errors || "Something went wrong.");
      }
    } catch (err) {
      return rejectWithValue(err.message || "Server error");
    }
  }
);

const initialState = {
  loading: false,
  userData: [],
  error: false,
};

const UserSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    toggleLocalStatus: (state, action) => {
      state.userData = state.userData.map((user) =>
        user.id === action.payload
          ? { ...user, status: user.status === 1 ? 0 : 1 }
          : user
      );
    },
  },
  extraReducers: (builder) => {
    builder
     
      .addCase(getUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUsers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.userData = payload.data;
        state.error = false;
        console.log("payload is", payload);
      })
      .addCase(getUsers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.data;
      })

     
      .addCase(userActiveDeactive.fulfilled, (state, { payload }) => {
        state.userData = state.userData.map((user) =>
          user.id === payload.userId
            ? { ...user, status: user.status === 1 ? 0 : 1 }
            : user
        );
      });
  },
});

export const { toggleLocalStatus } = UserSlice.actions;
export default UserSlice.reducer;
