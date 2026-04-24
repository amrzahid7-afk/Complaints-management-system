// import { createContext, useContext, useState } from "react";
// import MyDialog from "../Components/MyDialog";

// const DialogContext = createContext();

// export const DialogProvider = ({ Children }) => {
//   const [open, setOpen] = useState(false);

//   const openDialog = () => {
//     setOpen(true);
//   };

//   return (
//     <DialogContext.Provider value={{ openDialog }}>
//       <MyDialog open={open} />
//       {Children}
//     </DialogContext.Provider>
//   );
// };

// export const useDialog = () => {
//   return useContext(DialogContext);
// };
