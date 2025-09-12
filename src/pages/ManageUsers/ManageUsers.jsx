import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUsers, userActiveDeactive, toggleLocalStatus } from "../../Reducer/UserSlice";
import { getCompanyByUser } from "../../Reducer/CompanySlice";
import { AgGridReact } from "ag-grid-react";
import CompanyModal from "../../ui/layout/CompanyModal";
import { FaRegEye } from "react-icons/fa";
import ListLoader from "../../ui/layout/loader/ListLoader";

const ManageUsers = () => {
  const dispatch = useDispatch();
  const { userData, loading } = useSelector((state) => state?.user);

  const [openModal, setOpenModal] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    dispatch(getUsers({ page, limit }));
  }, [dispatch]);

  const rowData = useMemo(() => {
    return (
      userData?.map((user) => ({
        id: user?.id,
        name: `${user?.f_name} ${user?.l_name}`,
        email: user?.email,
        status: user?.status,
        avatar: user?.avatar,
        subscription: user?.subscription,
      })) || []
    );
  }, [userData]);

  const handleViewClick = (userId) => {
    dispatch(getCompanyByUser(userId));
    setOpenModal(true);
  };


  const handleToggleStatus = (userId) => {

    dispatch(toggleLocalStatus(userId));
    dispatch(userActiveDeactive(userId)).then((res)=>{
      if(res?.payload?.status_code===200){
        dispatch(toggleLocalStatus(userId));
      }
    });

  };

  const columnDefs = useMemo(
  () => [
    { field: "name", headerName: "Full Name", flex: 1, filter: true },
    { field: "email", headerName: "Email", flex: 1 },

    // PLAN COLUMN
    {
      field: "plan",
      headerName: "Plan",
      flex: 1,
      cellRenderer: (params) => {
        const subscription = params.data.subscription;

        
        if (!subscription || subscription.length === 0) {
          return <span className="text-gray-500 font-medium">Free</span>;
        }

       const activeSub = subscription[subscription.length - 1];
        const plan = activeSub.Plan;
        const price = plan.Price?.[0]?.price ?? "N/A";

       
        const endDate = activeSub.stripe_subscription_end_date
          ? new Date(activeSub.stripe_subscription_end_date)
          : null;

        const today = new Date();
        console.log(endDate)
        console.log(today)

        
        if (endDate && endDate < today) {
          return <span className="text-gray-500 font-medium">Free</span>;
        }

      
        return (
          <div className="flex flex-col">
            <span className="text-green-600 font-semibold">
              {plan.plan_name} - ${price}
            </span>
          </div>
        );
      },
    },

    // STATUS COLUMN
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      cellRenderer: (params) => {
        const isActive = params.data.status === 1;
        return (
          <div className="flex items-center h-[100%]">
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => handleToggleStatus(params.data.id)}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer transition-colors peer-checked:bg-green-500">
                <span
                  className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    isActive ? "translate-x-5" : ""
                  }`}
                ></span>
              </div>
            </label>
          </div>
        );
      },
    },

    // VIEW BUTTON COLUMN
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

  // Custom pagination handler
  const onPaginationChanged = useCallback((params) => {
    const currentPage = params.api.paginationGetCurrentPage() + 1;
    setPage(currentPage);
  }, []);

  return (
    <div className="wrapper_area my-0 mx-auto p-6 rounded-xl bg-white">
      <h2 className="text-2xl font-semibold mb-4">Manage Users</h2>

      {loading ? (
        <div className="flex justify-center mt-20 h-screen">
          {/* <ListLoader /> */}
        </div>
      ) : (
        <div className="ag-theme-alpine" style={{ height: 600, width: "100%", overflow: "auto"}}>
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            pagination={true}
            paginationPageSize={limit}
            domLayout="autoHeight"
            getRowHeight={() => 45}
            onPaginationChanged={onPaginationChanged}
          />
        </div>
      )}

      <CompanyModal isOpen={openModal} onClose={handleCloseModal} />
    </div>
  );
};

export default ManageUsers;
