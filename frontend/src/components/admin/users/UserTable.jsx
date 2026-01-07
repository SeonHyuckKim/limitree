export default function UserTable({ users, loading, onClickDetail }) {
  if (loading) return <div style={{ marginTop: 16 }}>로딩 중...</div>;

  const pill = (bg, color) => ({
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 1,
    background: bg,
    color,
  });

  const roleBadge = (role) => {
    if (role === "ADMIN") {
      return <span style={pill("#111", "#fff")}>ADMIN</span>;
    }
    return <span style={pill("#f2f2f2", "#111")}>USER</span>;
  };

  const statusBadge = (status) => {
    if (status === "ACTIVE") {
      return <span style={pill("#e9f8ef", "#137333")}>ACTIVE</span>;
    }
    if (status === "SUSPENDED") {
      return <span style={pill("#fdeaea", "#b31412")}>SUSPENDED</span>;
    }
    return <span style={pill("#f2f2f2", "#111")}>{status}</span>;
  };

  return (
    <div style={{ marginTop: 16, overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["ID", "이름", "이메일", "연락처", "권한", "상태", "가입일", "관리"].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    textAlign: "left",
                    borderBottom: "1px solid #ddd",
                    padding: 10,
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ padding: 16 }}>
                결과가 없습니다.
              </td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id}>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {u.id}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {u.name}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {u.email}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {u.phone}
                </td>

                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {roleBadge(u.role)}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {statusBadge(u.status)}
                </td>

                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  {u.createdAt}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f0f0f0" }}>
                  <button onClick={() => onClickDetail(u)}>상세</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
