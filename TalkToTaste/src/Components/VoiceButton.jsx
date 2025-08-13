export default function VoiceButton({ onStart }) {
  return (
    <button
      onClick={onStart}
      className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white text-lg font-medium rounded-xl transition duration-200"
    >
      🎙 Start Listening
    </button>
  );
}
