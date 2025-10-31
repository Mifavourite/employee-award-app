// src/App.jsx

function App() {
  // Inner Component - EmployeeAward
  function EmployeeAward({ name, years }) {
    // Logic to determine if employee qualifies
    const message =
      years >= 5
        ? "Eligible for Long Service Award 🎉"
        : "Not Eligible";

    // Render the employee info
    return (
      <div style={styles.card}>
        <h2>{name}</h2>
        <p>Years of Service: {years}</p>
        <p>{message}</p>
      </div>
    );
  }

  // App component rendering multiple EmployeeAward components
  return (
    <div style={styles.container}>
      <h1>🏆 Employee Awards 🏆</h1>
      <EmployeeAward name="Alice Tan" years={2} />
      <EmployeeAward name="Ben Wong" years={6} />
      <EmployeeAward name="Chloe Lim" years={10} />
      <EmployeeAward name="Daniel Lee" years={4} />
    </div>
  );
}

// Inline styles for quick design
const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginTop: "50px",
  },
  card: {
    border: "2px solid gold",
    borderRadius: "10px",
    padding: "20px",
    margin: "15px auto",
    width: "300px",
    backgroundColor: "#f8f9fa",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
};

export default App;
