import React from "react";
import { useSelector } from "react-redux";

const CompanyModal = ({ isOpen, onClose }) => {
  const { companyData, loading } = useSelector((state) => state.company);

  if (!isOpen) return null;

  const companies = Array.isArray(companyData?.data) ? companyData.data : [];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-xl shadow-lg w-[800px] max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Company Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : companies.length > 0 ? (
          companies.map((company) => (
            <div key={company.id} className="space-y-6">
              {/* --- Company Info --- */}
              <div className="p-4 bg-gray-100 rounded-lg">
                <p>
                  <span className="font-semibold">Company:</span>{" "}
                  {company.company_name}
                </p>
                <p>
                  <span className="font-semibold">Industry:</span>{" "}
                  {company.industry?.industry_name}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {company.status === 1 ? "Active" : "Inactive"}
                </p>
              </div>

              {/* --- Services Table --- */}
              {company.service?.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold mb-2">Services</h4>
                  <table className="min-w-full border border-gray-300 text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border p-2">Service Name</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Duration</th>
                        <th className="border p-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {company.service.map((s) => (
                        <tr key={s.id}>
                          <td className="border p-2">{s.service_name}</td>
                          <td className="border p-2">{s.service_price}</td>
                          <td className="border p-2">
                            {s.duration} {s.duration_string}
                          </td>
                          <td className="border p-2">
                            {s.status === 1 ? "Active" : "Inactive"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* --- Bot Table --- */}
              {company.bot?.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold mb-2">Bots</h4>
                  <table className="min-w-full border border-gray-300 text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border p-2">Bot Name</th>
                        <th className="border p-2">Message</th>
                        <th className="border p-2">Languages</th>
                      </tr>
                    </thead>
                    <tbody>
                      {company.bot.map((b) => (
                        <tr key={b.id}>
                          <td className="border p-2">
                            {b.MakeBot?.bot_name}
                          </td>
                          <td className="border p-2">
                            {b.MakeBot?.bot_message}
                          </td>
                          <td className="border p-2">
                            {b.language
                              ?.map((l) => l.language)
                              .join(", ")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))
        ) : (
          <p>No company data found.</p>
        )}
      </div>
    </div>
  );
};

export default CompanyModal;
