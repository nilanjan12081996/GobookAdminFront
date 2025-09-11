import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";

export const getCompanyByUser = createAsyncThunk(
    "company/getCompanyByUser",
    async (userId, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/api/company?user_id=${userId}&limit=10&page=1`
            );
            if (response?.data?.status_code === 200) {
                console.log("company details res", response);
                return response?.data;
            } else {
                return rejectWithValue(
                    response?.data?.errors || "Something went wrong."
                );
            }
        } catch (err) {
            return rejectWithValue(err.message || "Server error");
        }
    }
);


const initialState = {
    loading: false,
    companyData: [],
    error: false
}
const CompanySlice = createSlice(
    {
        name: 'company',
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(getCompanyByUser.pending, (state) => {
                    state.loading = true
                })
                .addCase(getCompanyByUser.fulfilled, (state, { payload }) => {
                    state.loading = false
                    // state.companyData = payload?.data || [];
                    state.companyData = payload
                    state.error = false
                    console.log('Company payload is', payload)
                })
                .addCase(getCompanyByUser.rejected, (state, { payload }) => {
                    state.loading = false
                    state.error = payload.data
                })
        }
    }
)
export default CompanySlice.reducer