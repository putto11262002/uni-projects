import { useQuery } from "@tanstack/react-query";
import React, { useState, useEffect } from "react";
import api from "../utils/api";
import styles from "./ModalStyle.module.css";

interface MessageProps {
  _id: string;
  email: string;
  subject: string;
  content: string;
  timestamp: string;
}

export default function Messages() {
  const [messages, setMessages] = useState<MessageProps[]>([]);
  const [ticket, setTicket] = useState<MessageProps|null>(null);

  // const navigate = useNavigate();
  const [cancelModal, setCancelModal] = useState(false);
  const [detailsModal, setDetailsModal] = useState(false);

  const [messageToDelete, setMessageToDelete] = useState<MessageProps| null>(null)

  // Function that converts the date into user firnedly format
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const dateOptions: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'numeric', year: '2-digit' };
    const timeOptions: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
    
    const formattedDate = date.toLocaleDateString('en-GB', dateOptions);
    const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);
    
    return `${formattedDate} ${formattedTime}`;
};

  // Function to delete a message by ID
  const deleteMessage = async (messageId: string) => {
    console.log(messageId);
    try {
      await api.delete(`/messages/${messageId}`);
      // Remove the deleted order from the local state - broken
      setMessages((prevMessages) =>
        prevMessages.filter((message) => message._id !== messageId)
      );
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };
  
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        // Fetch messages and update the count
        const response = await api.get("/messages");
        setMessages(response.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, []);

  return (
    <>
      <h2 className="text-lg font-bold text-blue-800 text-center">
        View Messages
      </h2>
      <br></br>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Time sent</th>
              <th>Subject</th>
              <th>Reply Email</th>
              <th>Content</th>
              <th> </th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message._id}>
                <td>{formatDate(message.timestamp)}</td>
                <td>{message.subject}</td>
                <td>{message.email}</td>
                <td>
                <button
                    className="btn btn-danger btn-xs"
                    onClick={() => {
                        setDetailsModal(true)
                        setTicket(message)
                      }}
                  >
                    Details
                  </button>
                </td>
                <td>
                <button
                    className="btn btn-danger btn-xs hover:bg-red-400"
                    onClick={() => {
                        setMessageToDelete(message)
                        setCancelModal(true)
                      }}
                  >
                    Close
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {cancelModal && (
        <div className={styles.modal}>
          <div className={styles.modal_content}>
          <h2 className="text-lg font-bold text-primary text-center">
              Delete Message?
            </h2>
            <div className="text-center pb-5">Only delete if someone has made email contact with the customer</div>
            <button 
            className="btn btn-danger btn-xs hover:bg-green-500"
            onClick={() => setCancelModal(false)}
            >Cancel</button>
            <button 
            className="btn btn-danger btn-xs hover:bg-red-400 float-right"
            onClick={() => {
              if (messageToDelete !== null) {
              deleteMessage(messageToDelete._id);
            }
            setCancelModal(false)
            }
          }
            >Confirm</button>
          </div>
        </div>
      )}
        {detailsModal && ticket && (
        <div className={styles.modal}>
          <div className={styles.modal_content}>
          <h2 className="text-lg font-bold text-primary text-center">
              Message Details
            </h2>
            <div>{formatDate(ticket.timestamp)}</div>
            <table>
              <div className="font-bold">{ticket.subject}</div>
              <tr>
                <a >Reply email: {ticket.email}</a>
              </tr>
                <div className={styles.content}>{ticket.content}</div>
            </table>
            <button 
            className="btn btn-danger btn-xs"
            onClick={() => setDetailsModal(false)}
            >Close</button>
          </div>
        </div>
      )}
      </div>
    </>
  );
}
