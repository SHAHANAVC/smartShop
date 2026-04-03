// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ShopSidebar from "./ShopSidebar";
// import ShopNav from "./ShopNav";

// const ViewMessages = () => {
//   const [messages, setMessages] = useState([]);
//   const [replyText, setReplyText] = useState(""); // Stores reply text
//   const [replyTo, setReplyTo] = useState(null); // Stores the message being replied to
//   const shopId = localStorage.getItem("shopobjId");

//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const response = await axios.get(`http://localhost:8000/getshopMessages/${shopId}`);
//         setMessages(response.data);
//       } catch (err) {
//         console.error("Error fetching messages:", err);
//       }
//     };

//     fetchMessages();
//   }, []);

//   // Function to handle sending a reply
//   const sendReply = async () => {
//     if (!replyText.trim()) return;

//     try {
//       await axios.post("http://localhost:8000/sendReplayToMessage", {
//         shopId,
//         userId: replyTo.userId._id, // Replying to the same user
//         text: replyText,
//         replyTo: replyTo._id, // Stores the replied message ID
//       });

//       setReplyText(""); // Clear input field
//       setReplyTo(null); // Reset reply state

//       // Refresh messages after sending reply
//       const updatedMessages = await axios.get(`http://localhost:8000/getshopMessages/${shopId}`);
//       setMessages(updatedMessages.data);
//     } catch (error) {
//       console.error("Error sending reply:", error);
//     }
//   };

//   return (
//     <>
//       <ShopSidebar />
//       <ShopNav />
//       <div className="container mt-5" style={{ marginLeft: "300px", paddingTop: "40px" }}>
//         <h2>Messages</h2>
//         {messages.length === 0 ? (
//           <p>No messages found.</p>
//         ) : (
//           <ul className="list-group">
//             {messages.map((msg) => (
//               <li key={msg._id} className="list-group-item">
//                 <strong>{msg.userId?.userFullname}:</strong> {msg.message}
//                 <span className="text-muted" style={{ float: "right" }}>
//                   {new Date(msg.timestamp).toLocaleString()}
//                 </span>
//                 {/* Reply Button */}
//                 <button
//                   className="btn btn-sm btn-primary ms-2"
//                   onClick={() => setReplyTo(msg)}
//                 >
//                   Reply
//                 </button>

//                 {/* Show reply if exists */}
//                 {msg.replyTo && (
//                   <div className="text-muted mt-2 ps-3 border-start">
//                     <strong>Replying to:</strong> {msg.replyTo.message}
//                   </div>
//                 )}
//               </li>
//             ))}
//           </ul>
//         )}

//         {/* Reply Input Field */}
//         {replyTo && (
//           <div className="mt-3">
//             <h5>Replying to: {replyTo.message}</h5>
//             <textarea
//               className="form-control"
//               value={replyText}
//               onChange={(e) => setReplyText(e.target.value)}
//               placeholder="Type your reply..."
//             />
//             <button className="btn btn-success mt-2" onClick={sendReply}>
//               Send Reply
//             </button>
//             <button className="btn btn-secondary mt-2 ms-2" onClick={() => setReplyTo(null)}>
//               Cancel
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ViewMessages;
import React, { useEffect, useState } from "react";
import axios from "axios";
import ShopSidebar from "./ShopSidebar";
import ShopNav from "./ShopNav";

const ViewMessages = () => {
  const [conversations, setConversations] = useState([]); // ✅ Stores all conversations
  const [messages, setMessages] = useState([]); // ✅ Stores all messages
  const [replyText, setReplyText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const shopId = localStorage.getItem("shopobjId");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/getshopMessages/${shopId}`);
        console.log(response);
        
        setConversations(response.data.conversations);
        setMessages(response.data.messages);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, []);

  // Function to handle sending a reply
  const sendReply = async () => {
    if (!replyText.trim()) return;

    try {
      await axios.post("http://localhost:8000/sendMessage", {
        shopId,
        userId: replyTo.userId._id,
        text: replyText,
        replyTo: replyTo._id,
        senderType:'shop'
      });

      setReplyText("");
      setReplyTo(null);

      // Refresh messages
      const updatedMessages = await axios.get(`http://localhost:8000/getshopMessages/${shopId}`);
      setConversations(updatedMessages.data.conversations);
      setMessages(updatedMessages.data.messages);
    } catch (error) {
      console.error("Error sending reply:", error);
    }
  };

  return (
    <>
      <ShopSidebar />
      <ShopNav />
      <div className="container mt-5" style={{ marginLeft: "300px", paddingTop: "40px" }}>
        <h2>Messages</h2>

        {conversations.length === 0 ? (
          <p>No conversations found.</p>
        ) : (
          conversations.map((conversation) => (
            <div key={conversation._id} className="mb-4">
              <h5>Conversation with {conversation.userId?.userFullname}</h5>
              <ul className="list-group">
                {messages
                  .filter((msg) => msg.conversationId === conversation._id) // ✅ Group messages under conversation
                  .map((msg) => (
                    <li key={msg._id} className="list-group-item">
                      <strong>{msg.userId?.userFullname}:</strong> {msg.message}
                      <span className="text-muted" style={{ float: "right" }}>
                        {new Date(msg.timestamp).toLocaleString()}
                      </span>
                      <button className="btn btn-sm btn-primary ms-2" onClick={() => setReplyTo(msg)}>
                        Reply
                      </button>
                      {msg.replyTo && (
                        <div className="text-muted mt-2 ps-3 border-start">
                          <strong>Replying to:</strong> {msg.replyTo.message}
                        </div>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          ))
        )}

        {replyTo && (
          <div className="mt-3">
            <h5>Replying to: {replyTo.message}</h5>
            <textarea
              className="form-control"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
            />
            <button className="btn btn-success mt-2" onClick={sendReply}>
              Send Reply
            </button>
            <button className="btn btn-secondary mt-2 ms-2" onClick={() => setReplyTo(null)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ViewMessages;
