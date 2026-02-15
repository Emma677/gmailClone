import InboxPage from "../pages/Inbox";
import Starred from "../pages/Starred";
import Snooze from "../pages/Snooze";
import Sent from "../pages/Sent";
import TrashPage from "../pages/Delete";

type MainPageProps = {
    activePage: string;
};

const MainPage = ({ activePage }: MainPageProps) => {
    const pages: Record<string, React.FC> = {
        Inbox: InboxPage,
        Starred: Starred,
        Snoozed: Snooze,
        Sent: Sent,
        Trash: TrashPage,
    };

    const PageComponent = pages[activePage] || InboxPage;

    return (
        <div className="flex-1 bg-white p-4 overflow-auto rounded-2xl">
            <PageComponent />
        </div>
    );
};

export default MainPage;
