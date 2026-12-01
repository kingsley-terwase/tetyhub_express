/** Padding + width for dashboard-style pages rendered inside the public layout. */
export default function PublicPage({ children }) {
  return <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 20px 64px" }}>{children}</div>;
}
