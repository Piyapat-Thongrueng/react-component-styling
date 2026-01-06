// Start coding here

function Alert({ type, text }) {
  const baseStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "20px 25px",
    borderRadius: "15px",
    margin: "20px 0",
    fontSize: "18px",
    fontWeight: "600",
    color: "#4a4a4a",
  };

  const iconStyle = {
    fontSize: "32px",
    fontWeight: "bold",
  };

  const typeStyles = {
    error: {
      backgroundColor: "#ffcdd2",
      iconColor: "#c62828",
      icon: "😞",
    },
    warning: {
      backgroundColor: "#ffe0b2",
      iconColor: "#ef6c00",
      icon: "⚠️",
    },
    info: {
      backgroundColor: "#fff9c4",
      iconColor: "#f57f17",
      icon: "❗",
    },
    success: {
      backgroundColor: "#c8e6c9",
      iconColor: "#2e7d32",
      icon: "✅",
    },
  };

  const currentStyle = typeStyles[type];
  const alertStyle = {
    ...baseStyle,
    backgroundColor: currentStyle.backgroundColor,
    width: "100%",
    Width: "1200px",
  };
  return (
    <div>
      <div style={alertStyle}>
        <span style={{ ...iconStyle, color: currentStyle.iconColor }}>
          {currentStyle.icon}
        </span>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default Alert;
