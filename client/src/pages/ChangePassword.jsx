import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import api from "../api/client";
import Button from "../components/Button";
import Input from "../components/Input";

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setAuth = useAuthStore((s) => s.setAuth);

  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const res = await api.patch("/auth/password", {
        currentPassword,
        newPassword,
      });
      setAuth({ user: res.data.data.user, token: res.data.data.token });
      setCurrentPassword("");
      setNewPassword("");
      setSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message ?? "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md md:mt-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-[0_0_24px_rgba(0,0,0,0.18)] sm:p-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
            Change Password
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Change your password regularly to protect your account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          aria-busy={loading}
        >
          <Input
            label="Current Password"
            id="currentPassword"
            type="password"
            required
            autoComplete="current-password"
            value={currentPassword}
            onChange={handleChange(setCurrentPassword)}
            disabled={loading}
          />

          <div className="space-y-1.5">
            <Input
              label="New Password"
              id="newPassword"
              type="password"
              required
              autoComplete="new-password"
              value={newPassword}
              onChange={handleChange(setNewPassword)}
              disabled={loading}
              aria-describedby="newPasswordHelp"
            />
            <p id="newPasswordHelp" className="text-xs text-zinc-500">
              8 to 72 characters, and different from your current password.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm text-green-700"
            >
              Your password has been updated.
            </div>
          )}

          <Button
            type="submit"
            variant="accent"
            disabled={loading}
            className="w-full font-semibold"
          >
            {loading ? "Saving..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
