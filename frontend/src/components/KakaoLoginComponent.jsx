import { Link } from "react-router-dom";
import { getKakaoLoginLink } from "../api/kakaoApi";


const KakaoLoginComponent = () => {

    const link = getKakaoLoginLink()

    return (
        <Link to={link}>kakao</Link>

    )
}

export default KakaoLoginComponent;
