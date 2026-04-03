// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { IoMdSend } from "react-icons/io";
// import { Card, Form, Button, InputGroup } from "react-bootstrap";

// function Chat({ shopId, userId, onClose }) {
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const chatEndRef = useRef(null); // For auto-scrolling

//   useEffect(() => {
//     fetchMessages();
//     const interval = setInterval(fetchMessages, 3000); // Auto-refresh messages every 3 sec
//     return () => clearInterval(interval);
//   }, [shopId, userId]);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); // Auto-scroll to the latest message
//   }, [messages]);

//   const fetchMessages = async () => {
//     try {
//       const response = await axios.get(`http://localhost:8000/getUserMessages/${shopId}/${userId}`);
//       console.log(response);
      
//       setMessages(response.data);
//     } catch (error) {
//       console.error("Error fetching messages:", error);
//     }
//   };

//   const sendMessage = async () => {
//     if (!newMessage.trim()) return;

//     try {
//       await axios.post("http://localhost:8000/sendMessage", {
//         shopId,
//         userId,
//         text: newMessage,
//       });

//       setNewMessage("");
//       fetchMessages(); // Refresh messages
//     } catch (error) {
//       console.error("Error sending message:", error);
//     }
//   };

//   return (
//     <Card className="shadow-lg" style={{ width: "100%", maxWidth: "500px" }}>
//       <Card.Header className="d-flex justify-content-between align-items-center bg-primary text-white">
//         <h5 className="mb-0">Chat with Shop</h5>
//         <Button variant="light" size="sm" onClick={onClose}>
//           ×
//         </Button>
//       </Card.Header>

//       <Card.Body className="chat-body" style={{ height: "350px", overflowY: "auto" }}>
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.userId === userId ? "user-message" : "shop-message"}`}>
//             <p className="mb-1">{msg.message}</p>
//           </div>
//         ))}
//         <div ref={chatEndRef} />
//       </Card.Body>

//       <Card.Footer>
//         <InputGroup>
//           <Form.Control
//             type="text"
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Type your message..."
//           />
//           <Button variant="primary" onClick={sendMessage}>
//             <IoMdSend />
//           </Button>
//         </InputGroup>
//       </Card.Footer>
//     </Card>
//   );
// }

// export default Chat;
// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { IoMdSend } from "react-icons/io";
// import { Card, Form, Button, InputGroup } from "react-bootstrap";
// import "./Chat.css"; // Import CSS for styling

// function Chat({ shopId, userId, onClose }) {
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const chatEndRef = useRef(null); // For auto-scrolling

//   useEffect(() => {
//     fetchMessages();
//     const interval = setInterval(fetchMessages, 3000); // Auto-refresh messages every 3 sec
//     return () => clearInterval(interval);
//   }, [shopId, userId]);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); // Auto-scroll to the latest message
//   }, [messages]);

//   const fetchMessages = async () => {
//     try {
//       const response = await axios.get(`http://localhost:8000/getUserMessages/${userId}`);
//       console.log(response);
      
//       setMessages(response.data.messages); // Ensure correct data is set
//     } catch (error) {
//       console.error("Error fetching messages:", error);
//     }
//   };

//   const sendMessage = async () => {
//     if (!newMessage.trim()) return;

//     try {
//       await axios.post("http://localhost:8000/sendMessage", {
//         shopId,
//         userId,
//         text: newMessage,
//         senderType:'user'
//       });

//       setNewMessage("");
//       fetchMessages(); // Refresh messages after sending
//     } catch (error) {
//       console.error("Error sending message:", error);
//       alert("Failed to send message. Please try again.");
//     }
//   };

//   return (
//     <Card className="chat-container shadow-lg">
//       <Card.Header className="chat-header">
//         <h5 className="mb-0">Chat with Shop</h5>
//         {/* <Button variant="light" size="sm" onClick={onClose}>
//           ×
//         </Button> */}
//       </Card.Header>

//       <Card.Body className="chat-body">
//         {messages.length === 0 ? (
//           <p className="text-muted text-center">No messages yet</p>
//         ) : (
//           messages.map((msg, index) => (
//             <div key={index} className={`message ${msg.userId === userId ? "user-message" : "shop-message"}`}>
//               <small className="message-sender"> {msg.userId === userId ? "You" : msg.shopId?.shopName || "Shop"}</small>
//               <p className="mb-1">{msg.message}</p>
//             </div>
//           ))
//         )}
//         <div ref={chatEndRef} />
//       </Card.Body>

//       <Card.Footer>
//         <InputGroup>
//           <Form.Control
//             type="text"
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Type your message..."
//           />
//           <Button variant="primary" onClick={sendMessage}>
//             <IoMdSend />
//           </Button>
//         </InputGroup>
//       </Card.Footer>
//     </Card>
//   );
// }

// export default Chat;
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { IoMdSend } from "react-icons/io";
import { Card, Form, Button, InputGroup } from "react-bootstrap";
import "./Chat.css"; // Import the CSS file

function Chat({ shopId, userId, onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Refresh messages every 3 seconds
    return () => clearInterval(interval);
  }, [shopId, userId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/getUserMessages/${userId}/${shopId}`);
      setMessages(response.data.messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      // When a user sends a message, we set senderType to "user"
      await axios.post("http://localhost:8000/sendMessage", {
        shopId,
        userId,
        text: newMessage,
        senderType: "user"
      });

      setNewMessage("");
      fetchMessages();
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <Card className="chat-container shadow-lg">
      <Card.Header className="chat-header">
        <h5 className="mb-0">Chat with Shop</h5>
        <Button variant="light" size="sm" onClick={onClose}>×</Button>
      </Card.Header>

      <Card.Body className="chat-body">
        {messages.length === 0 ? (
          <p className="text-muted text-center">No messages yet</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.senderType === "user" ? "user-message" : "shop-message"}`}>
              <small className="message-sender">
                {msg.senderType === "user" ? "You" : msg.shopId?.shopName || "Shop"}
              </small>
              <p className="mb-1">{msg.message}</p>
            </div>
          ))
        )}
        <div ref={chatEndRef} />
      </Card.Body>

      <Card.Footer>
        <InputGroup>
          <Form.Control
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <Button variant="primary" onClick={sendMessage}>
            <IoMdSend />
          </Button>
        </InputGroup>
      </Card.Footer>
    </Card>
  );
}

export default Chat;
