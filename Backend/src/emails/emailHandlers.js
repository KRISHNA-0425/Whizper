import { resendClient, sender } from "../config/resend.js";
import { createWelcomeEmailTemplate } from "../emails/emailTemplate.js";

export const sendWelcomeEmail = async (email, name, clientUrl) => {
    try {
        const { data, error } = await resendClient.emails.send({
            from: `${sender.name} <${sender.email}>`,
            to: email,
            subject: "Welcome to Wizper",
            html: createWelcomeEmailTemplate(name, clientUrl),
        });

        if (error) {
            console.error("Error sending welcome email:", error.message || error);
            throw new Error("Failed to send welcome email");
        }

        console.log("✅ Welcome email sent successfully!", data);
        return data;
    } catch (err) {
        console.error("❌ sendWelcomeEmail() failed:", err.message);
    }
};
