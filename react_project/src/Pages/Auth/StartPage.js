// import MyLottie from "../../Components/Lotties/loginLottie";
import { Outlet } from "react-router-dom";

export default function StartPage() {
  return (
    <div className="flex h-screen bg-emerald-100">
      <div className="w-1/2 hidden md:flex flex-col justify-center items-center text-center p-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Welcome To</h1>
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          THE PROMISING GENERATION
        </h1>
        {/* <MyLottie /> */}
      </div>
      <Outlet />
    </div>
  );
}
