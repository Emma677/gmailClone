import {Inbox, Star, Clock, Send, Trash2, Pencil} from "lucide-react";
import {useState} from "react";

type SideBarProps = {
    isOpen: boolean;
    activePage: string;
    setActivePage: (page: string) => void;
    openCompose: ()=>void;
};

export default function SideBar({isOpen,activePage,setActivePage,openCompose}: SideBarProps) {
    const [isHovered, setHovered] = useState(false);

    const expanded = isOpen || isHovered;

    const menuItems = [
        {name: "Inbox", icon: Inbox},
        {name: "Starred", icon: Star},
        {name: "Snoozed", icon: Clock},
        {name: "Sent", icon: Send},
        {name: "Trash", icon: Trash2},
    ];

    return (
        <div
            onMouseEnter={() => !isOpen && setHovered(true)}
            onMouseLeave={() =>  setHovered(false)}
            className={`h-full bg-gray-100 transition-all duration-300  ${expanded ? "w-64 px-4 py-4" : "w-20 py-4 px-1"}`}
        >
            <button
               onClick={openCompose}
                className={`flex items-center ${expanded ? "gap-3 px-5 justify-start" : "justify-center"}
          py-3 rounded-2xl bg-blue-200 text-black shadow-md hover:shadow-lg transition mb-6 w-full`}
            >
                <Pencil size={18}/>
                {expanded && <span>Compose</span>}
            </button>


            <div className="space-y-2 pt-4">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.name;

                    return (
                        <div
                            key={item.name}
                            onClick={() => setActivePage(item.name)}
                            className={`flex items-center ${expanded ? "gap-4 px-4 justify-start" : "justify-center"} py-2 rounded-2xl cursor-pointer transition-all duration-200
                ${
                                isActive
                                    ? "bg-gray-300  font-semibold"
                                    : "hover:bg-gray-200 text-gray-700"
                            }
              `}
                        >
                            <Icon size={20}/>
                            {expanded && <span>{item.name}</span>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
