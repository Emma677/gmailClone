import Header from "./components/Header";
import SideBar from "./components/SideBar";
import MainPage from "./components/MainPage";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import ComposeModal from "./components/ComposeModal.tsx";

const AppContent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const  [isCompose,setIsCompose] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const pathToPage: Record<string, string> = {
        "/inbox": "Inbox",
        "/starred": "Starred",
        "/snoozed": "Snoozed",
        "/sent": "Sent",
        "/trash": "Trash",
    };

    const [activePage, setActivePage] = useState(pathToPage[location.pathname] || "Inbox");
    useEffect(() => {
        const pageToPath: Record<string, string> = {
            Inbox: "/inbox",
            Starred: "/starred",
            Snoozed: "/snoozed",
            Sent: "/sent",
            Trash: "/trash",
        };

        const newPath = pageToPath[activePage];
        if (location.pathname !== newPath) {
            navigate(newPath);
        }
    }, [activePage, navigate, location.pathname]);

    useEffect(() => {
        const page = pathToPage[location.pathname];
        if (page && page !== activePage) {
            setActivePage(page);
        }
    }, [location.pathname]);

    return (
        <div className="h-screen flex flex-col bg-gray-100 rounded-2xl">
            <Header toggleSideBar={() => setIsOpen(!isOpen)} />

            <div className="flex flex-1 overflow-hidden">
                <SideBar isOpen={isOpen} activePage={activePage} setActivePage={setActivePage} openCompose={()=>setIsCompose(true)}/>
                <MainPage activePage={activePage} />
            </div>

            <ComposeModal isOpen={isCompose} onClose={() => setIsCompose(false)} />
        </div>
    );
};

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/inbox" />} />
                <Route path="/*" element={<AppContent />} />
            </Routes>
        </Router>
    );
};

export default App;
