import { create } from 'zustand';
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';
import { useAuthStore } from './useAuthStore';
import notificationSoundFile from '../assets/notification.mp3';


export const useChatStore = create((set, get) => ({
    allContacts: [],
    chats: [],
    messages: [],
    activeTab: "chats",
    selectedUser: null,
    isUserLoading: false,
    isMessageLoading: false,
    isSoundEnable: localStorage.getItem("isSoundEnable") === "true",

    // we are using local state so that even if user refresh the page the setting remains the same
    toggleSound: () => {
        localStorage.setItem("isSoundEnable", !get().isSoundEnable)
        set({
            isSoundEnable: !get().isSoundEnable
        })
    },

    setActiveTab: (tab) => set({ activeTab: tab }),
    setSelectedUser: (selectedUser) => set({ selectedUser: selectedUser }),


    // for any function ->
    // 1. make the loading state true
    // 2. Use try and catch block and send the request to the API endpoint int the backend 
    // 3. Finally make the loading state false

    getAllContacts: async () => {
        set({ isUserLoading: true })
        try {
            const res = await axiosInstance.get("/message/contacts",)
            set({ allContacts: res.data })
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong")
        }
        finally {
            set({ isUserLoading: false })
        }
    },

    getMyChatPartners: async () => {
        set({ isUserLoading: true })
        try {
            const res = await axiosInstance.get("/message/chats")
            set({ chats: res.data })
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong")
        }
        finally {
            set({ isUserLoading: false })
        }
    },

    getMessagesByUserId: async (userId) => {
        set({ isMessageLoading: true })
        try {
            const res = await axiosInstance.get(`/message/${userId}`)
            // Assuming the messages are in res.data.data or res.data.messages
            set({ messages: Array.isArray(res.data) ? res.data : res.data.filteredUser || [] })
        } catch (error) {
            toast(error.response?.data?.message || "Something went wrong");
            set({ messages: [] }) // fallback
        } finally {
            set({ isMessageLoading: false })
        }
    },

    sendMessage: async (messageData) => {
        const { selectedUser, messages } = get();
        try {
            const res = await axiosInstance.post(`/message/send/${selectedUser._id}`, messageData);

            // ✅ Use res.data.newMessage if backend sends message inside "newMessage"
            const newMsg = res.data.newMessage || res.data;

            set({ messages: [...messages, newMsg] });
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    },

    subscribeToMessages: async () => {
        const { selectedUser, isSoundEnable } = get();
        if (!selectedUser) return;
        const socket = useAuthStore.getState().socket;
        socket.on("newMessage", (newMessage) => {
            const currentMessage = get().messages
            set({ messages: [...currentMessage, newMessage] })
            if (isSoundEnable) {
                const notificationSound = new Audio(notificationSoundFile);

                notificationSound.currentTime = 0
                notificationSound.play().catch((e) => console.log("Audio Play Failed", e))
            }
        })
    },

    unSubscribeToMessages: () => {
        const socket = useAuthStore.getState().socket;
        socket.off("newMessage");
    }
}))
