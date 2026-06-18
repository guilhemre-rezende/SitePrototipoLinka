const Header = () => {
  return (
    <div className="Header bg-white">
      <div className="mx-auto flex h-16 w-full items-center justify-between p-3 md:w-[737px]">
        <img
          src="/file.enc"
          width="60"
          height="60"
          alt="Logo"
          className="Header-logo rounded-4xl"
        />
        <div className="ml-4 rotate-0 rounded-md bg-green-600 px-4 py-2 text-black">
          Entrar
        </div>
      </div>
    </div>
  );
};
export default Header;
