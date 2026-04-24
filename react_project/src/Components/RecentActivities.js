import { useData } from "../Contexts/DataContext";
import Loading from "./Loading";

export const RecentActivity = ({ activities }) => {
  const { loading } = useData();
  return loading ? (
    <Loading />
  ) : (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 border-b pb-6 border-gray-300"
          >
            <div className={"w-2 h-2 rounded-full mt-2 bg-green-500 "} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">
                {activity.event}
              </p>
              <p className="text-sm text-gray-600">{activity.description}</p>
              <p className="text-sm text-gray-600">{activity.time_ago}</p>
            </div>
          </div>
        ))}
      </div>
      {activities.length === 0 && (
        <div className="text-center py-12 text-lg font-medium text-gray-900 mb-2">
          No Activities Found
        </div>
      )}
    </div>
  );
};
