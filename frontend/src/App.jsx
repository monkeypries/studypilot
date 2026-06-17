import { useState } from "react";
import "./App.css";

const sampleNotes = `Photosynthesis is the process by which green plants use sunlight, carbon dioxide, and water to create food. Chlorophyll in the leaves absorbs sunlight. This process produces glucose and releases oxygen.`;

function App() {
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);

  const resetResults = () => {
    setSummary("");
    setQuiz([]);
  };

  const handleUseExample = () => {
    setMode("text");
    setPdfFile(null);
    setText(sampleNotes);
    resetResults();
  };

  const handleClear = () => {
    setText("");
    setPdfFile(null);
    resetResults();
  };

  const handleAnalyzeText = async () => {
    if (!text.trim()) {
      alert("Please paste some notes first.");
      return;
    }

    setLoading(true);
    resetResults();

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      const data = await res.json();
      setSummary(data.summary || "No summary returned.");
      setQuiz(Array.isArray(data.quiz) ? data.quiz : []);
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzePdf = async () => {
    if (!pdfFile) {
      alert("Please upload a PDF first.");
      return;
    }

    setLoading(true);
    resetResults();

    try {
      const formData = new FormData();
      formData.append("file", pdfFile);

      const res = await fetch("http://127.0.0.1:8000/analyze-pdf", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      setSummary(data.summary || "No summary returned.");
      setQuiz(Array.isArray(data.quiz) ? data.quiz : []);
    } catch (error) {
      console.error(error);
      alert("Failed to upload PDF.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = async () => {
    if (!summary) return;

    try {
      await navigator.clipboard.writeText(summary);
      alert("Summary copied.");
    } catch (error) {
      console.error(error);
      alert("Could not copy summary.");
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-row">
          <div className="hero-copy">
            <h1>StudyPilot</h1>
            <p className="subtitle">
              Turn class notes and PDFs into concise summaries and revision questions.
            </p>
          </div>

          <span className="badge">AI Study Assistant</span>
        </div>
      </header>

      <section className="card main-card">
        <div className="card-top">
          <div>
            <p className="eyebrow">Workspace</p>
            <h2>Analyze study material</h2>
          </div>

          <div className="top-actions">
            <button className="secondary-btn" onClick={handleUseExample} type="button">
              Use Example
            </button>
            <button className="ghost-btn" onClick={handleClear} type="button">
              Clear
            </button>
          </div>
        </div>

        <div className="segmented-control">
          <button
            className={mode === "text" ? "segment active" : "segment"}
            onClick={() => setMode("text")}
            type="button"
          >
            Paste Notes
          </button>
          <button
            className={mode === "pdf" ? "segment active" : "segment"}
            onClick={() => setMode("pdf")}
            type="button"
          >
            Upload PDF
          </button>
        </div>

        <div className="workspace-panel">
          {mode === "text" ? (
            <>
              <label className="label">Notes input</label>
              <textarea
                rows="8"
                placeholder="Paste your class, chapter, or revision notes here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="panel-footer">
                <p className="hint">Best for lecture notes, chapter summaries, and raw revision material.</p>
                <button className="primary-btn" onClick={handleAnalyzeText} disabled={loading}>
                  {loading ? "Analyzing..." : "Analyze Notes"}
                </button>
              </div>
            </>
          ) : (
            <>
              <label className="label">PDF input</label>
              <div className="upload-box">
                <div className="upload-icon">PDF</div>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setPdfFile(e.target.files[0] || null)}
                />
                <p className="upload-text">
                  {pdfFile
                    ? pdfFile.name
                    : "Choose a text-based PDF to extract notes and generate a summary."}
                </p>
              </div>
              <div className="panel-footer">
                <p className="hint">Works best for text-based PDFs, not scanned image PDFs.</p>
                <button className="primary-btn" onClick={handleAnalyzePdf} disabled={loading}>
                  {loading ? "Analyzing..." : "Analyze PDF"}
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {loading && (
        <section className="card loading-card">
          <div className="loader"></div>
          <div>
            <h3>Processing your content</h3>
            <p className="muted-text">Generating summary and quiz questions...</p>
          </div>
        </section>
      )}

      {!loading && (summary || quiz.length > 0) && (
        <section className="results-grid">
          <div className="card result-card">
            <div className="result-head">
              <div>
                <p className="eyebrow">Summary</p>
                <h3>Quick understanding</h3>
              </div>
              <button className="ghost-btn small-btn" onClick={handleCopySummary} type="button">
                Copy
              </button>
            </div>
            <p className="result-text">{summary}</p>
          </div>

          <div className="card result-card">
            <div className="result-head">
              <div>
                <p className="eyebrow">Quiz</p>
                <h3>Revision questions</h3>
              </div>
            </div>
            <ol className="quiz-list">
              {quiz.map((q, index) => (
                <li key={index}>{q}</li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <footer className="footer">
        <div className="footer-row">
          <p>© 2026 StudyPilot. All rights reserved.</p>
          <span className="credit">Developed by Ankur Tripathi</span>
        </div>
      </footer>
    </div>
  );
}

export default App;