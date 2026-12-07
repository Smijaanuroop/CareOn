function TopBar({ title }) {
  return (
    <div style={{ background: "#0B4F6C", color: "white", padding: "15px", textAlign: "center", fontWeight: "bold", fontSize: "20px", position: "sticky", top: 0, zIndex: 100 }}>
      {title || "CareOn 💙"}
    </div>
  );
}
export default TopBar;