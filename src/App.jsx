import React, { useState } from "react";
import { explainTopic } from "./services/api";

function App() {
  const [topic, setTopic] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    if (!topic) return;

    try {
      setLoading(true);
      const res = await explainTopic({ topic });
      setResponse(res.data.message);
    } catch (err) {
      console.log(err);
      setResponse("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">
        Ankit Explainify 🧠
      </h1>

      <input
        type="text"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter topic..."
        className="p-3 rounded text-black w-80 mb-4"
      />

      <button
        onClick={handleExplain}
        className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600"
      >
        Explain
      </button>

      {loading && <p className="mt-4">Thinking...</p>}

      {response && (
        <div className="mt-6 bg-gray-800 p-4 rounded w-96 text-center">
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default App;