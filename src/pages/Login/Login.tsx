import { Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch } from "../../store/hooks";
import { useNavigate } from "react-router-dom";

import { loginSuccess } from "../../store/authSlice";
import { loginUser } from "../../api/authApi";

import { loginSchema } from "../../schemas/loginSchema";
import type { LoginFormData } from "../../schemas/loginSchema";
import AuthLayout from "../../components/layout/AuthLayout";
import logo from "../../assets/preproute-logo.svg";
import illustration from "../../assets/login-illustration.svg";


const Login = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const onSubmit = async (
        data: LoginFormData
    ) => {
        try {
            const response = await loginUser({
                userId: data.userId,
                password: data.password,
            });

            console.log("LOGIN RESPONSE:", response);

            const { token, user } = response.data;

            localStorage.setItem(
            "token",
            token
            );

            dispatch(
            loginSuccess({
                token,
                user,
            })
            );

            navigate("/dashboard");
        } catch (error) {
            console.error(error);
            // alert("Login failed");

            // TEMPORARY FOR DEVELOPMENT
            localStorage.setItem(
            "token",
            "dummy-token"
            );

            navigate("/dashboard");
        }
    };

  return (
    <AuthLayout>
      {/* Left Section */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-[#eef2f6]">
        <img
          src={illustration}
          alt="illustration"
          className="w-full max-w-[400px]"
        />
      </div>

      {/* Right Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-[#eef2f6] p-4">
        <div className="
            w-full  
            h-[95vh]
            max-w-[620px]
            rounded-lg
            border
            border-[#60A5FA]
            bg-white
            flex
            items-center
            justify-center
            
         "
        >
            <div className="w-full max-w-[400px] mx-auto">
                <div className="flex flex-col gap-4 mb-10">
                    <img
                        src={logo}
                        alt="logo"
                        className="w-[120px]"
                    />

                    <h2 className="text-[20px] font-semibold text-[#1f2937]">
                        Login
                    </h2>

                    <p className="text-[12px] font-normal text-[#6b7280]">
                        Use your company provided Login
                        credentials
                    </p>
                </div>
                
                <div className="mt-12">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-6"
                >
                    <div className="flex flex-col gap-2 mt-8">
                        <label className="block text-sm font-medium text-[#374151]">
                            User ID
                        </label>
                        
                        <TextField
                            fullWidth
                            placeholder="Enter User ID"
                            {...register("userId")}
                            error={!!errors.userId}
                            helperText={
                                errors.userId?.message
                            }
                            size="small"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    height: 48,
                                    borderRadius: "6px",
                                },
                            }}
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="mb-2 block text-sm font-medium text-[#374151]">
                            Password
                        </label>

                        <TextField
                            fullWidth
                            placeholder="Enter Password"
                            type="password"
                            {...register("password")}
                            error={!!errors.password}
                            helperText={
                                errors.password?.message
                            }
                            size="small"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                height: 48,
                                borderRadius: "6px",
                                },
                            }}
                        />
                    </div>
                
                        <button
                            type="button"
                            className="text-[12px] text-[#2563eb] text-left"
                        >
                            Forgot password?
                        </button>
                    
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                            height: "48px",
                            borderRadius: "6px",
                            textTransform: "none",
                            backgroundColor: "#5B84F1",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#4f75da",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Login
                    </Button>
                </form></div>
            </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;