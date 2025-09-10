import React, { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUsers } from "../../Reducer/UserSlice";
import { AgGridReact } from "ag-grid-react";

const ManageUsers = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state?.user);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  
  const rowData = useMemo(() => {
    return (
      userData?.map((user) => ({
        id: user?.id,
        name: `${user?.f_name} ${user?.l_name}`,
        email: user?.email,
        status: user?.status,
        avatar: user?.avatar,
      })) || []
    );
  }, [userData]);

  
  const columnDefs = useMemo(
    () => [
      {
        field: "avatar",
        headerName: "Avatar",
        width: 120,
        cellRenderer: (params) =>
          params.value ? (
            <img
              src={params.value}
              alt="avatar"
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <span>No Image</span>
          ),
      },
      {
        field: "name",
        headerName: "Full Name",
        sortable: true,
        filter: true,
      },
      {
        field: "email",
        headerName: "Email",
        sortable: true,
        filter: true,
      },
      {
        field: "status",
        headerName: "Status",
        cellRenderer: (params) => (
          <span
            className={`px-2 py-1 rounded-md text-white ${
              params.value === 1 ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {params.value === 1 ? "Active" : "Inactive"}
          </span>
        ),
      },
    ],
    []
  );

  return (
    <div className="wrapper_area my-0 mx-auto p-6 rounded-xl bg-white">
      <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>
      <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          domLayout="autoHeight"
          getRowHeight={() => 60}
        />
      </div>
    </div>
  );
};

export default ManageUsers;
