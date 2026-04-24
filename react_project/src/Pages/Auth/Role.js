// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../Contexts/LoginContext";

// export default function Role() {
//   const { setRole } = useAuth();
//   const nav = useNavigate();
//   return (
//     <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-10 space-y-4 mt-[-200px]">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">
//         Select your role to continue
//       </h2>
//       <div
//         onClick={() => {
//           setRole("admin");
//           nav("/login/admin");
//         }}
//         className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-6 py-3 rounded-md w-48"
//       >
//         Admin
//       </div>
//       <div
//         onClick={() => {
//           setRole("super");
//           nav("/login/super");
//         }}
//         className="bg-blue-500 hover:bg-blue-700 text-white text-lg px-6 py-3 rounded-md w-48"
//       >
//         Supervisor
//       </div>
//     </div>
//   );
// }
