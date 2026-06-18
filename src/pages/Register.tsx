import { useState } from "react";

const Register = () => {
  const [Name, setName] = useState("");
  const [Nickname, setNickname] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ Name, Nickname, Email, Password });
  }
  return (
    <div className="Register m-px-auto flex h-screen flex-col items-center justify-center gap-4 bg-black">
      <form
        className="Register-container flex w-100 flex-col items-center gap-2.5 rounded-md"
        onSubmit={onSubmit}
      >
        <img
          src="/file.enc"
          width="60"
          height="60"
          alt="Logo"
          className="Register-logo rounded-4xl"
        />
        <input
          type="text"
          placeholder=" Nome"
          className="w-full rounded-md bg-white"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder=" Sobrenome"
          className="w-full rounded-md bg-white"
          onChange={(e) => setNickname(e.target.value)}
        />
        <input
          type="text"
          placeholder=" E-mail "
          className="w-full rounded-md bg-white"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder=" Senha"
          className="w-full rounded-md bg-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder=" Confirme sua Senha"
          className="w-full rounded-md bg-white"
        />
        <button className="w-full cursor-pointer rounded-md bg-green-600 px-4 py-2 text-black outline-none">
          Entrar
        </button>
      </form>
    </div>
  );
};
export default Register;
