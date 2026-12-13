import { useState } from "react";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import customerApi from "../services/customerApi";

const ChangePasswordForm = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.currentPassword ||
      !formData.newPassword ||
      !formData.confirmPassword
    ) {
      setError("Please complete all password fields.");
      return;
    }

    if (formData.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setError("Your new password must be different from the current one.");
      return;
    }

    try {
      setLoading(true);

      const response = await customerApi.patch(
        "/customers/change-password",
        formData,
      );

      setSuccess(response.data.message || "Password changed successfully.");

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to change password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const passwordFields = [
    {
      name: "currentPassword",
      label: "Current Password",
      autocomplete: "current-password",
    },
    {
      name: "newPassword",
      label: "New Password",
      autocomplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "Confirm New Password",
      autocomplete: "new-password",
    },
  ];

  return (
    <section className="bg-dark-light border border-white/10 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/10 text-primary p-3 rounded-lg">
          <LockKeyhole size={22} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-cream">Change Password</h2>
          <p className="text-sm text-muted">
            Keep your account secure with a strong password.
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg p-3 mb-4 text-sm">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {passwordFields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="block text-sm text-cream mb-2"
            >
              {field.label}
            </label>

            <div className="relative">
              <input
                id={field.name}
                name={field.name}
                type={showPasswords ? "text" : "password"}
                autoComplete={field.autocomplete}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 pr-12 text-cream outline-none focus:border-primary"
                placeholder={`Enter ${field.label.toLowerCase()}`}
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowPasswords(!showPasswords)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
              >
                {showPasswords ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>
        ))}

        <p className="text-xs text-muted">
          Your new password must contain at least 8 characters.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Updating Password..." : "Update Password"}
        </button>
      </form>
    </section>
  );
};

export default ChangePasswordForm;
