const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}
      className="mx-auto w-full justify-center rounded-md bg-white"
    />
  );
};
export default Input;
