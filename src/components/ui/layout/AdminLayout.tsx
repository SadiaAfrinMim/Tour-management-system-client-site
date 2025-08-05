import { Outlet } from "react-router";


const AdminLayout = () => {
    return (
        <div>
         
         <h1>hey admin layout guys!!</h1>
         <Outlet></Outlet>
        </div>
    );
};

export default AdminLayout;