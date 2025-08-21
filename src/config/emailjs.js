// EmailJS Configuration
// To set up EmailJS:
// 1. Go to https://www.emailjs.com/
// 2. Create an account and verify your email
// 3. Create a new service (Gmail, Outlook, etc.)
// 4. Create an email template with these variables: {{user_name}}, {{user_email}}, {{message}}
// 5. Replace the values below with your actual EmailJS credentials

export const emailjsConfig = {
  serviceId: 'service_your_service_id', // Replace with your EmailJS service ID
  templateId: 'template_your_template_id', // Replace with your EmailJS template ID
  publicKey: 'your_public_key', // Replace with your EmailJS public key
};

// Example template for EmailJS:
/*
Subject: New Contact Form Message from {{user_name}}

Hello,

You have received a new message from your portfolio contact form:

Name: {{user_name}}
Email: {{user_email}}

Message:
{{message}}

Best regards,
Your Portfolio Website
*/
