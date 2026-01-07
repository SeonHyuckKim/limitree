import { useEffect, useState, useCallback } from "react";
import * as userApi from "../api/userApi";
import * as responseStatusCode from "../api/responseStatusCode";
import cogoToast from "cogo-toast";

export const useUser = () => {
  const [loginUser, setLoginUser] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * 로그인 상태 체크 (페이지 새로고침 시)
   */
  const loginCheck = useCallback(async () => {
    try {
      setLoading(true);
      const res = await userApi.userLoginCheck();

      if (res.status === responseStatusCode.LOGIN_CHECK_SUCCESS_USER) {
        setIsLogin(true);
        setLoginUser(res.data);
        console.log("asdasdasdasd",res.data.userId);
      } else {
        setIsLogin(false);
        setLoginUser(null);
      }
    } catch (err) {
      setError(err);
      setIsLogin(false);
      setLoginUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 로그인
   */
  const login = async ({ userId, password }) => {
    try {
      setLoading(true);
      const res = await userApi.userLoginAction({ userId, password });

      if (res.status === responseStatusCode.LOGIN_SUCCESS) {
        setIsLogin(true);
        setLoginUser(res.data);
        cogoToast.success("로그인 성공");
        return true;
      } else {
        cogoToast.warn(res.message || "로그인 실패");
        return false;
      }
    } catch (err) {
      setError(err);
      cogoToast.error("로그인 중 오류 발생");
      return false;
    } finally {
      setLoading(false);
    }
  };
  const userModifyAtion= async({ userId,password ,password2})=>{
     if(password ===""){
        cogoToast.error("비번을 입력하십시요.");
        return;
      }
      if(password2 ===""){
        cogoToast.error("비번확인을 입력하십시요.");
        return;
      }
      if(password !==password2){
        cogoToast.error("비밀번호와 비밀번호 확인은 일치하여야합니다.");
        return;
      }
      const requestBody = {
        userId,
        password
      };
      try{
      setLoading(true);
      const responseJsonObject = await userApi.userModifyAction(requestBody);
      console.log(responseJsonObject)
      if (responseJsonObject.status === responseStatusCode.UPDATE_USER) {
        setIsLogin(true);
        setLoginUser(responseJsonObject.data);
        cogoToast.success("비밀번호 변경 성공");
        return true;
      } else {
        cogoToast.warn(responseJsonObject.message || "비밀번호 변경 실패");
        return false;
      }
      }
      catch(err){
        setError(err);
        cogoToast.error("비밀번호 변경 중 오류 발생");
        return false;
      }finally {
      setLoading(false);
      }
  };

  const userWriteAtion= async({userId, password ,password2,name,email})=>{
      if(userId ===""){
        cogoToast.error("아이디를 입력하십시요.");
        return;
      }
      if(password ===""){
        cogoToast.error("비번을 입력하십시요.");
        return;
      }
      if(password2 ===""){
        cogoToast.error("비번확인을 입력하십시요.");
        return;
      }
      if(name ===""){
        cogoToast.error("이름을 입력하십시요.");
        return;
      }
      if(email ===""){
        cogoToast.error("메일을 입력하십시요.");
        return;
      }
      if(password !==password2){
        cogoToast.error("비밀번호와 비밀번호 확인은 일치하여야합니다.");
        return;
      }
      const requestBody = {
      userId,
      password,
      name,
      email,
      };
      try{
      setLoading(true);
      const responseJsonObject = await userApi.userWriteAction(requestBody);
      console.log(responseJsonObject)
      if (responseJsonObject.status === responseStatusCode.CREATED_USER) {
        setIsLogin(true);
        setLoginUser(responseJsonObject.data);
        cogoToast.success("회원가입 성공");
        return true;
      } else {
        cogoToast.warn(responseJsonObject.message || "회원가입 실패");
        return false;
      }
      }
      catch(err){
        setError(err);
        cogoToast.error("회원가입 중 오류 발생");
        return false;
      }finally {
      setLoading(false);
      }
      };

  /**
   * 로그아웃
   */
  const logout = async () => {
    try {
      setLoading(true);
      const res = await userApi.userLogoutAction();

      if (res.status === responseStatusCode.LOGOUT_USER) {
        setIsLogin(false);
        setLoginUser(null);
        cogoToast.info("로그아웃 되었습니다");
      }
    } catch (err) {
      setError(err);
      cogoToast.error("로그아웃 실패");
    } finally {
      setLoading(false);
    }
  };

  /**
   * 최초 마운트 시 로그인 체크
   */
  useEffect(() => {
    loginCheck();
  }, [loginCheck]);

  return {
    isLogin,
    loginUser,
    loading,
    error,
    login,
    logout,
    loginCheck,
    userWriteAtion,
    userModifyAtion
  };
};
