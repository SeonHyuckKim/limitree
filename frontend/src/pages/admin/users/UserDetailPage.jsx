import { useParams, useNavigate } from "react-router-dom";

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ 나중에 API 붙이면 여기서 user state 받아서 표시하면 됨
  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 16 }}>회원 상세</h2>

      <div style={{ marginBottom: 12 }}>
        <b>회원 ID:</b> {id}
      </div>

      <button onClick={() => navigate(-1)}>목록으로</button>
    </div>
  );
}
