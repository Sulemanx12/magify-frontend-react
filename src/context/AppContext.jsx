import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [credit, setCredit] = useState(5);
  const [creditUsed, setCreditUsed] = useState(0);

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    credit,
    setCredit,
    creditUsed,
    setCreditUsed,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;