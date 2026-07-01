import { useEffect, useRef, useState } from "react";

/**
 * Props:
 *  - questionIndex: number  — which question this recorder is for
 *  - onRecordingReady: (index, blob) => void  — called when recording stops
 */
const InterviewRecorder = ({ questionIndex, onRecordingReady }) => {
  const videoRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");

  // Cleanup preview URL when component unmounts or question changes
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (recorderRef.current?.state === "recording") {
        recorderRef.current.stop();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIndex]);

  const requestMedia = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    streamRef.current = stream;
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
    return stream;
  };

  const startRecording = async () => {
    setError("");
    // Revoke old preview URL before starting fresh
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
    }

    try {
      const stream = streamRef.current || (await requestMedia());
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setPreviewUrl(url);
        // Pass the Blob (not URL) up so the parent can store it durably
        if (onRecordingReady) onRecordingReady(questionIndex, blob);
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      setError("Camera and microphone permission is required for HR interview recording.");
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Live camera */}
      <div className="flex-1">
        <p className="mb-2 text-sm font-semibold text-slate-300">Live camera</p>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="aspect-video w-full rounded-xl bg-black object-cover"
        />
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          type="button"
          className="button-primary flex-1"
          onClick={startRecording}
          disabled={isRecording}
        >
          {isRecording ? "● Recording..." : "Start Recording"}
        </button>
        <button
          type="button"
          className="button-secondary flex-1"
          onClick={stopRecording}
          disabled={!isRecording}
        >
          Stop
        </button>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      {/* Recorded preview */}
      <div>
        <p className="mb-2 text-sm font-semibold text-slate-300">Your recording</p>
        {previewUrl ? (
          <video controls className="aspect-video w-full rounded-xl bg-black" src={previewUrl} />
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-xl bg-black text-sm text-slate-400">
            No recording yet for this question.
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewRecorder;
