import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();

        // ✅ Validation
        if (!email || !password) {
            alert("Email and password are required");
            return;
        }

        console.log("Sending data:", { email, password });

        try {
            setLoading(true);

            const response = await axios.post(
                "http://127.0.0.1:8000/api/accounts/forgot-password/",
                {
                    email: email,
                    password: password,
                }
            );

            console.log("SUCCESS:", response.data);

            alert(response.data.message || "Password reset successful");

            // ✅ Clear fields
            setEmail("");
            setPassword("");

            // ✅ Redirect
            navigate("/login");

        } catch (err) {
            console.error("FULL ERROR:", err.response || err);

            if (err.response && err.response.data) {
                alert(err.response.data.error || "Something went wrong");
            } else {
                alert("Server not reachable");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <style>
                {`
                @keyframes gradientBG {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animated-bg {
                    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
                    background-size: 400% 400%;
                    animation: gradientBG 15s ease infinite;
                }
                input:focus {
                    border-color: #000 !important;
                    box-shadow: 0 0 0 2px rgba(0,0,0,0.05);
                }
                `}
            </style>

            <div className="animated-bg" style={styles.backgroundLayer}>
                <div style={styles.container}>
                    <div style={styles.header}>
                        <h2 style={styles.title}>Reset Password</h2>
                        <p style={styles.subtitle}>
                            Enter your details to secure your account.
                        </p>
                    </div>

                    <form onSubmit={handleReset} style={styles.form}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            required
                        />

                        <label style={styles.label}>New Password</label>
                        <input
                            type="password"
                            placeholder="Create a strong password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            required
                        />

                        <button
                            type="submit"
                            style={styles.button}
                            disabled={loading}
                            onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                    </form>

                    <div style={styles.footer}>
                        <p style={styles.footerText}>
                            Remember your password?{" "}
                            <span
                                onClick={() => navigate("/login")}
                                style={styles.link}
                            >
                                Back to login
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    pageWrapper: {
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
    },
    backgroundLayer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
    },
    container: {
        width: "90%",
        maxWidth: "420px",
        padding: "50px 40px",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        textAlign: "left",
    },
    header: {
        marginBottom: "35px",
        textAlign: "center",
    },
    title: {
        fontSize: "28px",
        fontWeight: "800",
        letterSpacing: "-0.5px",
        margin: "0 0 10px 0",
        color: "#1a1a1a",
    },
    subtitle: {
        fontSize: "15px",
        color: "#666",
        margin: 0,
    },
    form: {
        display: "flex",
        flexDirection: "column",
    },
    label: {
        fontSize: "12px",
        fontWeight: "700",
        marginBottom: "8px",
        color: "#333",
        textTransform: "uppercase",
        letterSpacing: "1px",
    },
    input: {
        marginBottom: "20px",
        padding: "14px 16px",
        fontSize: "16px",
        border: "1px solid #e1e1e1",
        borderRadius: "10px",
        outline: "none",
        transition: "all 0.3s ease",
        backgroundColor: "#fff",
    },
    button: {
        marginTop: "15px",
        padding: "16px",
        backgroundColor: "#000",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "600",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    },
    footer: {
        marginTop: "30px",
        textAlign: "center",
    },
    footerText: {
        fontSize: "14px",
        color: "#555",
    },
    link: {
        color: "#000",
        fontWeight: "700",
        cursor: "pointer",
        marginLeft: "5px",
        borderBottom: "2px solid #000",
    }
};

export default ForgotPassword;