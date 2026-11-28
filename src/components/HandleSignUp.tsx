type User = {
  name: string;
  email: string;
  password: string;
};

type SignUpResult = {
  success: boolean;
  message: string;
};

const HandleSignUp = (
  name: string,
  email: string,
  password: string,
): SignUpResult => {
  const users: User[] = JSON.parse(localStorage.getItem("users") ?? "[]");

  const exists = users.some((user) => user.email === email);

  if (exists) {
    return {
      success: false,
      message: "This email already exists!",
    };
  }

  const newUser: User = {
    name,
    email,
    password,
  };

  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(newUser));

  window.dispatchEvent(new Event("authChange"));

  return {
    success: true,
    message: "Signup successful!",
  };
};

export default HandleSignUp;
