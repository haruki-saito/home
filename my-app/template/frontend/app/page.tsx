"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/hello")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("エラー発生"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Next.js + Spring Boot</h1>
      <p>APIからのメッセージ👇</p>
      <h2>{message}</h2>
    </div>
  );
}