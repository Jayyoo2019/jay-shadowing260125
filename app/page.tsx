"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [script, setScript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("shadowScript");
    if (saved) setScript(saved);
  }, []);

  const handleAnalyze = () => {
    const dummy = `"I saw a squirrel fall off a cliff once"
[아이 소어] [어 스궈럴] [폴러브 어 클리프] [원스]

(내가 한 번은 다람쥐가 절벽에서 떨어지는 걸 봤는데)`;

    setScript(dummy);
    localStorage.setItem("shadowScript", dummy);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // iOS Safari 호환용
      const mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/mp4" });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/mp4" });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert(
        "마이크를 찾을 수 없거나 권한이 거부됨. Safari 설정에서 마이크 허용 확인 필요"
      );
      console.error(err);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black px-6">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-center">
          Jay's Shadowing Trainer
        </h1>

        <input
          type="text"
          placeholder="YouTube Shorts 링크 붙여넣기"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full h-12 rounded-full border border-black/10 px-5 text-sm dark:border-white/20 dark:bg-black"
        />

        <button
          onClick={handleAnalyze}
          className="flex h-12 w-full items-center justify-center rounded-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black"
        >
          분석하기
        </button>

        {script && (
          <div className="w-full rounded-2xl border border-black/10 p-6 text-sm whitespace-pre-line dark:border-white/20">
            {script}
          </div>
        )}

        <div className="flex gap-4">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="px-6 py-3 rounded-full bg-red-500 text-white"
            >
              🎙 녹음 시작
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="px-6 py-3 rounded-full bg-gray-700 text-white"
            >
              ⏹ 녹음 정지
            </button>
          )}
        </div>

        {audioURL && (
          <audio controls src={audioURL} className="w-full mt-2" />
        )}
      </main>
    </div>
  );
}
