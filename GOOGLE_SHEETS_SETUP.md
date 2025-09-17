# Contact Form Integration Setup Guide (Email-only)

This guide shows how the contact form sends submissions directly to your email. The current configuration delivers each submission to `contact@curiospry.com` via Google Apps Script and does not write to Google Sheets.

## Step 1: Skip Google Sheets (email-only)

No sheet is required. You can delete or ignore any existing sheet. The Apps Script sends emails to `contact@curiospry.com`.

## Step 2: Create Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Delete the default code and paste the contents of `google-apps-script.js`
4. Ensure `RECIPIENT_EMAIL` in `google-apps-script.js` is set to your address (default is `contact@curiospry.com`).
5. Save the project (Ctrl+S or Cmd+S)
6. Name your project "Contact Form Handler"

## Step 3: Deploy as Web App

1. In your Google Apps Script project, click "Deploy" → "New deployment"
2. Click the gear icon ⚙️ next to "Type" and select "Web app"
3. Set the following options:
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click "Deploy"
5. Click "Authorize access" and follow the prompts
6. Copy the Web App URL (it will look like: `https://script.google.com/macros/s/ABC123.../exec`)

## Step 4: Update Your Website

1. Open `src/utils/contactForm.ts`
2. Replace `GOOGLE_APPS_SCRIPT_URL` in `src/utils/contactForm.ts` with your Web App URL from Step 3
3. Save the file

## Step 5: Test the Integration

1. Start your development server: `npm run dev`
2. Navigate to the contact form on your website
3. Fill out and submit the form
4. Check your Google Sheet - you should see the new submission with a timestamp

## Sheet Structure

The Google Sheet will automatically create columns for:
- **Timestamp**: When the form was submitted
- **Name**: Full name of the person
- **Email**: Email address
- **Company**: Company name (optional)
- **Phone**: Phone number (optional)
- **Service**: Service they're interested in (optional)
- **Message**: Their message

## Troubleshooting

### Not receiving emails
1. Confirm `RECIPIENT_EMAIL` is correct in `google-apps-script.js`
2. Verify the Web App URL in `contactForm.ts` is correct
3. Make sure the Google Apps Script is deployed with "Anyone" access
4. Check your Spam folder and mark messages as not spam

### Permission errors
1. Make sure you've authorized the Google Apps Script
2. Verify the script has permission to access your Google Sheet
3. Try redeploying the web app

### CORS errors
1. Make sure the Google Apps Script is deployed as a web app
2. Verify the deployment settings allow "Anyone" to access

## Security Notes

- The current setup allows anyone with the URL to submit to your endpoint
- Consider adding a simple shared secret or reCAPTCHA verification on the frontend
- The Google Apps Script validates required fields; the frontend validates email format

## Customization

You can modify the Google Apps Script to:
- Add additional validation
- Send email notifications
- Format the data differently
- Add more columns to the sheet
- Integrate with other Google services

## Support

If you encounter issues:
1. Check the Google Apps Script execution logs
2. Verify all URLs and IDs are correct
3. Test the web app URL directly in a browser
4. Check browser console for JavaScript errors
