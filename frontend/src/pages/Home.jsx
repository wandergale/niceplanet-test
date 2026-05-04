import "./Home.css";
import { useState } from "react";
import api from "../api/api.js";

const Home = () => {

    const [messages, setMessages] = useState({
        name: "",
        description: "",
    });
    const [allMessages, setAllMessages] = useState([]);
    const [error, setError] = useState(null);

    const fetchMessages = async () => {
        try {
            const response = await api.get("/messages");
            setAllMessages(response.data.messages);
            console.log(response.data.messages);
        } catch (err) {
            console.error(err);
        }
    };

        const createMessage = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/create", messages);
            
            setAllMessages([...allMessages, response.data.message]);

            setMessages({ name: "", description: "" });
            fetchMessages();

        } catch (err) {
            console.error(err);
            setError("Failed to create message");
        }
        
    }

    return (
        <div className="container">
            <h1>Messages</h1>

            <p>{error && <span style={{ color: "red" }}>{error}</span>}</p>
            
            <form onSubmit={createMessage} className="form">
                <input 
                        type="name" 
                        placeholder="name" 
                        value={messages.name}
                        onChange={(e) => setMessages({...messages, name: e.target.value})}
                    />
                <input 
                        placeholder="Message" 
                        value={messages.description}
                        onChange={(e) => setMessages({...messages, description: e.target.value})}
                />
                <button type="submit">Send</button>
            </form>

            <div className="messages">
                <h1>All Messages</h1>
                {allMessages.map((msg) => (
                    <div key={msg.id} className="message">
                        <h3>{msg.name}</h3>
                        <p>{msg.message}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home;