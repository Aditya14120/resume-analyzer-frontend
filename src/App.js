import React, { useState, useEffect, useRef } from "react";
import "./Style.css";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const uploadRef = useRef(null);

  useEffect(() => {
    if (window.ScrollReveal) {
      const sr = window.ScrollReveal();
      sr.reveal('.fade-in', { 
        distance: '50px',
        origin: 'bottom',
        duration: 1000,
        reset: false 
      });
    }
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a resume file!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://localhost:8080/api/resume/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Error analyzing resume. Please ensure backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const scrollToUpload = () => {
    uploadRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Welcome Section */}
      <section className="welcome scroll ">
        <h1>Optimize your Resume with AI</h1>
        <button onClick={scrollToUpload}>Analyze Resume</button>
      </section>

      {/* Middle Section */}
      <section className="reasons scroll ">
        <h2>5 Reasons Why a Great Resume Matters</h2>
        <div className="boxes">
          <div className="box">
            <h3>1. First Impressions Matter</h3>
            <p>Recruiters often spend just a few seconds reviewing each resume before deciding whether to read further. It's crucial to present your skills, experience, and achievements clearly and effectively from the very first glance, ensuring your resume stands out and makes a lasting impression.</p>
          </div>
          <div className="box">
            <h3>2. Showcase Your Skills</h3>
            <p>Clearly showcase your skills and experience so recruiters can quickly see your strengths and understand why you're the right fit for the role.</p>
          </div>
          <div className="box">
            <h3>3. Tailor to the Job</h3>
            <p>Tailor your resume to align with the specific job you're applying for, emphasizing the skills and experiences that best meet the role's requirements.</p>
          </div>
          <div className="box">
            <h3>4. Be Clear and Concise</h3>
            <p>Use a clean, easy-to-read format and include only relevant information so recruiters can quickly understand your qualifications and stay focused on what matters most.</p>
          </div>
          <div className="box">
            <h3>5. Proofread Carefully</h3>
            <p>Carefully proofread your resume to eliminate typos and grammatical mistakes, ensuring it reflects your attention to detail and professionalism.</p>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="upload scroll " ref={uploadRef}>
        <h2>Upload Your Resume</h2>
        <form onSubmit={handleSubmit}>
          <input type="file" accept=".pdf,.docx" onChange={handleFileChange} />
          <button type="submit">Analyze Resume</button>
        </form>

        {loading && <div id="loading">Analyzing resume, please wait...</div>}

        {result && (
  <div id="result">
    <h2>Analysis Result</h2>
    <p id="score">Score: {result.score}</p>

    <h3>Top 3 Improvements</h3>
    <ul id="suggestions">
      {(result.top3Improvements || []).map((s, index) => (
        <li key={index}>{s}</li>
      ))}
    </ul>

    <h3>Suggestions to Stand Out</h3>
    <ul id="suggestions">
      {(result.suggestionsToStandOut || []).map((s, index) => (
        <li key={index}>{s}</li>
      ))}
    </ul>

    <p id="quote">{result.quote}</p>
  </div>
)}

      </section>
    </div>
  );
}

export default App;
