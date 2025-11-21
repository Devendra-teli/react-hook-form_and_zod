"use client";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  password: string;
};

const Day1 = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Data : ", data);
  };

  const onError = (error: any) => {
    console.log("Error : ", error);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, onError)}>
      <div className="w-[400px] m-6 flex flex-col gap-2">
        <div className="flex flex-col">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            className="border"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p className="text-sm text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Email</label>
          <input
            type="text"
            placeholder="Enter name"
            className="border"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && (
            <p className="text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Password</label>
          <input
            type="text"
            placeholder="Enter name"
            className="border"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password at least 6 charactor log",
              },
            })}
          />
          {errors.password && (
            <p className="text-sm text-red-400">{errors.password.message}</p>
          )}
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="border bg-gray-100 cursor-pointer mx-6"
          onClick={()=> reset()}
        >
          Reset
        </button>
        <button
          type="submit"
          className="border bg-blue-400 cursor-pointer mx-6"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default Day1;
