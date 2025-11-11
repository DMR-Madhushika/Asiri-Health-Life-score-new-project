import { Outlet } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";

const Layout = () => {
    return (
        <div className="h-screen flex">
            <main className="pt-16 h-full overflow-y-auto flex-1">
                <Outlet />
            </main>
            <WhatsAppButton phone={import.meta.env.VITE_WA_PHONE} message={import.meta.env.VITE_WA_MESSAGE} />
        </div>
    );
};

export default Layout;