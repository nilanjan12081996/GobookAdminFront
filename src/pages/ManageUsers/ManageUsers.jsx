import React, { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUsers } from "../../Reducer/UserSlice";
import { getCompanyByUser } from "../../Reducer/CompanySlice";
import { AgGridReact } from "ag-grid-react";
import CompanyModal from "../../ui/layout/CompanyModal";
import { FaRegEye } from "react-icons/fa";
import ListLoader from "../../ui/layout/loader/ListLoader";

const ManageUsers = () => {
  const dispatch = useDispatch();
  const { userData, loading} = useSelector((state) => state?.user);
  const [openModal, setOpenModal] = useState(false);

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

  const handleViewClick = (userId) => {
    dispatch(getCompanyByUser(userId));
    console.log("Clicked userId:", userId);
    setOpenModal(true);
  };

  const columnDefs = useMemo(
    () => [
      {
        field: "avatar",
        headerName: "Avatar",
        flex: 1,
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
      { field: "name", headerName: "Full Name", flex: 1, filter: true },
      { field: "email", headerName: "Email", flex: 1 },
      {
        field: "status",
        headerName: "Status",
        flex: 1,
        cellRenderer: (params) => (
          <span
            className={`px-2 py-1 rounded-md text-white ${params.value === 1 ? "bg-green-500" : "bg-red-500"
              }`}
          >
            {params.value === 1 ? "Active" : "Inactive"}
          </span>
        ),
      },
      {
        field: "view",
        headerName: "View",
        flex: 0.5,
        cellRenderer: (params) => (
          <div className="flex items-center h-[100%]">
            <button
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200"
              onClick={() => handleViewClick(params.data.id)}
            >
              <FaRegEye size={18} className="text-blue-600" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleCloseModal = () => {
    setOpenModal(false);
  };

 return (
  <div className="wrapper_area my-0 mx-auto p-6 rounded-xl bg-white">
    <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>


    {loading ? (
      <div className="flex justify-center mt-20 h-screen">
        <ListLoader />
      </div>
    ) : (
      <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          domLayout="autoHeight"
          getRowHeight={() => 45}
        />
      </div>
    )}

    <CompanyModal isOpen={openModal} onClose={handleCloseModal} />
  </div>
);

};

export default ManageUsers;
