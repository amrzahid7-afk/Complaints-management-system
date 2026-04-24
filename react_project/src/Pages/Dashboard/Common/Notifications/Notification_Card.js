import { Eye, Info } from "lucide-react";

export const NotificationCard = ({ notification, notificationRead }) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500 p-6 hover:shadow-md transition-shadow duration-200`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Info size={20} className="text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            {" " + notification.notification_message}
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => notificationRead(notification.notification_id)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
            title="Mark as read"
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between space-x-2 text-sm">
        <span className="text-gray-500">
          {new Date(notification.notification_time).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};
