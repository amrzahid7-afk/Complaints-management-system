import { useState } from "react";
import { X, Send } from "lucide-react";
import { useData } from "../../../../Contexts/DataContext";

export const NotificationModal = ({ isOpen, onClose }) => {
  const { addFunc, users, classes } = useData();

  const [formData, setFormData] = useState({
    user_id: "",
    message: "",
  });
  console.log(formData);
  const handleSubmit = (e) => {
    e.preventDefault();

    addFunc("supervisor/process/SendSpecificNotificationForUser", formData);
    setFormData({
      user_id: formData.user_id,
      message: formData.message,
    });
    setFormData({
      user_id: "",
      message: "",
    });
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Send Notification
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select User
            </label>
            <select
              name="user_id"
              value={formData.user_id}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">-- Select a user --</option>
              {classes.map((c) => (
                <optgroup label={c.name}>
                  {users.map(
                    (u) =>
                      u.class_id === c.id && (
                        <option value={u.user_id}>{u.user?.name}</option>
                      )
                  )}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              placeholder="Enter your message..."
              required
            />
          </div>

          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Send size={16} className="mr-2" />
              Send Notification
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
