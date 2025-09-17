/**
 * Google Apps Script for Contact Form (Email Only)
 * 
 * Instructions:
 * 1. Go to https://script.google.com/
 * 2. Create a new project
 * 3. Replace the default code with this script
 * 4. Set the RECIPIENT_EMAIL below
 * 5. Deploy as a web app with execute permissions for "Anyone"
 * 6. Copy the web app URL and use it in your contact form
 */

// Recipient email for contact form notifications
const RECIPIENT_EMAIL = 'contact@curiospry.com';

/**
 * Handle POST requests from the contact form
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          error: 'Missing required fields: name, email, and message are required'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Generate a timestamp for this submission
    const timestamp = new Date();

    // Send the submission as an email instead of writing to Google Sheets
    var subject = '🚀 New Inquiry from ' + (data.name || 'a visitor') + (data.service ? ' · ' + data.service : '') + ' | Curiospry';
    
    // Plain-text fallback
    var body =
      'New contact form submission (' + timestamp.toISOString() + ')\n\n' +
      'Full Name: ' + (data.name || '') + '\n' +
      'Email: ' + (data.email || '') + '\n' +
      'Company: ' + (data.company || '') + '\n' +
      'Phone Number: ' + (data.phone || '') + '\n' +
      'Services Interested: ' + (data.service || '') + '\n\n' +
      'Message:\n' + (data.message || '');

    // HTML formatted body
    var htmlBody = '' +
      '<div style="font-family:Arial,Helvetica,sans-serif; line-height:1.6; color:#111">' +
        '<div style="padding:16px; background:#0ea5e9; color:#fff; border-radius:8px 8px 0 0">' +
          '<h2 style="margin:0; font-size:20px">New Contact Received</h2>' +
          '<div style="opacity:.9; font-size:12px">' + timestamp.toISOString() + '</div>' +
        '</div>' +
        '<table style="border-collapse:collapse; width:100%; max-width:640px; border:1px solid #e5e7eb; border-top:none">' +
          '<tbody>' +
            '<tr><td style="padding:10px; background:#f9fafb; width:180px; border-bottom:1px solid #eef2f7"><strong>Full Name</strong></td><td style="padding:10px; border-bottom:1px solid #eef2f7">' + (data.name || '') + '</td></tr>' +
            '<tr><td style="padding:10px; background:#f9fafb; border-bottom:1px solid #eef2f7"><strong>Email</strong></td><td style="padding:10px; border-bottom:1px solid #eef2f7">' + (data.email || '') + '</td></tr>' +
            '<tr><td style="padding:10px; background:#f9fafb; border-bottom:1px solid #eef2f7"><strong>Company</strong></td><td style="padding:10px; border-bottom:1px solid #eef2f7">' + (data.company || '') + '</td></tr>' +
            '<tr><td style="padding:10px; background:#f9fafb; border-bottom:1px solid #eef2f7"><strong>Phone Number</strong></td><td style="padding:10px; border-bottom:1px solid #eef2f7">' + (data.phone || '') + '</td></tr>' +
            '<tr><td style="padding:10px; background:#f9fafb"><strong>Services Interested</strong></td><td style="padding:10px">' + (data.service || '') + '</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<div style="margin-top:16px; padding:16px; background:#fafafa; border:1px solid #eee; border-radius:8px">' +
          '<div style="font-weight:bold; margin-bottom:8px">Message</div>' +
          '<div style="white-space:pre-wrap">' + (data.message || '') + '</div>' +
        '</div>' +
        '<div style="margin-top:18px; font-size:12px; color:#6b7280">Reply directly to this email to respond to the sender.</div>' +
      '</div>';

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      subject: subject,
      body: body,
      htmlBody: htmlBody,
      replyTo: data.email || undefined,
      name: 'Website Contact Form'
    });
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Form submitted successfully',
        timestamp: timestamp.toISOString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: 'Server error: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: 'Contact Form API is running',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Sheets-related helpers removed; email-only mode
