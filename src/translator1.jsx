import React, { useState } from "react";
import languageList from "./language.json";
import "./index.css";

export default function Translator1() {
  const [inputFormat, setInputFormat] = useState("en");
  const [outputFormat, setOutputFormat] = useState("hi");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReverseLanguage = () => {
    const temp = inputFormat;
    setInputFormat(outputFormat);
    setOutputFormat(temp);
    setInputText("");
    setTranslatedText("");
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      alert("Please enter text to translate");
      return;
    }

    setLoading(true);
    setTranslatedText("");

    try {
      const response = await fetch(
        "https://api.langbly.com/language/translate/v2",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-API-Key": "Pk9DhwMu4EsiKj7r21ZEgb",
          },
          body: JSON.stringify({
            q: inputText,
            target: outputFormat,
            source: inputFormat // optional, API can auto-detect if omitted
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Translation failed");
      }

      const data = await response.json();
      setTranslatedText(
        data.data.translations[0].translatedText || "No translation available"
      );
    } catch (error) {
      console.error(error);
      alert("Translation error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="translator-container">
      {/* Language Selection */}
      <div className="row">
        <select value={inputFormat} onChange={(e) => setInputFormat(e.target.value)}>
          {Object.keys(languageList).map((key) => (
            <option key={key} value={key}>
              {languageList[key].name}
            </option>
          ))}
        </select>

        <button onClick={handleReverseLanguage}>🔄</button>

        <select value={outputFormat} onChange={(e) => setOutputFormat(e.target.value)}>
          {Object.keys(languageList).map((key) => (
            <option key={key} value={key}>
              {languageList[key].name}
            </option>
          ))}
        </select>
      </div>

      {/* Input / Output */}
      <div className="row">
        <textarea
          value={inputText}
          placeholder="Enter text here..."
          onChange={(e) => setInputText(e.target.value)}
        />
        <div className="output-text">
          {translatedText || "Translation will appear here"}
        </div>
      </div>

      {/* Translate Button */}
      <div className="row">
        <button onClick={handleTranslate} disabled={loading}>
          {loading ? "Translating..." : "Translate"}
        </button>
      </div>
    </div>
  );
}