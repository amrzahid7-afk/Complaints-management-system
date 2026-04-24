// import { useState } from "react";
// import { Users, GraduationCap, BookOpen, Calendar } from "lucide-react";
// import { useData } from "../../../Contexts/DataContext";
// import { UserModal } from "./User/UserModal";
// import { AcademicStageModal } from "./AcademicLevels/LevelModal";
// import { StateCard } from "../../../Components/StateCard";
// import Loading from "../../../Components/Loading";
// import { SubjectModal } from "./SubjectManagement/SubjectModal";
// import { RecentActivity } from "../../../Components/RecentActivity";
// import { SessionModal } from "./Sessions/SessionModal";

// export default function AdminDashboard() {
//   const { isLoading, recentActivities, users, stages, subjects, sessions } =
//     useData();

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isStageModalOpen, setIsStageModalOpen] = useState(false);
//   const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
//   const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);

//   const Cards = [
//     {
//       name: "Total Users",
//       value: `${users?.length?.toString()}`,
//       icon: <Users size={24} className="text-white" />,
//       color: "bg-blue-500",
//     },
//     {
//       name: "Ediucation Levels",
//       value: `${stages?.length?.toString()}`,
//       icon: <GraduationCap size={24} className="text-white" />,
//       color: "bg-orange-500",
//     },
//     {
//       name: "Subjects",
//       value: `${subjects?.length.toString()}`,
//       icon: <BookOpen size={24} className="text-white" />,
//       color: "bg-indigo-500",
//     },
//     {
//       name: "Sessions",
//       value: `${sessions?.length.toString()}`,
//       icon: <Calendar size={24} className="text-white" />,
//       color: "bg-red-500",
//     },
//   ];

//   if (isLoading) return <Loading />;
//   else
//     return (
//       <div className="space-y-6">
//         {/* Stats Grid */}
//         <StateCard cards={Cards} />

//         {/* Recent Activity ///// Actions */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <RecentActivity activities={recentActivities.recent_activity || []} />
//           <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">
//               Quick Actions
//             </h3>
//             <div className="grid grid-cols-2 gap-4">
//               <button
//                 className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
//                 onClick={(e) => setIsModalOpen(true)}
//               >
//                 <Users size={24} className="text-blue-600 mb-2" />
//                 <p className="text-sm font-medium text-blue-900">Add User</p>
//               </button>
//               <button
//                 className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
//                 onClick={(e) => setIsStageModalOpen(true)}
//               >
//                 <GraduationCap size={24} className="text-green-600 mb-2" />
//                 <p className="text-sm font-medium text-green-900">New Level</p>
//               </button>
//               <button
//                 className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
//                 onClick={(e) => setIsSubjectModalOpen(true)}
//               >
//                 <BookOpen size={24} className="text-purple-600 mb-2" />
//                 <p className="text-sm font-medium text-purple-900">
//                   Add Subject
//                 </p>
//               </button>
//               <button
//                 className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group"
//                 onClick={(e) => setIsSessionModalOpen(true)}
//               >
//                 <Calendar size={24} className="text-orange-600 mb-2" />
//                 <p className="text-sm font-medium text-orange-900">
//                   Add Session
//                 </p>
//               </button>
//             </div>
//           </div>
//         </div>
//         <UserModal
//           isOpen={isModalOpen}
//           onClose={() => setIsModalOpen(false)}
//           user={null}
//           mode="create"
//         />
//         <AcademicStageModal
//           isOpen={isStageModalOpen}
//           onClose={() => setIsStageModalOpen(false)}
//         />
//         <SubjectModal
//           isOpen={isSubjectModalOpen}
//           onClose={() => setIsSubjectModalOpen(false)}
//         />
//         <SessionModal
//           isOpen={isSessionModalOpen}
//           onClose={() => setIsSessionModalOpen(false)}
//         />
//       </div>
//     );
// }
