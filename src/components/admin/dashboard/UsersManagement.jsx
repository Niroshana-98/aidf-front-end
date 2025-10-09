import { useState } from "react";
import { Users, Calendar, Mail, Search, Grid, List, Loader2 } from "lucide-react";

export function UsersManagement({ usersData, isLoading }) {
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [userViewMode, setUserViewMode] = useState("list");

  // Filter users based on search query
  const filteredUsers = usersData?.filter((user) => {
    const searchLower = userSearchQuery.toLowerCase();
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const email = user.email?.[0]?.email?.toLowerCase() || "";
    const username = user.username?.toLowerCase() || "";
    
    return fullName.includes(searchLower) || email.includes(searchLower) || username.includes(searchLower);
  });

  // Helper function to render avatar
  const renderAvatar = (user, size = "large") => {
    const isLarge = size === "large";
    const widthHeight = isLarge ? "h-16 w-16" : "h-10 w-10";
    const textSize = isLarge ? "text-xl" : "text-sm";
    const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`;

    if (user.imageUrl) {
      return (
        <div className={`${widthHeight} rounded-full overflow-hidden flex-shrink-0`}>
          <img
            src={user.imageUrl}
            alt={`${user.firstName} ${user.lastName}'s avatar`}
            className={`${widthHeight} object-cover`}
          />
        </div>
      );
    }

    return (
      <div className={`${widthHeight} rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0`}>
        <span className={`text-white ${textSize} font-semibold`}>
          {initials || "U"}
        </span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Users Management</h2>
          <p className="text-gray-600 mt-1">View and manage all registered users</p>
        </div>
        <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-semibold">
          {filteredUsers?.length || 0} Users
        </div>
      </div>

      {/* Search and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or username..."
            value={userSearchQuery}
            onChange={(e) => setUserSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
          />
        </div>
        
        <div className="flex gap-2 bg-gray-100 border border-gray-300 rounded-lg p-1">
          <button
            onClick={() => setUserViewMode("grid")}
            className={`p-2 rounded ${
              userViewMode === "grid"
                ? "bg-white text-orange-600 shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setUserViewMode("list")}
            className={`p-2 rounded ${
              userViewMode === "list"
                ? "bg-white text-orange-600 shadow-sm"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
            <p className="text-gray-600">Loading users...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Grid View */}
          {userViewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers && filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="bg-gray-50 rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0">
                        {renderAvatar(user, "large")}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">
                          {user.firstName} {user.lastName}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700 truncate">
                          {user.email?.[0]?.email || "No email"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700">
                          Joined {new Date(user.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric"
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-700 capitalize">
                          {user.publicMetadata?.role || "Guest"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full">
                  <div className="bg-gray-50 rounded-lg border border-gray-200 p-12 text-center">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No users found
                    </h3>
                    <p className="text-gray-600">
                      {userSearchQuery ? "Try adjusting your search query." : "There are no registered users yet."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* List View */}
          {userViewMode === "list" && (
            <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Joined Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-50 divide-y divide-gray-200">
                    {filteredUsers && filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-100">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {renderAvatar(user, "small")}
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {user.firstName} {user.lastName}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {user.email?.[0]?.email || "No email"}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm text-gray-700 capitalize">
                              {user.publicMetadata?.role || "Guest"}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {new Date(user.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric"
                            })}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center">
                          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">
                            No users found
                          </h3>
                          <p className="text-gray-600">
                            {userSearchQuery ? "Try adjusting your search query." : "There are no registered users yet."}
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}