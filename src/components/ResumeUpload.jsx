import { useState } from "react";
import { analyzeResume } from "../services/resumeApi";

function ResumeUpload({ setResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(e) {
    setFile(e.target.files[0]);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!file) {
      setError("Please select a PDF resume.");
      return;
    }

    setLoading(true);

    try {
      const data = await analyzeResume(file);

      setResult(data);
    } catch {
      setError("Failed to analyze resume.");
    }

    setLoading(false);
  }

  return (
    <div className="upload-container">
      <form onSubmit={handleSubmit}>

        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
        />

        {file && (
          <p>
            Selected: {file.name}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

      </form>
    </div>
  );
}

export default ResumeUpload;
