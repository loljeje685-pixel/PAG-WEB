import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="content">
        <h1>Bienvenido a mi página web 🚀</h1>
        <p>Esta es la plantilla inicial con React + Bootstrap.</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;
