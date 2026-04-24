import { useState } from "react";
import { Bell } from "lucide-react";
import { NotificationCard } from "./Notification_Card";
import { useData } from "../../../../Contexts/DataContext";
import { NotificationModal } from "./Notification_Modal";
import { TextField } from "@mui/material";

export const Notifications = () => {
  const { notifications, notificationRead } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredNotifications = notifications.filter((noti) => {
    const matchesSearch =
      searchTerm === "" ||
      noti.notification_message
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesSearch;
  });
  return (
    <div className="space-y-6">
      {/* Search */}
      <TextField
        id="outlined-multiline-flexible"
        label="🔍 بحث"
        size="small"
        fullWidth
        placeholder="البحث عن إشعار باستخدام العنوان..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Notifications Cards */}
      <div className="space-y-4">
        {filteredNotifications.map((notification) => (
          <NotificationCard
            key={notification.notification_id}
            notification={notification}
            notificationRead={notificationRead}
          />
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <div className="text-center py-12">
          <Bell size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Not found notifications
          </h3>
          <p className="text-gray-600 mb-4">
            {notifications.length === 0
              ? "No notifications yet."
              : "No notifications match your current search criteria."}
          </p>
        </div>
      )}

      <NotificationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
