import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UserLoading from "./userLoading";
import dp from '../assets/dp.png';
import { useAuthStore } from "../store/useAuthStore";

function ContactList() {
  const { getAllContacts, allContacts, setSelectedUser, isUserLoading } = useChatStore();
  const { onlineUsers } = useAuthStore(); // track online users

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUserLoading) return <UserLoading />;

  // Safely extract contacts array
  const contacts = allContacts?.filteredUser || [];

  if (contacts.length === 0) {
    return <div className="text-slate-400 text-center mt-5">No contacts found</div>;
  }

  return (
    <>
      {contacts.map((contact) => {
        const isOnline = onlineUsers?.includes(contact._id?.toString());
        return (
          <div
            key={contact._id}
            onClick={() => setSelectedUser(contact)}
            className="flex items-center gap-4 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors bg-cyan-500/10"
          >
            {/* Avatar with online/offline indicator */}
            <div className="indicator">
              <span
                className={`indicator-item indicator-bottom badge badge-xs rounded-full ${
                  isOnline ? 'badge-success' : 'badge-neutral'
                }`}
              ></span>
              <div className="w-12 h-12 rounded-full overflow-hidden ring ring-slate-700 ring-offset-base-100 ring-offset-2">
                <img
                  src={contact.profilePic || dp}
                  alt={contact.fullName}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Contact Name */}
            <div>
              <h3 className="text-slate-200 text-lg font-medium capitalize">
                {contact.fullName}
              </h3>
              <p className="text-sm text-slate-500">
                {isOnline ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default ContactList;
