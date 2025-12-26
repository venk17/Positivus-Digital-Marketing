const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send email function
const sendEmail = async (emailData) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from:`"Positivus Digital Marketing" <${process.env.EMAIL_FROM_NAME}>`,
      to: emailData.to,
      subject: emailData.subject,
      html: emailData.html,
      text: emailData.text || ''
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', {
      to: emailData.to,
      subject: emailData.subject,
      messageId: result.messageId
    });
    
    return result;
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw error;
  }
};

// Send welcome email
const sendWelcomeEmail = async (userEmail, userName) => {
  const emailData = {
    to: userEmail,
    subject: '🌟 Welcome to Positivus! Your Digital Growth Journey Begins',
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Positivus</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: 'Poppins', Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);">
          
          <!-- Header with gradient -->
          <div style="background: linear-gradient(135deg, #84cc16 0%, #22c55e 100%); padding: 40px 20px; text-align: center;">
            <div style="width: 80px; height: 80px; background: white; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
              <span style="font-size: 36px; color: #84cc16;">🎯</span>
            </div>
            <h1 style="color: white; font-size: 32px; font-weight: 700; margin: 0 0 10px;">Welcome ${userName}!</h1>
            <p style="color: rgba(255, 255, 255, 0.9); font-size: 18px; margin: 0;">Your Digital Marketing Success Awaits</p>
          </div>
          
          <!-- Main Content -->
          <div style="padding: 40px 30px;">
            <div style="background: linear-gradient(135deg, #f0fdf4 0%, #f8fafc 100%); padding: 25px; border-radius: 12px; margin-bottom: 30px; border-left: 4px solid #84cc16;">
              <h2 style="color: #1e293b; font-size: 24px; font-weight: 600; margin: 0 0 15px;">🚀 Ready to Grow Your Business?</h2>
              <p style="color: #475569; font-size: 16px; line-height: 1.6; margin: 0;">
                Thank you for choosing Positivus! We're thrilled to have you join our community of successful businesses. 
                Get ready to transform your digital presence with our cutting-edge marketing solutions.
              </p>
            </div>
            
            <!-- Services Grid -->
            <h3 style="color: #1e293b; font-size: 20px; font-weight: 600; margin-bottom: 20px; text-align: center;">✨ Our Premium Services</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 35px;">
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">🔍</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">SEO Optimization</h4>
              </div>
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">💰</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">PPC Advertising</h4>
              </div>
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">📱</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">Social Media</h4>
              </div>
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">✍️</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">Content Creation</h4>
              </div>
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">📧</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">Email Marketing</h4>
              </div>
              <div style="background: #f8fafc; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; transition: all 0.3s;">
                <div style="color: #84cc16; font-size: 22px; margin-bottom: 8px;">📊</div>
                <h4 style="color: #334155; font-size: 15px; font-weight: 600; margin: 0;">Analytics & Tracking</h4>
              </div>
            </div>
            
            <!-- CTA Button -->
            <div style="text-align: center; margin: 35px 0;">
              <a href="tel:(555)123-4567" 
                 style="background: linear-gradient(135deg, #84cc16 0%, #22c55e 100%); 
                        color: white; 
                        padding: 16px 40px; 
                        text-decoration: none; 
                        border-radius: 50px; 
                        font-weight: 600; 
                        font-size: 16px; 
                        display: inline-block; 
                        box-shadow: 0 4px 15px rgba(132, 204, 22, 0.3);
                        transition: all 0.3s ease;">
                📞 Schedule Your Free Consultation
              </a>
              <p style="color: #64748b; font-size: 14px; margin-top: 15px;">
                Call us directly: <strong style="color: #1e293b;">(555) 123-4567</strong>
              </p>
            </div>
            
            <!-- Contact Info -->
            <div style="background: #f1f5f9; padding: 25px; border-radius: 12px; text-align: center;">
              <h4 style="color: #1e293b; font-size: 18px; font-weight: 600; margin: 0 0 15px;">💡 Need Help Getting Started?</h4>
              <p style="color: #475569; font-size: 15px; line-height: 1.6; margin: 0 0 15px;">
                Our team of experts is ready to help you create a customized digital marketing strategy.
              </p>
              <div style="color: #475569; font-size: 14px;">
                <p style="margin: 5px 0;">📍 123 Marketing Street, Digital City</p>
                <p style="margin: 5px 0;">📧 support@positivus.com</p>
                <p style="margin: 5px 0;">🌐 www.positivus.com</p>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background: #1e293b; padding: 25px; text-align: center;">
            <p style="color: #94a3b8; font-size: 14px; margin: 0 0 10px;">© ${new Date().getFullYear()} Positivus Digital Marketing. All rights reserved.</p>
            <p style="color: #cbd5e1; font-size: 14px; margin: 0; font-weight: 500;">
              Transforming businesses through innovative digital solutions
            </p>
            <div style="margin-top: 20px;">
              <span style="color: #84cc16; font-size: 24px; margin: 0 10px;">⭐</span>
              <span style="color: #84cc16; font-size: 24px; margin: 0 10px;">🚀</span>
              <span style="color: #84cc16; font-size: 24px; margin: 0 10px;">💫</span>
            </div>
          </div>
          
        </div>
      </body>
      </html>
    `
  };

  return await sendEmail(emailData);
};

module.exports = {
  sendEmail,
  sendWelcomeEmail
};