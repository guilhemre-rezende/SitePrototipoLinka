import { useState } from "react";
import { Link } from "react-router";

const Login = () => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(Email, Password);
  }
  return (
    <div className="Login m-px-auto flex h-screen flex-col items-center justify-center gap-4 bg-black">
      <form
        className="Login-container flex w-[506px] flex-col items-center gap-2.5 rounded-md"
        onSubmit={onSubmit}
      >
        <Link to="/">
          <img
            src="/file.enc"
            width="60"
            height="60"
            alt="Logo"
            className="Login-logo rounded-4xl"
          />
        </Link>

        <input
          type="text"
          placeholder=" Username "
          className="w-full rounded-md bg-white"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder=" Password"
          className="w-full rounded-md bg-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full cursor-pointer rounded-md bg-green-600 px-4 py-2 text-black outline-none">
          Entrar
        </button>
      </form>
    </div>
  );
};
export default Login;
