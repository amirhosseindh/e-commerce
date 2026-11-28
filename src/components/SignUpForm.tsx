"use client";

import { Box } from "@mui/material";
import { useState, ChangeEvent, SubmitEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import HandleSignUp from "./HandleSignUp";

function SignUpForm() {
  const router = useRouter();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (data.password !== data.confirmPassword) {
      setError("The password and its confirmation do not match");
      return;
    }

    setError("");

    const result = HandleSignUp(data.name, data.email, data.password);

    if (result.success) {
      router.replace("/");
    } else {
      setError(result.message);
    }
  };

  return (
    <Box className="h-screen flex justify-center items-center">
      <form
        className="w-117.5 h-auto flex flex-col items-center gap-5 rounded-[15px] px-3.75 p-10 shadow-[0_0_10px_#c1c1c1]"
        onSubmit={handleSubmit}
      >
        <Link href="/" className="mb-1 flex items-center gap-2">
          <Image src="/assets/pictures/shop-mark.svg" alt="SHOP logo" width={42} height={42} />
          <span className="text-lg font-extrabold tracking-[0.16em] text-slate-900">SHOP</span>
        </Link>
        <h2 className="text-center text-[2.3rem]">Sign Up</h2>

        <input
          type="text"
          name="name"
          value={data.name}
          required
          onChange={handleChange}
          placeholder="Full name"
          className="w-75 px-5 py-2.5 text-base bg-gray-100 rounded-md"
        />

        <input
          type="email"
          name="email"
          value={data.email}
          required
          onChange={handleChange}
          placeholder="Email"
          className="w-75 px-5 py-2.5 text-base bg-gray-100 rounded-md"
        />

        <input
          type="password"
          name="password"
          value={data.password}
          required
          onChange={handleChange}
          placeholder="Password"
          className="w-75 px-5 py-2.5 text-base bg-gray-100 rounded-md"
        />

        <input
          type="password"
          name="confirmPassword"
          value={data.confirmPassword}
          placeholder="Confirm password"
          required
          onChange={handleChange}
          className="w-75 px-5 py-2.5 text-base bg-gray-100 rounded-md"
        />

        {error && (
          <p className="-mt-2.5 text-[0.8rem] text-[#ff0000]">{error}</p>
        )}

        <section className="w-75 flex items-center justify-between mt-4">
          <Link href="/signin" className="text-[#6c6c6c]">
            Already have account
          </Link>

          <button
            type="submit"
            className="cursor-pointer rounded-[7px] border-0 bg-[#2072ff] px-7.5 py-3 text-base text-white outline-0"
          >
            Submit
          </button>
        </section>
      </form>
    </Box>
  );
}

export default SignUpForm;
