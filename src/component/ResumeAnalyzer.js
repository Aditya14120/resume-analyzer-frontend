import React, { useState } from "react";
import axios from "axios";

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a resume file first!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file); // ✅ must match backend @RequestParam("resume")

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const res = await axios.post(
        "http://localhost:8080/api/resume/analyze", // ✅ backend endpoint
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(res.data);
    } catch (err) {
      setError("❌ Error analyzing resume. Please check if backend is running.");
      console.error("Frontend error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>AI Resume Analyzer</h1>

      <form onSubmit={handleSubmit}>
        <input type="file" accept=".pdf,.docx" onChange={handleFileChange} />
        <button type="submit">Analyze Resume</button>
      </form>

      {loading && <p>⏳ Analyzing your resume...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div className="result">
          <h2>Analysis Result</h2>
          <p><strong>Score:</strong> {result.score}</p>

          <h3>Suggestions</h3>
          <ul>
            {Array.isArray(result.suggestions) && result.suggestions.length > 0 ? (
              result.suggestions.map((s, idx) => <li key={idx}>{s}</li>)
            ) : (
              <li>No suggestions available</li>
            )}
          </ul>

          <blockquote><em>{result.quote}</em></blockquote>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
