import axiosClient from "../utils/Interceptor";
import { LOGIN } from "../utils/api";

export const loginUser = async (username, password) => {
  try {
    const res = await axiosClient.post(LOGIN, { username, password });
    const responseData = res.data?.data;
    const token = responseData?.access_token;

    if (token) {
      localStorage.setItem("authToken", token);
      localStorage.setItem("user_role", responseData.user_role);
      localStorage.setItem("user_id", responseData.userid);
      localStorage.setItem("user_name", responseData.name);
      localStorage.setItem("user_cemetry", responseData.user_cemetry);
      // localStorage.setItem("user_phone", responseData.phone);
    } else {
      console.warn("No access token found in response");
    }

    return res.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};



// ** User Credentials

// 1) Admin
// userID: - usera1324
// userPass: - usera#1324

// 2) Vaikunth Manager - Releaser
// userID: - user1234
// userPass: - user#4005 

// 3) Booker
// userID: - user1625
// userPass: - user#1625

// 4 ) Releaser
// userID: - cman1830
// userPass: - cman#1830


// 5 ) Releaser
// userID: - supadmin112233
// userPass: - supadmin#112233

// 6 ) Releaser
// userID: - camany1234
// userPass: - camany#1234

// supadmin112233
// supadmin#112233

