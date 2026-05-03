import {useState,createContext} from "react";
import AppForm from "./FormDisplay";
import CardDisplay from "./Display";
import './Display.css';

export const UserContext = createContext();

export default function FormMain() {
  const [user,setUser] = useState([]);
  return(
    <UserContext.Provider value={{user,setUser}}>
      <div>
        <AppForm />
        <CardDisplay />
      </div>
    </UserContext.Provider>
  );
}
