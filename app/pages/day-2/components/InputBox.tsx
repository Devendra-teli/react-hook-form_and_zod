const InputBox = ({errors, ...props}:any) => {
  return (
    <div className="flex flex-col">
      <label htmlFor="name">
        Name <span className="text-red-500">*</span>
      </label>
      <input
        id="name"
        type="text"
        placeholder="Enter your name"
        {...props}
        className="border border-gray-400 rounded-md px-2 py-1 w-full11"
      />
      {errors.name && <p className="text-red-400">{errors.name.message}</p>}
    </div>
  );
};

export default InputBox;
