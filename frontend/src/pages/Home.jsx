import "./Home.css";
import { useState } from "react";
import api from "../api/api.js";

const Home = () => {
    const [messages, setMessages] = useState({ name: "", description: "" });
    const [allMessages, setAllMessages] = useState([]);
    const [error, setError] = useState(null);

    const fetchMessages = async () => {
        try {
            const response = await api.get("/messages");
            setAllMessages(response.data.messages);
        } catch (err) {
            console.error(err);
        }
    };

    const createMessage = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await api.post("/create", messages);
            setAllMessages([...allMessages, response.data.message]);
            setMessages({ name: "", description: "" });
            fetchMessages();
        } catch (err) {
            console.error(err);
            setError("Falha ao enviar mensagem. Tente novamente.");
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h1>Messages</h1>
                <p>Compartilhe uma mensagem com todos</p>
            </div>

            {error && <div className="error-msg">{error}</div>}

            <div className="form-card">
                <h2>Nova mensagem</h2>
                <form onSubmit={createMessage} className="form">
                    <input
                        type="text"
                        placeholder="Seu nome"
                        value={messages.name}
                        onChange={(e) => setMessages({ ...messages, name: e.target.value })}
                    />
                    <input
                        placeholder="Escreva sua mensagem..."
                        value={messages.description}
                        onChange={(e) => setMessages({ ...messages, description: e.target.value })}
                    />
                    <button type="submit">Enviar</button>
                </form>
            </div>

            <div className="messages-section">
                <h2>Todas as mensagens</h2>
                {allMessages.length === 0 ? (
                    <div className="empty-state">Nenhuma mensagem ainda. Seja o primeiro!</div>
                ) : (
                    <div className="messages-list">
                        {allMessages.map((msg) => (
                            <div key={msg.id} className="message-card">
                                <div className="avatar">
                                    {msg.name ? msg.name.charAt(0) : "?"}
                                </div>
                                <div className="message-content">
                                    <h3>{msg.name}</h3>
                                    <p>{msg.message}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
