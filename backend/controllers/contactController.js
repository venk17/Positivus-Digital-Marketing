const Contact = require('../models/Contact');
const { sendEmail } = require('../utils/emailService');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Private
exports.submitContact = async (req, res) => {
  try {
    const { name, email, message, type } = req.body;

    // Create contact record
    const contact = new Contact({
      name,
      email,
      message,
      type: type || 'Say Hi',
      status: 'new',
      ipAddress: req.ip,
      userAgent: req.headers['user-agent']
    });

    await contact.save();

    // Send notification email to admin
    const adminEmailData = {
      to: process.env.ADMIN_EMAIL,
      subject: `📨 New Contact Form - ${type || 'Say Hi'} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #84cc16 0%, #22c55e 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; }
            .badge { display: inline-block; padding: 6px 12px; background: #3b82f6; color: white; border-radius: 20px; font-size: 14px; font-weight: 500; }
            .message-box { background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #84cc16; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
            .details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0; }
            .detail-item { background: white; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
            .label { font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: 600; margin-bottom: 5px; }
            .value { font-size: 16px; color: #1e293b; font-weight: 500; }
            .button { display: inline-block; background: #84cc16; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; margin-top: 20px; }
            .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">New Contact Submission</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Positivus Digital Marketing</p>
          </div>
          
          <div class="content">
            <span class="badge">${type || 'Say Hi'}</span>
            
            <div class="details-grid">
              <div class="detail-item">
                <div class="label">Customer Name</div>
                <div class="value">${name}</div>
              </div>
              <div class="detail-item">
                <div class="label">Email Address</div>
                <div class="value">${email}</div>
              </div>
              <div class="detail-item">
                <div class="label">Submission Time</div>
                <div class="value">${new Date().toLocaleString('en-US', { 
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZoneName: 'short'
                })}</div>
              </div>
              <div class="detail-item">
                <div class="label">Status</div>
                <div class="value" style="color: #84cc16;">● New Inquiry</div>
              </div>
            </div>
            
            <div class="message-box">
              <div class="label" style="margin-bottom: 10px;">Customer Message</div>
              <div style="color: #334155; line-height: 1.8;">${message}</div>
            </div>
            
            <div style="text-align: center;">
              <a href="${process.env.ADMIN_URL}/contacts/${contact._id}" class="button">View in Dashboard</a>
            </div>
            
            <div class="footer">
              <p style="margin: 0;">This is an automated notification from Positivus Contact System.</p>
              <p style="margin: 5px 0 0 0;">Please respond within 24 hours for best customer experience.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    // Send confirmation email to user
    const userEmailData = {
      to: email,
      subject: '✅ Thank You for Contacting Positivus!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #84cc16 0%, #22c55e 100%); color: white; padding: 40px 20px; border-radius: 12px 12px 0 0; text-align: center; }
            .content { background: white; padding: 40px 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; }
            .icon { font-size: 48px; margin-bottom: 20px; }
            .highlight-box { background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 25px; border-radius: 12px; border: 1px solid #bbf7d0; margin: 25px 0; }
            .timeline { margin: 30px 0; }
            .timeline-item { display: flex; align-items: center; margin-bottom: 20px; }
            .timeline-icon { width: 40px; height: 40px; background: #dcfce7; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; flex-shrink: 0; }
            .timeline-content { flex: 1; }
            .contact-info { background: #f8fafc; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #e2e8f0; }
            .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="icon">🚀</div>
            <h1 style="margin: 0; font-size: 28px;">Hello, ${name}!</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 18px;">Your Message Has Been Received</p>
          </div>
          
          <div class="content">
            <p style="font-size: 16px; color: #475569;">Thank you for reaching out to Positivus Digital Marketing Agency. We're excited to help you navigate the digital landscape!</p>
            
            <div class="highlight-box">
              <h3 style="margin-top: 0; color: #166534;">We've Got Your Message</h3>
              <p style="margin-bottom: 0; color: #475569;">"${message.substring(0, 100)}${message.length > 100 ? '...' : ''}"</p>
            </div>
            
            <div class="timeline">
              <h3 style="margin-bottom: 20px; color: #1e293b;">What Happens Next?</h3>
              
              <div class="timeline-item">
                <div class="timeline-icon" style="background: #dcfce7;">📥</div>
                <div class="timeline-content">
                  <h4 style="margin: 0 0 5px 0; color: #166534;">Message Received</h4>
                  <p style="margin: 0; color: #64748b;">We've successfully received your inquiry at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
              
              <div class="timeline-item">
                <div class="timeline-icon" style="background: #fef3c7;">👥</div>
                <div class="timeline-content">
                  <h4 style="margin: 0 0 5px 0; color: #92400e;">Team Review</h4>
                  <p style="margin: 0; color: #64748b;">Our specialists will review your request and match it with the right expert</p>
                </div>
              </div>
              
              <div class="timeline-item">
                <div class="timeline-icon" style="background: #dbeafe;">⏰</div>
                <div class="timeline-content">
                  <h4 style="margin: 0 0 5px 0; color: #1e40af;">Quick Response</h4>
                  <p style="margin: 0; color: #64748b;">You'll hear back from us within <strong>24 hours</strong> during business days</p>
                </div>
              </div>
            </div>
            
            <div class="contact-info">
              <h4 style="margin-top: 0; color: #1e293b;">Need Immediate Assistance?</h4>
              <p style="margin: 10px 0; color: #475569;">
                📞 Call us: <strong>(555) 123-4567</strong><br>
                📧 Email: <strong>support@positivus.com</strong><br>
                🕐 Hours: Mon-Fri 9AM-6PM EST
              </p>
            </div>
            
            <p style="font-size: 16px; color: #475569;">While you wait, explore our <a href="${process.env.FRONTEND_URL}/blog" style="color: #84cc16; text-decoration: none; font-weight: 500;">latest insights</a> on digital marketing trends and strategies.</p>
            
            <div class="footer">
              <p style="margin: 0;">Best regards,</p>
              <p style="margin: 5px 0 0 0; font-weight: 600;">The Positivus Team</p>
              <p style="margin: 15px 0 0 0; font-size: 12px;">
                <em>Digital Marketing Excellence • SEO • PPC • Social Media • Content Creation</em>
              </p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    // Send emails asynchronously
    sendEmail(adminEmailData).catch(err => console.error('Admin email error:', err));
    sendEmail(userEmailData).catch(err => console.error('User email error:', err));

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        type: contact.type,
        status: contact.status,
        timestamp: contact.createdAt,
        estimatedResponseTime: "24 hours"
      }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error submitting contact form OR pleaseenter max 15 character',
      error: error.message,
      errorCode: 'CONTACT_SUBMISSION_FAILED'
    });
  }
};

// @desc    Get all contacts (admin only)
// @route   GET /api/contact
// @access  Private/Admin
exports.getContacts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const type = req.query.type;
    const search = req.query.search;
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
    
    let filter = {};
    
    // Filter by status
    if (status && status !== 'all') {
      filter.status = status;
    }
    
    // Filter by type
    if (type && type !== 'all') {
      filter.type = type;
    }
    
    // Search functionality
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    const contacts = await Contact.find(filter)
      .sort({ [sortBy]: sortOrder })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Contact.countDocuments(filter);

    // Calculate analytics
    const totalContacts = await Contact.countDocuments();
    const newContacts = await Contact.countDocuments({ status: 'new' });
    const respondedContacts = await Contact.countDocuments({ status: 'responded' });
    const archivedContacts = await Contact.countDocuments({ status: 'archived' });

    res.json({
      success: true,
      data: contacts,
      meta: {
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1
        },
        analytics: {
          total: totalContacts,
          new: newContacts,
          responded: respondedContacts,
          archived: archivedContacts
        }
      }
    });

  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching contacts',
      error: error.message,
      errorCode: 'CONTACTS_FETCH_FAILED'
    });
  }
};

// @desc    Update contact status
// @route   PATCH /api/contact/:id
// @access  Private/Admin
exports.updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const contact = await Contact.findById(id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    contact.status = status || contact.status;
    if (notes) {
      contact.notes = [...(contact.notes || []), {
        content: notes,
        admin: req.user.id,
        timestamp: new Date()
      }];
    }

    await contact.save();

    res.json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    });

  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating contact',
      error: error.message
    });
  }
};

// @desc    Get contact statistics
// @route   GET /api/contact/stats
// @access  Private/Admin
exports.getContactStats = async (req, res) => {
  try {
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);

    const stats = await Contact.aggregate([
      {
        $facet: {
          dailySubmissions: [
            {
              $match: {
                createdAt: { $gte: last30Days }
              }
            },
            {
              $group: {
                _id: {
                  $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
                },
                count: { $sum: 1 }
              }
            },
            { $sort: { _id: 1 } },
            { $limit: 30 }
          ],
          byType: [
            {
              $group: {
                _id: "$type",
                count: { $sum: 1 }
              }
            }
          ],
          byStatus: [
            {
              $group: {
                _id: "$status",
                count: { $sum: 1 }
              }
            }
          ],
          byHour: [
            {
              $group: {
                _id: { $hour: "$createdAt" },
                count: { $sum: 1 }
              }
            },
            { $sort: { _id: 1 } }
          ]
        }
      }
    ]);

    res.json({
      success: true,
      data: stats[0]
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};