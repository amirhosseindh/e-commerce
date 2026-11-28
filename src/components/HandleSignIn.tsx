type User = {
  name: string;
  email: string;
  password: string;
};

type SignInResult = {
  success: boolean;
  message: string;
  userNotFound: boolean;
};

const HandleSignIn = (email: string, password: string): SignInResult => {
  const users: User[] = JSON.parse(localStorage.getItem("users") ?? "[]");

  const user = users.find((user) => user.email === email);

  if (!user) {
    return {
      success: false,
      message: "This email does not exist. Please sign up.",
      userNotFound: true,
    };
  }

  if (user.password !== password) {
    return {
      success: false,
      message: "Password is incorrect!",
      userNotFound: false,
    };
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  window.dispatchEvent(new Event("authChange"));

  return {
    success: true,
    message: "Login successful!",
    userNotFound: false,
  };
};

export default HandleSignIn;
