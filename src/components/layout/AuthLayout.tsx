import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4">
      <div className="mx-auto flex min-h-[100vh] rounded-md overflow-hidden ">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;