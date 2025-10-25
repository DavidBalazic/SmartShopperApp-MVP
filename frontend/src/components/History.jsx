import { useState, useEffect } from "react";
import { ShoppingCart, Calendar, Package, X } from "lucide-react";
import GroceryListService from "../api//GroceryListService";
import Header from "./Header";

const History = () => {
  const [groceryLists, setGroceryLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedList, setSelectedList] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  useEffect(() => {
    fetchGroceryLists();
  }, []);

  const fetchGroceryLists = async () => {
    try {
      setLoading(true);
      setError("");
      const lists = await GroceryListService.getAllGroceryLists();
      setGroceryLists(lists);
    } catch (err) {
      console.error("Error fetching grocery lists:", err);
      setError("Failed to load your shopping history. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleViewDetails = async (listId) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");
      const listDetails = await GroceryListService.getGroceryListById(listId);
      setSelectedList(listDetails);
    } catch (err) {
      console.error("Error fetching list details:", err);
      setDetailsError("Failed to load list details. Please try again.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setSelectedList(null);
    setDetailsError("");
  };

  const calculateTotal = (items) => {
    return items.reduce((acc, item) => acc + parseFloat(item.price || 0), 0).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100">
      <Header />
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Shopping History</h1>
        <p className="text-gray-600 text-center mb-8">View your previously saved shopping lists</p>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
            <h2 className="text-2xl font-bold text-white">Your Saved Lists</h2>
            <p className="text-blue-100">Access and manage your shopping history</p>
          </div>

          <div className="p-6">
            {loading && (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                {error}
              </div>
            )}

            {!loading && !error && groceryLists.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg mb-2">No shopping lists yet</p>
                <p className="text-gray-400">Start by creating your first shopping list from the dashboard</p>
              </div>
            )}

            {!loading && !error && groceryLists.length > 0 && (
              <div className="space-y-4">
                {groceryLists.map((list) => (
                  <div
                    key={list.id}
                    className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="bg-blue-100 p-2 rounded-lg">
                            <Package size={24} className="text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">
                              {list.name || `Shopping List #${list.id}`}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                              <Calendar size={14} />
                              <span>{formatDate(list.createdAt)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                        onClick={() => handleViewDetails(list.id)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Details Modal */}
        {selectedList && (
          <div className="fixed inset-0 bg-white bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {selectedList.name || `Shopping List #${selectedList.id}`}
                    </h2>
                    <p className="text-blue-100 mt-1">
                      Created: {formatDate(selectedList.createdAt)}
                    </p>
                  </div>
                  <button
                    onClick={handleCloseDetails}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                {detailsLoading && (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  </div>
                )}

                {detailsError && (
                  <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {detailsError}
                  </div>
                )}

                {!detailsLoading && !detailsError && (
                  <>
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Items ({selectedList.items?.length || 0})
                      </h3>
                      
                      {selectedList.items && selectedList.items.length > 0 ? (
                        <div className="space-y-3">
                          {selectedList.items.map((item, index) => (
                            <div
                              key={item.id || index}
                              className="border border-gray-200 rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition"
                            >
                              <div className="flex gap-4">
                                {item.imageUrl && (
                                  <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                                    onError={(e) => {
                                      e.target.style.display = "none";
                                    }}
                                  />
                                )}
                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-800 mb-1">
                                    {item.name}
                                  </h4>
                                  {item.description && (
                                    <p className="text-sm text-gray-600 mb-2">
                                      {item.description}
                                    </p>
                                  )}
                                  <p className="text-lg font-bold text-green-600">
                                    {item.price} €
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-center py-8">
                          No items in this list
                        </p>
                      )}
                    </div>

                    {selectedList.items && selectedList.items.length > 0 && (
                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center text-lg font-bold">
                          <span className="text-gray-800">Total:</span>
                          <span className="text-green-600">
                            {calculateTotal(selectedList.items)} €
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;