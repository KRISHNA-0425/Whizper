import { create } from 'zustand';
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
const baseURL = import.meta.env.MODE === 'development' ? 'http://localhost:3000/' : '/';

// set is used to update the state
export const useAuthStore = create((set, get) => ({
    authUser: null, // checks for the user if authenticated or not
    isCheckingAuth: true, // as soon as we reload the page this will be true
    isSigningUp: false,
    isLoggIngIn: false,
    isUpdatingProfile: false,
    socket: null,
    onlineUsers: [],

    // for any function ->
    // 1. make the loading state true
    // 2. Use try and catch block and send the request to the API endpoint int the backend 
    // 3. Finally make the loading state false

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get('/auth/check');
            set({ authUser: res.data, isCheckingAuth: false });
            get().connectSocket();
        } catch (error) {
            console.log("error in checkAuth", error);
            set({ authUser: null, isCheckingAuth: false });
        }
        finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true })
        try {
            const res = await axiosInstance.post('/auth/signup', data);
            set({ authUser: res.data })
            toast.success("Account created successfully")
            get().connectSocket();

            // getState() returns the current state
            //then again checkAuth()to check the user is authenticated or not and then give the current state
            await useAuthStore.getState().checkAuth();
        } catch (error) {
            toast.error(error.response.data.message)
            console.log("error in the signup in useAuthStore");
        }
        finally {
            set({ isSigningUp: false })
        }
    },

    login: async (data) => {
        set({ isLoggIngIn: true })
        try {
            const res = await axiosInstance.post('/auth/signin', data)
            set({ authUser: res.data })
            toast.success("Logged in successfully!!!")
            get().connectSocket();

            // getState() returns the current state
            //then again checkAuth()to check the user is authenticated or not and then give the current state
            await useAuthStore.getState().checkAuth();
        } catch (error) {
            toast.error(error.response.data.message)
            console.log("error in the login in useAuthStore")
        }
        finally {
            set({ isLoggIngIn: false })
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post('/auth/logout');
            set({ authUser: null })
            toast.success("Logged out successfully")
            get().disconnectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        }
    },

    updateProfile: async (data) => {
        set({ isUpdatingProfile: true })
        try {
            const res = await axiosInstance.put("/auth/update-profile", data);
            set({ authUser: res.data })
            toast.success("Profile updated successfully!!!")
            set({ isUpdatingProfile: false })
        } catch (error) {
            toast.error(error.response.data.message)
            set({ isUpdatingProfile: false })
        } finally {
            set({ isUpdatingProfile: false })
        }
    },

    connectSocket: () => {
        const { authUser } = get();
        if (!authUser || get().socket?.connected) return

        const socket = io(baseURL, {
            withCredentials: true
        });

        socket.connect()
        set({ socket })
        // listen for online users
        socket.on('getOnlineUser', (userIds) => {
            set({ onlineUsers: userIds })
        })
    },

    disconnectSocket: () => {
        const { socket } = get();
        if (!socket) return
        socket.disconnect()
        set({ socket: null, onlineUsers: [] })
    }

}));