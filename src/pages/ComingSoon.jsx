import BottomNav from "../components/BottomNav";
function ComingSoon({ title }) {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      <h2>{title}</h2>
      <p>Coming in Sprint 2 - Smija is building it!</p>
      <a href="/">← Back to Home</a>
      <BottomNav />
    </div>
  );
}
export default ComingSoon;