import { useState, useEffect } from "react";
import VoiceButton from "./Components/VoiceButton";


const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

const speak = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
};

const recipeSteps = [
  "Boil water in a large pot.",
  "Add pasta and cook until al dente.",
  "Drain and rinse with cold water.",
  "Mix pasta with sauce and serve hot."
];

export default function App() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!recognition) {
      console.warn("Speech Recognition not supported.");
      return;
    }

    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      console.log("Heard:", transcript);

      if (transcript.includes("next")) {
        setStep(s => {
          const newStep = Math.min(recipeSteps.length - 1, s + 1);
          speak(recipeSteps[newStep]);
          return newStep;
        });
      } else if (transcript.includes("previous")) {
        setStep(s => {
          const newStep = Math.max(0, s - 1);
          speak(recipeSteps[newStep]);
          return newStep;
        });
      } else if (transcript.includes("repeat")) {
        speak(recipeSteps[step]);
      }
    };

    return () => recognition.stop();
  }, [step]);

  const handleStartListening = () => {
    if (recognition) {
      recognition.start();
      speak(recipeSteps[step]); // read current step
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Voice Cooking Assistant</h1>
      <p className="mb-4">Cook hands-free with voice commands!</p>
      <div className="bg-gray-100 p-4 rounded shadow mb-4">
        <p className="text-lg">{recipeSteps[step]}</p>
      </div>
      <VoiceButton onStart={handleStartListening} />
    </div>
  );
}
