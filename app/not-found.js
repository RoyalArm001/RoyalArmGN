export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", background: "#061416", color: "#e8f8f5" }}>
      <div style={{ textAlign: "center", padding: 24 }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 28 }}>404</h1>
        <p style={{ margin: "0 0 16px", opacity: 0.78 }}>Էջը չի գտնվել։</p>
        <a href="/login" style={{ color: "#87e8c2" }}>Վերադառնալ մուտք</a>
      </div>
    </main>
  );
}
