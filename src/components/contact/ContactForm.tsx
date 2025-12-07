import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Send, Check, AlertCircle } from "lucide-react";

const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telegram: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    telegram: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const validateEmail = (email: string) => {
    return email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors = {
      name: formData.name ? "" : t("contact.required"),
      email: formData.email
        ? validateEmail(formData.email)
          ? ""
          : t("contact.emailInvalid")
        : "",
      telegram: formData.telegram ? "" : t("contact.required"),
      message: formData.message ? "" : t("contact.required"),
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus("submitting");

    try {
      // Replace with your Telegram bot token and chat ID
      const BOT_TOKEN = "7842549809:AAGUKszjuUlY0l5Km6RKU_OF4XDbOuIC1Jk";
      const CHAT_ID = "5058242890";

      const message = `
New Contact Form Submission:

Name: ${formData.name}
Email: ${formData.email}
Telegram: @${formData.telegram}
Message: ${formData.message}
      `;

      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to send message");

      setStatus("success");
      setFormData({ name: "", email: "", telegram: "", message: "" });

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-lg bg-white/30 dark:bg-neutral-800/30 rounded-xl shadow-lg p-6 md:p-8 border border-white/20 dark:border-neutral-700/20"
    >
      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center h-full py-8"
        >
          <div className="w-16 h-16 rounded-full bg-success-100 dark:bg-success-900/30 flex items-center justify-center mb-4">
            <Check
              className="text-success-600 dark:text-success-400"
              size={32}
            />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {t("contact.success")}
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 text-center">
            I'll get back to you as soon as possible.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
            {t("contact.title")}
          </h3>

          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="peer w-full border-b-2 border-neutral-300 dark:border-neutral-700 bg-transparent px-0 py-2 text-neutral-900 dark:text-neutral-100 placeholder-transparent focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none"
                placeholder={t("contact.name")}
              />
              <label
                htmlFor="name"
                className="absolute left-0 -top-3.5 text-sm text-neutral-600 dark:text-neutral-400 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-neutral-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary-600 dark:peer-focus:text-primary-400"
              >
                {t("contact.name")}
              </label>
              {errors.name && (
                <p className="mt-1 text-sm text-error-600 dark:text-error-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="peer w-full border-b-2 border-neutral-300 dark:border-neutral-700 bg-transparent px-0 py-2 text-neutral-900 dark:text-neutral-100 placeholder-transparent focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none"
                placeholder={t("contact.email")}
              />
              <label
                htmlFor="email"
                className="absolute left-0 -top-3.5 text-sm text-neutral-600 dark:text-neutral-400 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-neutral-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary-600 dark:peer-focus:text-primary-400"
              >
                {t("contact.email")}
              </label>
              {errors.email && (
                <p className="mt-1 text-sm text-error-600 dark:text-error-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                id="telegram"
                name="telegram"
                value={formData.telegram}
                onChange={handleChange}
                className="peer w-full border-b-2 border-neutral-300 dark:border-neutral-700 bg-transparent px-0 py-2 text-neutral-900 dark:text-neutral-100 placeholder-transparent focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none"
                placeholder={t("contact.telegram")}
              />
              <label
                htmlFor="telegram"
                className="absolute left-0 -top-3.5 text-sm text-neutral-600 dark:text-neutral-400 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-neutral-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary-600 dark:peer-focus:text-primary-400"
              >
                {t("contact.telegram")}
              </label>
              {errors.telegram && (
                <p className="mt-1 text-sm text-error-600 dark:text-error-400">
                  {errors.telegram}
                </p>
              )}
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="peer w-full border-b-2 border-neutral-300 dark:border-neutral-700 bg-transparent px-0 py-2 text-neutral-900 dark:text-neutral-100 placeholder-transparent focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none resize-none"
                placeholder={t("contact.message")}
              />
              <label
                htmlFor="message"
                className="absolute left-0 -top-3.5 text-sm text-neutral-600 dark:text-neutral-400 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-neutral-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary-600 dark:peer-focus:text-primary-400"
              >
                {t("contact.message")}
              </label>
              {errors.message && (
                <p className="mt-1 text-sm text-error-600 dark:text-error-400">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className={`mt-8 w-full flex items-center justify-center gap-2 py-3 px-6 rounded-md font-medium transition-colors duration-300 ${
              status === "submitting"
                ? "bg-primary-400 dark:bg-primary-700 cursor-not-allowed"
                : "bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
            } text-white backdrop-blur-sm`}
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span>{t("contact.send")}</span>
              </>
            )}
          </button>

          {status === "error" && (
            <div className="mt-4 p-3 bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-md flex items-start gap-2">
              <AlertCircle
                className="text-error-600 dark:text-error-400 shrink-0 mt-0.5"
                size={18}
              />
              <p className="text-sm text-error-700 dark:text-error-300">
                {t("contact.error")}
              </p>
            </div>
          )}
        </form>
      )}
    </motion.div>
  );
};

export default ContactForm;
