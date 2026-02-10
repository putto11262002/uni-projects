import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "./utils/api";
import styles from "./BrushDetails.module.css";
import Loader from "./components/Loader";
import Textarea from "./components/Textarea";
import Input from "./components/Input";
import {
    NotificationStatus,
    useNotification,
  } from "./contexts/notification-context";

function Contact() {
    const { addNotification } = useNotification();
    const [message, setMessage] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");

    const [submitStatus, setSubmitStatus] = useState("idle"); // "idle", "submitting", "success", "error"

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!message.trim()) {
            // Prevent empty message submissions
            alert("Please enter a message.");
            return;
        }
        if (!email.trim()) {
            // Prevent empty message submissions
            alert("Please enter an email.");
            return;
        }

        setSubmitStatus("submitting");
        if(isValidEmail(email)){
            try {
                await api.post("/messages", { message, email, subject });
                setSubmitStatus("success");
                setMessage(""); // Clear the textarea
                setEmail(""); // Clear email input
                setSubject(""); // Clear subject input
            } catch (error) {
                setSubmitStatus("error");
                console.error("Error sending message:", error);
            }
        }else{
            setSubmitStatus("error");
            addNotification({
                message: "Invalid Email",
                status: NotificationStatus.ERROR,
        });

    };
    function isValidEmail(email: string): boolean {
        // This regex pattern checks for most standard email formats
        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        return regex.test(email);
    }
}
    return (
        <div className="max-w-lg w-full mx-auto mt-20 border rounded-lg pb-2">
            <h1 className="text-lg font-bold text-primary text-center pt-5">
                Send us a message
            </h1>

            {submitStatus === "success" && (
                <div className="text-green-600 text-center">Message sent successfully!</div>
            )}

            {submitStatus === "error" && (
                <div className="text-red-600 text-center">Error sending message. Please try again.</div>
            )}
            <div className="text-center">You can expect to hear from one of our staff within 24 hours!</div>
            <form onSubmit={handleSubmit}>
            <div className="col-span-1 pl-5 pr-5">
                    <Input
                        label="Email"
                        value={email}
                        onChange={(e) => {
                                setEmail(e.target.value)}
                        }
                    />
                    </div>
                <div className="col-span-2 pl-5 pr-5">
                <Input
                    label="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />
                </div>
                <div className="col-span-2 pl-5 pr-5">
                    <Textarea
                        label="Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>
                <div className="text-center mt-4">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={submitStatus === "submitting"}
                    >
                        {submitStatus === "submitting" ? "Sending..." : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Contact;