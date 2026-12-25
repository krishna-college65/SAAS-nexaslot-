import { Outlet } from "react-router-dom";
import OwnerSidebar from "./OwnerSidebar";
import OwnerNavbar from "./OwnerNavbar";

function OwnerLayout(){

  return (
    <>
      <OwnerNavbar />

      <div className="d-flex">

        <OwnerSidebar />

        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>

      </div>
    </>
  );
}

export default OwnerLayout;