

import { useState } from "react";
import { PlusCircle, MessageSquare, Settings, LogOut, Users } from "lucide-react";
//import CreateGroupModal from "./CreateGroupModal"; 
import { useAuthStore } from "../store/useAuthStore";
import ChatsList from "./ChatsList"; 

const SidebarSkeleton = () => {
  const [showGroupModal, setShowGroupModal] = useState(false);
  const { logout } = useAuthStore();

  return (
    <>
      <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
        
        
        <div className="border-b border-base-300 w-full p-5">
            <div className="flex items-center gap-2">
                <Users className="size-6" />
                <span className="font-medium hidden lg:block">Contacts</span>
            </div>
        </div>

        {/* Create Group Button */}
        {/* <div className="p-4">
  <button 
    onClick={() => setShowGroupModal(true)}
    className="btn w-full gap-2 bg-cyan-600 hover:bg-cyan-700 border-none text-white"
  >
    <PlusCircle className="size-5" />
    <span className="hidden lg:block">New Group</span>
  </button>
</div> */}

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto w-full py-3">
            <ChatsList />
        </div>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-base-300">
             <button onClick={logout} className="flex items-center gap-2 text-error hover:bg-base-200 w-full p-2 rounded">
                <LogOut className="size-5" />
                <span className="hidden lg:block">Logout</span>
             </button>
        </div>
      </aside>

      {/* Render Modal if state is true */}
      {showGroupModal && <CreateGroupModal onClose={() => setShowGroupModal(false)} />}
    </>
  );
};

export default SidebarSkeleton;