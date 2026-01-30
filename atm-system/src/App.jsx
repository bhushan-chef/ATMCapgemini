import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const MOCK_USER = {
  cardNumber: "123456781234",
  pin: "0000",
  balance: 5000,
  email: "bhushanzode26@gmail.com",
};

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ card: "", pin: "", amount: "" });
  const [balance, setBalance] = useState(MOCK_USER.balance);
  const [error, setError] = useState("");
  const [lastTransaction, setLastTransaction] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      formData.card === MOCK_USER.cardNumber &&
      formData.pin === MOCK_USER.pin
    ) {
      setStep(2);
      setError("");
    } else {
      setError("❌ Invalid Credentials");
    }
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);

    if (isNaN(amount) || amount <= 0) {
      setError("⚠️ Enter a valid amount");
    } else if (amount > balance) {
      setError("🚫 Insufficient Funds");
    } else {
      const newBalance = balance - amount;
      const txDetails = {
        id: Math.floor(Math.random() * 1000000),
        date: new Date().toLocaleString(),
        amount: amount,
        remaining: newBalance,
      };
      setBalance(newBalance);
      setLastTransaction(txDetails);
      setError("");
      sendEmail(amount, newBalance);
    }
  };

  const printReceipt = () => {
    const receiptWindow = window.open("", "PRINT", "height=600,width=400");
    receiptWindow.document.write(`
      <html>
        <body style="font-family: 'Courier New', monospace; padding: 40px; color: #333;">
          <div style="text-align: center; border: 2px solid #333; padding: 20px;">
            <h2 style="margin: 0;">Bhushan Bank</h2>
            <p>Official Transaction Receipt</p>
            <hr style="border: 1px dashed #333;"/>
            <div style="text-align: left; line-height: 1.8;">
                <p><b>DATE:</b> ${lastTransaction.date}</p>
                <p><b>TXN ID:</b> #TXN${lastTransaction.id}</p>
                <p><b>CARD NO:</b> **** **** **** ${MOCK_USER.cardNumber.slice(
                  -4
                )}</p>
                <p><b>TYPE:</b> CASH WITHDRAWAL</p>
                <hr style="border: 1px dashed #333;"/>
                <p style="font-size: 1.2em;"><b>AMOUNT DEBITED:</b> $${lastTransaction.amount.toFixed(
                  2
                )}</p>
                <p><b>AVAIL BALANCE:</b> $${lastTransaction.remaining.toFixed(
                  2
                )}</p>
            </div>
            <hr style="border: 1px dashed #333;"/>
            <p style="margin-top: 20px;">Keep this for your records.<br/>Thank you!</p>
          </div>
        </body>
      </html>
    `);
    receiptWindow.document.close();
    receiptWindow.print();
  };

  const sendEmail = (debited, remaining) => {
    const serviceID = "service_xtzf9ch";
    const templateID = "template_ta8avk9";
    const publicKey = "6eeKmJFSlctBL8I6r";

    const templateParams = {
      name:"bhushan",
      to_email: MOCK_USER.email,
      message: `Withdrawal of $${debited} successful. Balance: $${remaining}`,
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(() => console.log("Email Sent!"))
      .catch((err) => console.error("Email Error:", err));
  };

  return (
    <div style={styles.container}>
      <div style={styles.atmCard}>
        <div style={styles.chip}></div>
        <h2 style={styles.header}>Bhushan Bank</h2>

        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.contentWrapper}>
          {step === 1 ? (
            <form onSubmit={handleLogin} style={styles.form}>
              <input
                style={styles.input}
                placeholder="Card Number"
                maxLength="12"
                onChange={(e) =>
                  setFormData({ ...formData, card: e.target.value })
                }
              />
              <input
                type="password"
                style={styles.input}
                placeholder="PIN"
                maxLength="4"
                onChange={(e) =>
                  setFormData({ ...formData, pin: e.target.value })
                }
              />
              <button style={styles.button} type="submit">
                ACCESS ACCOUNT
              </button>
            </form>
          ) : (
            <div style={styles.form}>
              <p style={styles.balanceLabel}>Available Balance</p>
              <h1 style={styles.balanceAmount}>${balance.toLocaleString()}</h1>

              {!lastTransaction ? (
                <form onSubmit={handleWithdraw} style={styles.form}>
                  <input
                    type="number"
                    style={styles.input}
                    placeholder="Enter Amount ($)"
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                  />
                  <button style={styles.button} type="submit">
                    WITHDRAW CASH
                  </button>
                </form>
              ) : (
                <div style={styles.successBox}>
                  <p style={styles.successText}>✨ Transaction Successful</p>
                  <button onClick={printReceipt} style={styles.printBtn}>
                    📄 PRINT RECEIPT
                  </button>
                  <button
                    onClick={() => window.location.reload()}
                    style={styles.logoutBtn}
                  >
                    END SESSION
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center", // Horizontal Center
    alignItems: "center", // Vertical Center
    background: "white", // Dark Navy Background
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    margin: 0,
    overflow: "hidden",
  },
  atmCard: {
    background: "linear-gradient(145deg, #1e293b, #334155)",
    padding: "50px 40px",
    borderRadius: "30px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    width: "400px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    textAlign: "center",
    position: "relative",
  },
  chip: {
    width: "50px",
    height: "40px",
    background: "#fbbf24",
    borderRadius: "8px",
    marginBottom: "20px",
    marginLeft: "auto",
    marginRight: "auto",
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
    backgroundSize: "10px 10px",
  },
  header: {
    color: "#f8fafc",
    letterSpacing: "4px",
    fontSize: "24px",
    fontWeight: "800",
    margin: "0 0 40px 0",
    textTransform: "uppercase",
  },
  contentWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "12px",
    border: "1px solid #475569",
    background: "#1e293b",
    color: "#fff",
    fontSize: "18px",
    textAlign: "center",
    boxSizing: "border-box",
    transition: "border 0.3s ease",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "16px",
    background: "#fbbf24",
    color: "#000",
    border: "none",
    borderRadius: "12px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    transition: "transform 0.2s, background 0.3s",
    boxShadow: "0 4px 14px 0 rgba(251, 191, 36, 0.39)",
  },
  balanceLabel: {
    color: "#94a3b8",
    fontSize: "14px",
    marginBottom: "5px",
    textTransform: "uppercase",
  },
  balanceAmount: { color: "#2ecc71", fontSize: "42px", margin: "0 0 30px 0" },
  successBox: { width: "100%", marginTop: "10px" },
  successText: { color: "#f8fafc", marginBottom: "20px", fontWeight: "500" },
  printBtn: {
    width: "100%",
    padding: "14px",
    background: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    marginBottom: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  logoutBtn: {
    background: "transparent",
    color: "#94a3b8",
    border: "1px solid #475569",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  error: {
    color: "#f87171",
    background: "rgba(248, 113, 113, 0.1)",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "25px",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
  },
};

export default App;
