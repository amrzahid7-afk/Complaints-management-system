import { Outlet } from "react-router-dom";
import MyAppBar from "../../../Components/AppBar";
import MyDrawer from "../../../Components/Drawer";
import { useUserDetails } from "../../../Contexts/UserDetails";

export default function Main() {
  const { token } = useUserDetails();
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <MyAppBar />
      <div className="flex-1 flex overflow-hidden">
        {token && <MyDrawer />}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
