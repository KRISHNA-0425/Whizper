import React, { useEffect, useRef, useState } from "react";
import useKeyboardSound from "../Hook/UseKeyBoardSound";
import { useChatStore } from "../store/useChatStore";
import toast from "react-hot-toast";
import { ImageIcon, XIcon } from "lucide-react";
import { MdEmojiEmotions } from "react-icons/md";
import EmojiPicker from "emoji-picker-react"; // Make sure it's imported!

const MessageInput = () => {
    const { playRandomKeyboardSound } = useKeyboardSound();
    const [text, setText] = useState("");
    const [imgPreview, setImgPreview] = useState(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const fileInputRef = useRef(null);

    const { sendMessage, isSoundEnable } = useChatStore();

    useEffect(() => {
        if (!showEmojiPicker) return;
        const handleEsc = (e) => e.key === "Escape" && setShowEmojiPicker(false);
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [showEmojiPicker]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!text.trim() && !fileInputRef.current?.files[0]) return;

        const messageData = { text: text.trim() };
        const file = fileInputRef.current?.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                messageData.image = reader.result;
                sendMessage(messageData);
            };
            reader.readAsDataURL(file);
        } else {
            sendMessage(messageData);
        }

        setText("");
        setImgPreview(null);
        setShowEmojiPicker(false)
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file?.type?.startsWith("image/")) {
            toast.error("Please select an image");
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => setImgPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setImgPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleEmojiClick = (emojiData) => {
        setText((prev) => prev + emojiData.emoji);
    };

    return (
        <div className="relative p-4 border-t border-slate-800/60 bg-[#151518] backdrop-blur-md">
            {/* Image Preview */}
            {imgPreview && (
                <div className="max-w-3xl mx-auto flex items-center mb-3">
                    <div className="relative">
                        <img
                            src={imgPreview}
                            alt="Preview"
                            className="w-20 h-20 object-cover rounded-lg border border-slate-700 shadow-md"
                        />
                        <button
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition"
                        >
                            <XIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Input Form */}
            <form
                onSubmit={handleSendMessage}
                className="relative flex items-center gap-3 w-full mx-auto"
            >
                {/* Emoji Button */}
                <button
                    type="button"
                    onClick={() => setShowEmojiPicker((prev) => !prev)}
                    className="text-yellow-400 hover:scale-110 transition-transform"
                >
                    <MdEmojiEmotions className="size-6" />
                </button>

                {/* Text Input */}
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        if (isSoundEnable) playRandomKeyboardSound();
                    }}
                    className="flex-1 bg-slate-800/60 border border-slate-700 focus:ring-2 focus:ring-cyan-600/50 rounded-lg py-2 px-4 text-slate-200 placeholder-slate-500 outline-none transition-all duration-150"
                />

                {/* Hidden File Input */}
                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                />

                {/* Image Upload Button */}
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-2 rounded-lg border border-slate-700 bg-slate-800/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500 transition-colors ${imgPreview ? "text-cyan-400" : ""
                        }`}
                >
                    <ImageIcon className="w-5 h-5" />
                </button>

                {/* Send Button */}
                <button
                    type="submit"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg px-5 py-2 font-medium transition-colors shadow-sm"
                >
                    Send
                </button>
            </form>

            {/* Emoji Picker */}
            {showEmojiPicker && (
                <div className="absolute bottom-[80px] left-6 z-50 shadow-lg">
                    <EmojiPicker theme="dark" onEmojiClick={handleEmojiClick} />
                </div>
            )}
        </div>
    );
};

export default MessageInput;
