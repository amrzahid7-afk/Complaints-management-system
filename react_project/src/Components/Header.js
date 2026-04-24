import { Bell, GraduationCap } from "lucide-react";
import { useData } from "../Contexts/DataContext";
// import Cookies from "universal-cookie";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  // const cookie = new Cookies();
  // const user = cookie.get("user");
  const nav = new useNavigate();
  const { notifications } = useData();

  // const unreadCount = notifications?.filter(n =>
  //   !n.isRead && n.recipientIds?.includes(user?.id || '')
  // ).length;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 ">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <GraduationCap size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            The promising generation
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button
            className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            onClick={() => nav("notifications")}
          >
            <Bell size={20} />
            {notifications?.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {notifications.length > 9 ? "9+" : notifications.length}
              </span>
            )}
          </button>

          {/* Year */}
          {/* {user.role === "admin" && (
            <button
              // onClick={()=> addFunc('admin/process/academic-years', {
              //   name: 'test', start_date: '2025/1/1', end_date: '2026/1/1'
              // })}
              className="bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-600"
            >
              + add new year
            </button>
          )} */}
        </div>
      </div>
    </header>
  );
};
