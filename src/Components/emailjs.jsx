import emailjs from "@emailjs/browser";

export const sendEmail = async ({ user_name, user_email, message, subject }) => {
  try {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        user_name,
        user_email,
        message,
        subject: subject || "Notification from HV_Cloths",
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    );

    console.log("Email Sent:", response);
  } catch (error) {
    console.log("Email Error:", error);
  }
};
