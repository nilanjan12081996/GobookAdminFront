import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { viewProfile } from "../../Reducer/ProfileSlice";
import { myAvtar } from "../../assets/images/images";

const MyProfile = () => {
  const dispatch = useDispatch();
  const { profileDetail, loading } = useSelector((state) => state?.profile);

  useEffect(() => {
    dispatch(viewProfile());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-lg text-gray-500 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (!profileDetail?.data) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-lg text-red-500">No profile data found!</p>
      </div>
    );
  }

  const profile = profileDetail.data;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
        My Profile
      </h2>

      <div className="flex flex-col items-center mb-6">
        <img
          src={
            profile.avatar || myAvtar
          }
          alt="avatar"
          className="w-28 h-28 rounded-full object-cover shadow"
        />
        <h3 className="mt-3 text-xl font-medium">{profile.f_name} {profile.l_name}</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="font-semibold text-gray-700">Username:</div>
        <div className="text-gray-600">{profile.username}</div>

        <div className="font-semibold text-gray-700">Email:</div>
        <div className="text-gray-600">{profile.email}</div>

        <div className="font-semibold text-gray-700">Email:</div>
        <div className="text-gray-600">{profile.email}</div>

        <div className="font-semibold text-gray-700">Mobile:</div>
        <div className="text-gray-600">{profile.mobile}</div>
      </div>
    </div>
  );
};

export default MyProfile;
