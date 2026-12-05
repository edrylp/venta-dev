import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-zinc-50 px-4 py-8">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
