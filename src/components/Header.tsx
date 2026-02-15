import {RxHamburgerMenu} from "react-icons/rx";
import {SiGmail} from "react-icons/si";
import {Grid, HelpCircle, Search, Settings, SlidersHorizontal} from "lucide-react";


interface HeaderProps {
    toggleSideBar: () => void;
}


const Header = ({toggleSideBar}: HeaderProps) => {
    return (
        <div className={'px-4 py-2 flex items-center justify-between bg-gray-100'} >
            <div className={'flex gap-3 items-center cursor-pointer'} >
                <RxHamburgerMenu size={24} onClick={toggleSideBar}/>
                <div className={'flex items-center gap-2'}>
                    <SiGmail size={24}/>
                    <h1 className={'text-xl'}>Gmail</h1>
                </div>
            </div>


            <div
                className="flex items-center w-full max-w-2xl bg-gray-100 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow duration-200">
                <Search className="text-gray-500 mr-3" size={20}/>
                <input
                    type="text"
                    placeholder="Search mail"
                    className="flex-1 bg-transparent outline-none text-sm"
                />
                <SlidersHorizontal className="text-gray-500 ml-3 cursor-pointer" size={20}/>
            </div>


            <div className="flex items-center gap-4 ml-6">
                <HelpCircle className="text-gray-600 cursor-pointer" size={25}/>
                <Settings className="text-gray-600 cursor-pointer" size={25}/>
                <Grid className="text-gray-600 cursor-pointer" size={25}/>

                {/* Profile Avatar */}
                <div
                    className="w-8 h-8 bg-pink-950 text-white flex items-center justify-center rounded-full cursor-pointer">
                    E
                </div>

            </div>


        </div>
    );
};

export default Header;