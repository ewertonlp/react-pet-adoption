import { Outlet } from "react-router-dom";
import Header from "../components/header";

export default function UserLayout() {
  return (
    <div className="h-screen w-screen pt-38">
      <Header/>
      <main className="overflow-y-auto ">

      <Outlet /> 
      </main>
    </div>
  );
}