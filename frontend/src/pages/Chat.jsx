import {
  useEffect,
  useState,
  useRef,
} from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import toast from "react-hot-toast";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Plus,
  Send,
  MessageSquare,
  Search,
  Trash2,
} from "lucide-react";

function Chat() {

  const [chats, setChats] =
    useState([]);

  const [selectedChat,
    setSelectedChat] =
    useState(null);

  const [messages,
    setMessages] =
    useState([]);

  const [question,
    setQuestion] =
    useState("");

  const [search,
    setSearch] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  const messagesContainerRef =
    useRef(null);

  const [
    showChatList,
    setShowChatList,
  ] = useState(true);

  const fetchChats =
    async () => {

      try {

        const { data } =
          await api.get(
            "/chats"
          );

        setChats(data);

      } catch {

        toast.error(
          "Failed to load chats"
        );

      }

    };

  useEffect(() => {

    fetchChats();

  }, []);

  useEffect(() => {

    if (
      messagesContainerRef.current
    ) {

      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;

    }

  }, [messages, loading]);

  const loadChat =
    async (chatId) => {

      try {

        const { data } =
          await api.get(
            `/chats/${chatId}`
          );

        setSelectedChat(chatId);

        if (
          window.innerWidth < 768
        ) {
          setShowChatList(false);
        }

        setMessages(
          data.messages || []
        );

      } catch {

        toast.error(
          "Failed to load chat"
        );

      }

    };

  const createChat =
    async () => {

      try {

        const { data } =
          await api.post(
            "/chats"
          );

        setChats(
          (prev) => [
            data,
            ...prev,
          ]
        );

        loadChat(
          data._id
        );

      } catch {

        toast.error(
          "Failed to create chat"
        );

      }

    };

  const deleteChat =
    async (chatId) => {

      const confirmed =
        window.confirm(
          "Delete chat?"
        );

      if (!confirmed) return;

      try {

        await api.delete(
          `/chats/${chatId}`
        );

        setChats(
          (prev) =>
            prev.filter(
              (chat) =>
                chat._id !==
                chatId
            )
        );

        if (
          selectedChat ===
          chatId
        ) {

          setSelectedChat(
            null
          );

          setMessages([]);

        }

        toast.success(
          "Chat deleted"
        );

      } catch {

        toast.error(
          "Delete failed"
        );

      }

    };

  const sendMessage =
    async () => {

      if (
        !question.trim()
      ) return;

      if (
        !selectedChat
      ) {

        toast.error(
          "Create a chat first"
        );

        return;

      }

      const currentQuestion =
        question;

      const userMessage = {
        role: "user",
        content:
          currentQuestion,
      };

      const thinkingMessage = {
        role: "assistant",
        content:
          "Thinking...",
      };

      setMessages(
        (prev) => [
          ...prev,
          userMessage,
          thinkingMessage,
        ]
      );

      setQuestion("");

      try {

        setLoading(true);

        const { data } =
          await api.post(
            `/chats/${selectedChat}/message`,
            {
              question:
                currentQuestion,
            }
          );

        await fetchChats();

        setMessages(
          data.messages || []
        );

      } catch {

        toast.error(
          "Failed to send message"
        );

        setMessages(
          (prev) =>
            prev.filter(
              (msg) =>
                msg.content !==
                "Thinking..."
            )
        );

      } finally {

        setLoading(false);

      }

    };

  const filteredChats =
    chats.filter(
      (chat) =>
        chat.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (

    <DashboardLayout>

      <div
        className="
  h-[calc(100vh-140px)]
  flex
  gap-3 md:p-4
"
      >

        {/* Sidebar */}

        <div
          className={`
    ${showChatList
              ? "flex"
              : "hidden"
            }

    md:flex

    w-full
    md:w-80

    bg-slate-900
    border
    border-slate-800
    rounded-3xl
    flex-col
  `}
        >

          <div className="p-3 md:p-4">

            <button
              onClick={
                createChat
              }
              className="
              w-full
              py-3
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-500
              flex
              justify-center
              items-center
              gap-2
            "
            >
              <Plus size={18} />
              New Chat
            </button>

          </div>

          <div className="px-4 pb-2">

            <div
              className="
              flex
              items-center
              gap-2
              bg-slate-800
              rounded-xl
              px-3
              py-2
            "
            >

              <Search size={16} />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search chats..."
                className="
                bg-transparent
                outline-none
                w-full
              "
              />

            </div>

          </div>

          <div
            className="
            flex-1
            overflow-y-auto
            p-3
          "
          >

            {
              filteredChats.map(
                (chat) => (

                  <div
                    key={chat._id}
                    className="
  flex
  items-center
  gap-2
  mb-2
"
                  >

                    <button
                      onClick={() =>
                        loadChat(
                          chat._id
                        )
                      }
                      className={`
      flex-1
      text-left
      p-3
      rounded-xl
      truncate
      ${selectedChat ===
                          chat._id
                          ? "bg-indigo-600"
                          : "bg-slate-800 hover:bg-slate-700"
                        }
    `}
                    >
                      {chat.title}
                    </button>

                    <button
                      onClick={() =>
                        deleteChat(
                          chat._id
                        )
                      }
                      className="
    p-2
    rounded-lg
    hover:bg-red-500/20
  "
                    >
                      <Trash2
                        size={16}
                        className="
      text-red-400
    "
                      />
                    </button>

                  </div>

                )
              )
            }

          </div>

        </div>

        {/* Chat Area */}

        <div
          className={`
    ${!showChatList
              ? "flex"
              : "hidden"
            }

    md:flex

    flex-1
    bg-slate-900
    border
    border-slate-800
    rounded-3xl
    flex-col
  `}
        >

          <div
            ref={
              messagesContainerRef
            }
            className="
            flex-1
            overflow-y-auto
            p-4 md:p-6
            space-y-4
          "
          >

            {
              !selectedChat && (

                <div
                  className="
                  h-full
                  flex
                  flex-col
                  justify-center
                  items-center
                  text-slate-500
                "
                >

                  <MessageSquare
                    size={60}
                  />

                  <p className="mt-4">
                    Create a chat to begin
                  </p>

                </div>

              )
            }

            <div
              className="
              md:hidden
              sticky
              top-0
              z-20
              p-4
              border-b
              border-slate-800
              bg-slate-900
              backdrop-blur
            "
            >

              <button
                onClick={() =>
                  setShowChatList(true)
                }
                className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-indigo-400
              "
              >
                ← Back To Chats
              </button>

            </div>

            {
              messages.map(
                (
                  msg,
                  index
                ) => (

                  <div
                    key={index}
                    className={`
                      max-w-[90%] md:max-w-3xl
                      p-3 md:p-4
                      rounded-2xl
                      ${msg.role ===
                        "user"
                        ? "bg-indigo-600 ml-auto"
                        : "bg-slate-800"
                      }
                    `}
                  >

                    <div
                      className="
                      prose
                      prose-invert
                      max-w-none
                    "
                    >

                      <ReactMarkdown
                        remarkPlugins={[
                          remarkGfm,
                        ]}
                      >
                        {
                          msg.content
                        }
                      </ReactMarkdown>

                    </div>

                  </div>

                )
              )
            }

          </div>

          {/* Input */}

          <div
            className="
            p-5
            border-t
            border-slate-800
          "
          >

            <div
              className="
  flex
  items-end
  gap-2
"
            >

              <input
                value={question}
                onChange={(e) =>
                  setQuestion(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (
                    e.key ===
                    "Enter" &&
                    !loading
                  ) {

                    sendMessage();

                  }

                }}
                placeholder="Ask a question..."
                className="
flex-1
px-4
py-3
rounded-xl
bg-slate-800
border
border-slate-700
outline-none
text-sm
"
              />

              <button
                onClick={
                  sendMessage
                }
                disabled={
                  loading
                }
                className="
h-12
w-12
flex
items-center
justify-center
rounded-xl
bg-indigo-600
hover:bg-indigo-500
disabled:opacity-50
"
              >
                <Send size={18} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default Chat;