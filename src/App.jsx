import { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import ScoreCard from "./components/ScoreCard";
import Skills from "./components/Skills";
import Suggestions from "./components/Suggestions";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app">
      <h1>AI Resume Analyzer</h1>

      <p className="subtitle">
        Upload your resume and get AI-powered feedback
      </p>

      <ResumeUpload setResult={setResult} />

      {result && (
        <div className="result">
          <ScoreCard score={result.score} />

          <Skills skills={result.skills} />

          <Suggestions
            suggestions={result.suggestions}
          />
        </div>
      )}
    </div>
  );
}

export default App;
