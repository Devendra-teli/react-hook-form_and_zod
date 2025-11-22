//================ Example one with "react-select" =================//
// "use client";
// import { useForm, Controller } from "react-hook-form";
// import Select from "react-select";

// type FormData = {
//   game: { label: string; value: string } | null;
// };

// const Day2 = () => {
//   const { handleSubmit, control } = useForm<FormData>();

//   const onSubmit = (error: any) => {
//     console.log("Error : ", error);
//   };
//   return (
//     <div className="w-[600px] mx-auto">
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <Controller
//           control={control}
//           name="game"
//           rules={{ required: "Must select a game", minLength: 1 }}
//           render={({ field, fieldState }) => (
//             <>
//               <Select
//                 options={[
//                   { label: "--Select--", value: "" },
//                   { label: "Football", value: "football" },
//                   { label: "Criket", value: "criket" },
//                 ]}
//                 onChange={(val) => field.onChange(val)}
//               />
//               {fieldState.error && (
//                 <p className="text-red-400">{fieldState.error.message}</p>
//               )}
//             </>
//           )}
//         />
//         <button className="bg-blue-100 border border-blue-400 m-2 py-1 px-2 mx-auto">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default Day2;

//=============== Example one with "react-select" ================//
"use client";
import { useForm, Controller } from "react-hook-form";
import InputBox from "./components/InputBox";

type FormData = {
  name: string;
};

const Day2 = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: any) => {
    console.log("Data : ", data);
  };

  const onError = (error: any) => {
    console.log("Error : ", error);
  };
  return (
    <div className="w-[600px] mx-auto">
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <InputBox
          errors={errors}
          {...register("name", { required: "Name is required" })}
        />
        <button type="submit" className="mt-3 bg-blue-100 border border-blue-400 m-2 py-1 px-2 mx-auto">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Day2;
