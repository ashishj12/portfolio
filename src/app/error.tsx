"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="blockSection">
      <h1 className="statusTitle">The portfolio couldn’t load.</h1>
      <button className="btn primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
