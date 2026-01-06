// Start coding here

function Button({ type }) {
  const styles = {
    primary: {
      backgroundColor: "#074EE8",
      color: "white",
      padding: "20px 60px",
      border: "none",
      borderRadius: "5px",
      fontSize: "16px",
      cursor: "pointer",
    },
    secondary: {
      backgroundColor: "#07A4E8",
      color: "white",
      padding: "20px 60px",
      border: "none",
      borderRadius: "5px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };
  
  return (
    <div style={{display: "flex", flexDirection: "column", marginBottom: "20px"}}>
      <button style={styles[type]}>Large</button>
    </div>
  );
}

export default Button;
