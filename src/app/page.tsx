"use client";

import { useGlobalContext } from "../context/GlobalContext";

export default function Home() {
  const { state, dispatch } = useGlobalContext();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Phase 1: Global State Demo</h1>

      <p className="text-lg">Count: {state.count}</p>

      <div className="flex gap-4">
        <button
          onClick={() => dispatch({ type: "INCREMENT" })}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment
        </button>

        <button
          onClick={() => dispatch({ type: "DECREMENT" })}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Decrement
        </button>
      </div>
    </main>
  );
}