const Enquiry = require('../models/Enquiry');
const { sendEmail } = require('../utils/emailService');

// @desc    Submit enquiry form
// @route   POST /api/enquiry
// @access  Private
exports.submitEnquiry = async (req, res) => {
  try {
    const { name, email, message, type } = req.body;

    // Create enquiry record
    const enquiry = new Enquiry({
      name,
      email,
      message,
      type,
      priority: type === 'Free Proposal' ? 'high' : 'medium'
    });

    await enquiry.save();

    // Send notification email to admin
    const adminEmailData = {
      to: process.env.ADMIN_EMAIL,
      subject: `New ${type} Request from ${name} - ${type === 'Free Proposal' ? 'HIGH PRIORITY' : 'Medium Priority'}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Enquiry Received</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 700px; margin: 0 auto; padding: 20px; }
            .header { border-bottom: 3px solid #84cc16; padding-bottom: 20px; margin-bottom: 30px; text-align: center; }
            .header h1 { color: #1e293b; margin: 0; font-size: 24px; }
            .header p { color: #64748b; margin: 5px 0 0; }
            .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 25px; margin-bottom: 25px; background: #ffffff; }
            .card-title { color: #475569; font-size: 16px; font-weight: 600; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 0.5px; }
            .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 25px; }
            .info-item { border: 1px solid #e2e8f0; border-radius: 6px; padding: 15px; }
            .info-label { color: #64748b; font-size: 12px; font-weight: 600; margin-bottom: 5px; }
            .info-value { color: #1e293b; font-size: 16px; font-weight: 500; }
            .priority-badge { display: inline-block; padding: 6px 15px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-left: 10px; }
            .priority-high { background: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
            .priority-medium { background: #dbeafe; color: #1e40af; border: 1px solid #bfdbfe; }
            .message-box { background: #f8fafc; border-left: 4px solid #84cc16; padding: 20px; border-radius: 4px; margin-top: 15px; }
            .footer { border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; text-align: center; color: #64748b; font-size: 12px; }
            .btn { display: inline-block; background: #84cc16; color: white; text-decoration: none; padding: 12px 30px; border-radius: 4px; font-weight: 600; margin-top: 10px; }
            .btn:hover { background: #65a30d; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📋 New ${type} Request</h1>
              <p>Client enquiry requires your attention</p>
            </div>

            <div class="card" style="border-color: ${type === 'Free Proposal' ? '#f59e0b' : '#3b82f6'};">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <div>
                  <div class="card-title">REQUEST PRIORITY</div>
                  <div style="display: flex; align-items: center;">
                    <strong style="color: #1e293b; font-size: 18px;">${type}</strong>
                    <span class="priority-badge ${type === 'Free Proposal' ? 'priority-high' : 'priority-medium'}">
                      ${type === 'Free Proposal' ? '🚨 HIGH PRIORITY' : '📋 MEDIUM PRIORITY'}
                    </span>
                  </div>
                </div>
                <div style="text-align: right;">
                  <div class="card-title">SUBMITTED</div>
                  <div style="color: #64748b; font-size: 14px;">${new Date().toLocaleString()}</div>
                </div>
              </div>
              <p style="color: #64748b; margin: 0; font-size: 14px;">
                ${type === 'Free Proposal' ? '⚠️ Free proposal request - immediate attention recommended' : '📞 General enquiry - respond within 24 hours'}
              </p>
            </div>

            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">👤 CLIENT NAME</div>
                <div class="info-value">${name}</div>
              </div>
              <div class="info-item">
                <div class="info-label">✉️ EMAIL ADDRESS</div>
                <div class="info-value">${email}</div>
              </div>
            </div>

            <div class="card">
              <div class="card-title">💬 CLIENT MESSAGE</div>
              <div class="message-box">
                <p style="margin: 0; color: #475569; line-height: 1.6;">${message}</p>
              </div>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.ADMIN_DASHBOARD_URL || '#'}/enquiries/${enquiry._id}" class="btn">
                👁️ View Full Enquiry in Dashboard
              </a>
              <p style="color: #64748b; font-size: 13px; margin-top: 10px;">
                ⏱️ Recommended response time: ${type === 'Free Proposal' ? 'within 2 hours' : 'within 24 hours'}
              </p>
            </div>

            <div class="footer">
              <p>Positivus Digital Marketing • ${new Date().getFullYear()}</p>
              <p style="font-size: 11px; margin-top: 10px;">This is an automated notification. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    // Send confirmation email to user
    const userEmailData = {
      to: email,
      subject: `Thank you for your ${type} request - Positivus`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank You for Your Request</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 700px; margin: 0 auto; padding: 20px; }
            .header { border-bottom: 3px solid #84cc16; padding-bottom: 20px; margin-bottom: 30px; text-align: center; }
            .header h1 { color: #1e293b; margin: 0; font-size: 28px; }
            .header p { color: #64748b; margin: 10px 0 0; font-size: 16px; }
            .confirmation { background: #f0fdf4; border: 2px solid #84cc16; border-radius: 8px; padding: 25px; text-align: center; margin-bottom: 30px; }
            .steps { margin: 40px 0; }
            .step-item { display: flex; align-items: flex-start; margin-bottom: 25px; }
            .step-number { background: #84cc16; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 15px; flex-shrink: 0; }
            .step-content { flex: 1; }
            .step-title { color: #1e293b; font-weight: 600; margin: 0 0 8px; }
            .step-desc { color: #64748b; margin: 0; }
            .request-summary { border: 1px solid #e2e8f0; border-radius: 8px; padding: 25px; margin-bottom: 30px; }
            .summary-item { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
            .summary-item:last-child { border-bottom: none; }
            .summary-label { color: #64748b; }
            .summary-value { color: #1e293b; font-weight: 500; }
            .contact-box { background: #f8fafc; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0; border: 1px solid #e2e8f0; }
            .footer { border-top: 1px solid #e2e8f0; margin-top: 40px; padding-top: 20px; text-align: center; color: #64748b; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank you, ${name}!</h1>
              <p>Your ${type} request has been received and is being processed</p>
            </div>

            <div class="confirmation">
              <div style="font-size: 48px; margin-bottom: 15px;">✅</div>
              <h2 style="margin: 0 0 10px; color: #065f46;">Request Confirmed</h2>
              <p style="margin: 0; color: #047857;">We're excited to help you grow your business with our digital marketing expertise</p>
            </div>

            <div class="steps">
              <h3 style="color: #1e293b; font-size: 20px; margin-bottom: 25px; text-align: center;">What happens next?</h3>
              
              <div class="step-item">
                <div class="step-number">1</div>
                <div class="step-content">
                  <div class="step-title">Initial Review</div>
                  <div class="step-desc">Our team will review your request within 2 business hours to understand your specific needs.</div>
                </div>
              </div>

              <div class="step-item">
                <div class="step-number">2</div>
                <div class="step-content">
                  <div class="step-title">Personal Consultation</div>
                  <div class="step-desc">We'll contact you within 24 hours to schedule a detailed strategy session at your convenience.</div>
                </div>
              </div>

              <div class="step-item">
                <div class="step-number">3</div>
                <div class="step-content">
                  <div class="step-title">Custom Strategy</div>
                  <div class="step-desc">We'll prepare a customized digital marketing strategy tailored specifically for your business.</div>
                </div>
              </div>
            </div>

            <div class="request-summary">
              <h3 style="color: #1e293b; font-size: 18px; margin-bottom: 20px;">📄 Your Request Summary</h3>
              
              <div class="summary-item">
                <div class="summary-label">Service Type</div>
                <div class="summary-value">${type}</div>
              </div>
              
              <div class="summary-item">
                <div class="summary-label">Submitted On</div>
                <div class="summary-value">${new Date().toLocaleString()}</div>
              </div>
              
              <div class="summary-item">
                <div class="summary-label">Reference ID</div>
                <div class="summary-value" style="font-family: monospace; color: #84cc16;">${enquiry._id.toString().substring(0, 8).toUpperCase()}</div>
              </div>
              
              <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 6px;">
                <div style="color: #475569; font-size: 14px; margin-bottom: 10px;">Your message:</div>
                <div style="color: #1e293b; line-height: 1.6; font-style: italic;">"${message}"</div>
              </div>
            </div>

            <div class="contact-box">
              <div style="font-size: 32px; margin-bottom: 15px;">📞</div>
              <h4 style="margin: 0 0 10px; color: #1e293b;">Need immediate assistance?</h4>
              <p style="margin: 0 0 15px; color: #64748b;">For urgent inquiries, please call our support team:</p>
              <div style="font-size: 20px; color: #84cc16; font-weight: bold; margin-bottom: 10px;">(555) 123-4567</div>
              <p style="margin: 0; color: #64748b; font-size: 13px;">Monday - Friday, 9:00 AM - 6:00 PM EST</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <p style="color: #475569; font-size: 15px;">
                We look forward to helping you achieve your digital marketing goals!
              </p>
              <p style="color: #1e293b; font-weight: 500; margin-top: 20px;">
                Best regards,<br>
                <strong>The Positivus Team</strong>
              </p>
            </div>

            <div class="footer">
              <p style="color: #1e293b; font-weight: 500; margin-bottom: 5px;">Positivus Digital Marketing</p>
              <p style="margin: 5px 0;">Elevating Your Digital Presence</p>
              <p style="font-size: 11px; margin-top: 10px; color: #94a3b8;">
                This is an automated confirmation email. Please do not reply to this message.<br>
                © ${new Date().getFullYear()} Positivus. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    // Send emails (don't wait for them to complete)
    sendEmail(adminEmailData).catch(err => console.error('Admin email error:', err));
    sendEmail(userEmailData).catch(err => console.error('User email error:', err));

    res.status(201).json({
      success: true,
      message: `${type} request submitted successfully`,
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        type: enquiry.type,
        priority: enquiry.priority
      }
    });

  } catch (error) {
    console.error('Enquiry form error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error submitting enquiry',
      error: error.message 
    });
  }
};

// @desc    Get all enquiries (admin only)
// @route   GET /api/enquiry
// @access  Private
exports.getEnquiries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const type = req.query.type;
    const status = req.query.status;
    
    let filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;

    const enquiries = await Enquiry.find(filter)
      .sort({ priority: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Enquiry.countDocuments(filter);

    // Get stats
    const stats = await Enquiry.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: enquiries,
      stats,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get enquiries error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching enquiries',
      error: error.message 
    });
  }
};