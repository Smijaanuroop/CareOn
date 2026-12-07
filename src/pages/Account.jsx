function Account() {
  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <h2>My Account 👤</h2>
      <div style={{ background: "#E8F4F8", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
        <div style={{ fontSize: "50px" }}>👩</div>
        <h3>Smija</h3>
        <p>smija@gmail.com</p>
        <p>Kerala, India</p>
      </div>
      <div style={{ marginTop: "20px" }}>
        <p style={{ borderBottom: "1px solid #ddd", padding: "12px 0" }}>📋 My Profile</p>
        <p style={{ borderBottom: "1px solid #ddd", padding: "12px 0" }}>💳 Payment Methods</p>
        <p style={{ borderBottom: "1px solid #ddd", padding: "12px 0" }}>⚙️ Settings</p>
        <p style={{ borderBottom: "1px solid #ddd", padding: "12px 0" }}>❓ Help & Support</p>
      </div>
    </div>
  );
}
export default Account;