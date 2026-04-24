import { createContext, useContext } from "react";
import Cookies from "universal-cookie";

const userDetailsContext = createContext();

export default function UserProvider({ children }) {
  const cookie = new Cookies();
  const token = cookie.get("Bearer");
  const userDetails = cookie.get("user");
  console.log(useUserDetails);

  return (
    <userDetailsContext.Provider value={{ token, userDetails }}>
      {children}
    </userDetailsContext.Provider>
  );
}

export const useUserDetails = () => {
  return useContext(userDetailsContext);
};
