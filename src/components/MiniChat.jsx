import { useState } from "react";
import "./MiniChat.css";
function MiniChat(){
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const sendMessage = () => {
        if(message.trim() === "") return;
        setMessages([...messages, message]);
        setMessage("");
    };
    return(
        <div className="chat-container">
            <h1>Mini Chat Application</h1>
            <div className="input-box">
                <input
                type="text"
                placeholder="Type your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}/>
                <button onClick={sendMessage}>
                    Send Message
                </button>
            </div>
            <div className="messages">
                {messages.map((msg, index) => (
                    <p key={index}>{msg}</p>
                ))}
            </div>
        </div>
    );
}
export default MiniChat;