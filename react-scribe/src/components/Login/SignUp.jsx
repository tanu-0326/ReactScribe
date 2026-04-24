import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../../store/authSlice";
import { Button, Input, Mailicon, UserIcon, LockIcon } from "../";
import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";

function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register, 
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [error, setErrorState] = useState();

  const signUp = async (data) => {
    const user = JSON.parse(JSON.stringify(data))
    try{setErrorState(null);
    const session = await authService.createAccount(user);
    if (session) {
      const userData = await authService.getCurrentUser()
                const safeUserData = JSON.parse(JSON.stringify(userData))
                if (userData) {
                    dispatch(authLogin(safeUserData))
                    navigate('/my-posts')
                }
    }}catch(error){
      setErrorState(error.message)
    }
  };

  return (
    <div className="flex flex-col h-full w-full md:flex-row-reverse md:px-4 lg:w-auto  lg:mx-10">
      <div className="hidden w-full md:inline-block lg:flex">
        <img
          className=" md:object-scale-down h-full lg:object-cover"
          src="../../src/assets/sign-up-form.png"
          alt="login pge image"
        />
      </div>

      <div className="w-full flex flex-col items-center justify-center">
        <div className="mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#85586d"><path d="M222-255q63-44 125-67.5T480-346q71 0 133.5 23.5T739-255q44-54 62.5-109T820-480q0-145-97.5-242.5T480-820q-145 0-242.5 97.5T140-480q0 61 19 116t63 109Zm160.5-234.5Q343-529 343-587t39.5-97.5Q422-724 480-724t97.5 39.5Q617-645 617-587t-39.5 97.5Q538-450 480-450t-97.5-39.5ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-155.5t86-127Q252-817 325-848.5T480-880q83 0 155.5 31.5t127 86q54.5 54.5 86 127T880-480q0 82-31.5 155t-86 127.5q-54.5 54.5-127 86T480-80Zm107.5-76Q640-172 691-212q-51-36-104-55t-107-19q-54 0-107 19t-104 55q51 40 103.5 56T480-140q55 0 107.5-16Zm-52-375.5Q557-553 557-587t-21.5-55.5Q514-664 480-664t-55.5 21.5Q403-621 403-587t21.5 55.5Q446-510 480-510t55.5-21.5ZM480-587Zm0 374Z"/></svg>
        </div>
        <form
          onSubmit={handleSubmit(signUp)}
          className="w-fit flex flex-col items-center justify-center md:w-fit"
        >
          <h2 className="text-4xl text-(--color-primary) font-medium">Sign Up</h2>
          <p className="text-sm text-gray-700 mt-3 mb-6">
            Welcome! Please Signp to continue
          </p>

          <div className="flex items-center md:w-full bg-white border border-gray-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 mb-4">

            <UserIcon />

            <Input
            id="name"
            type="text"
            className="bg-transparent"
            placeholder="Username"
            {...register("name", {
              required: true,
            })}
          />
            
          </div>
          <div className="flex items-center md:w-full bg-white border border-gray-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 mb-4">
            <Mailicon />
            <Input
              id="email"
              type="email"
              className="bg-transparent"
              placeholder="Email id"
              {...register("email", {
                required: true,
                pattern: {
                  value: /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim,
                  message: "Please enter a vaid email",
                },
              })}
            />
          </div>
          <div className="flex items-center mb-4 md:w-full bg-white border border-gray-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <LockIcon />
            <Input
              id="password"
              type="password"
              className="bg-transparent"
              placeholder="Password"
              {...register("password", { required: true,
                pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/,
                    message: "Required: Length(6 - 15), UpperCase, LowerCase, Number, Symbol"
                }
               })}
            />
          </div>

          <Button
            type="submit"
            className="mt-4 w-full h-11 rounded-full text-white bg-[#85586F] hover:opacity-90 transition-opacity"
          >
            Sign Up
          </Button>


          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link to="/login">
              <span className=" text-violet-700 hover:underline">Log In</span>
            </Link>
          </p>

          {
            ["email", "password"].filter(err => errors[err]).map(err => <span className="text-md mt-3 bg-white text-red-400 w-full p-2  rounded-tr-2xl rounded-b-2xl text-center ">
              {errors[err].message}
            </span>)
          }

          {error && (
            <span className="text-md mt-3 bg-white text-red-400 w-full p-2  rounded-tr-2xl rounded-b-2xl text-center ">
              User Aready Exist
            </span>
          )}
        </form>
      </div>
    </div>
  );
}

export default SignUp;
