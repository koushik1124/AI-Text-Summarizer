const { useState } = React;

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError("Please enter some text first!");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      // ✅ FIX: Appended the correct endpoint '/summarize' to the base URL
      const response = await fetch("https://ai-text-summarizer-9786.onrender.com/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (data.error) {
        // If the backend returns an error (e.g., "Missing API Key")
        setError(data.error);
      } else {
        setSummary(data.summary);
      }
    } catch (err) {
      // Catch network-level errors (e.g., DNS failure, server unreachable)
      setError("Failed to connect to backend. Check if the service is running and the URL is correct.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl w-full bg-white shadow-lg rounded-xl p-8">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
        🧠 AI Text Summarizer
      </h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none h-40"
      />

      <button
        onClick={handleSummarize}
        disabled={loading}
        className={`mt-4 w-full py-3 rounded-lg font-semibold text-white ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700 transition"
        }`}
      >
        {loading ? "Summarizing..." : "Summarize Text"}
      </button>

      {error && (
        <p className="text-red-600 font-medium mt-4 text-center">{error}</p>
      )}

      {summary && (
        <div className="mt-6 p-4 border border-green-300 bg-green-50 rounded-lg">
          <h2 className="text-lg font-semibold text-green-700 mb-2">
            Summary:
          </h2>
          <p className="text-gray-800 whitespace-pre-line">{summary}</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);