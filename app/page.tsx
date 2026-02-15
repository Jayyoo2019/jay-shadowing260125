"use client";

import { useState } from "react";

export default function Home() {
  const [link, setLink] = useState("");
  const [script, setScript] = useState("");
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);

  let mediaRecorder: MediaRecorder;
  let audioChunks: BlobPart[] = [];

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: "audio/wav" });
      setAudioURL(URL.createObjectURL(blob));
    };

    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorder.stop();
    setRecording(false);
  };

  const handleFetchScript = () => {
    // 나중에 API 연동 → 지금은 테스트용
    setScript(
      `"I saw a squirrel fall off a cliff once"\n[아이소어] [스꺼-럴] [풜-러-풔] [클리-풘스]\n(내가 한번은 다람쥐가 절벽에서 떨어지는 걸 봤는데)`
    );
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
      <h1 className="text-3xl font-bold">Jay Shadowing</h1>

      <input
        type="text"
        placeholder="유튜브 쇼츠 링크 입력"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        className="border p-2 w-full max-w-md rounded"
      />
      <button
        onClick={handleFetchScript}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        스크립트 가져오기
      </button>

      {script && (
        <div className="border p-4 w-full max-w-md whitespace-pre-wrap">
          {script}
        </div>
      )}

      <div className="flex gap-2 mt-4">
        {!recording && (
          <button
            onClick={startRecording}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            녹음 시작
          </button>
        )}
        {recording && (
          <button
            onClick={stopRecording}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            녹음 중지
          </button>
        )}
      </div>

      {audioURL && (
        <audio controls src={audioURL} className="mt-4"></audio>
      )}
    </main>
  );
}
