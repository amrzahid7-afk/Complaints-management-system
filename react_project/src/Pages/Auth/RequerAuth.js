import { Navigate, Outlet } from "react-router-dom";
import Cookies from "universal-cookie";
import { DataProvider } from "../../Contexts/DataContext";
// import Error403 from "./Error403";

export default function RequerAuth({ role }) {
  const cookie = new Cookies();
  const token = cookie.get("Bearer");
  const user = cookie.get("user");
  return token ? (
    user.role === role ? (
      <DataProvider>
        <Outlet />
      </DataProvider>
    ) : (
      <div>error</div>
    )
  ) : (
    //  : <Error403/>)
    <Navigate to={"/login"} replace={true} />
  );
}
