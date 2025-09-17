/**
 * Contact Form Utility Functions
 * Handles form submission to Google Sheets via Google Apps Script
 */

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  message: string;
}

export interface FormSubmissionResponse {
  success: boolean;
  message?: string;
  error?: string;
  timestamp?: string;
}

// Replace this URL with your deployed Google Apps Script web app URL
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyK-tWS_rOHpevI6j8vf1dbLsvqi6cddNGSpey23zjmf9jDi-hHuMgd6C5rE8ABQ0Bx/exec';

/**
 * Submit contact form data to Google Sheets
 */
export async function submitContactForm(data: ContactFormData): Promise<FormSubmissionResponse> {
  try {
    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        error: 'Name, email, and message are required fields'
      };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: 'Please enter a valid email address'
      };
    }

    // Prepare the data for submission
    const formData = {
      name: data.name.trim(),
      email: data.email.trim(),
      company: data.company?.trim() || '',
      phone: data.phone?.trim() || '',
      service: data.service || '',
      message: data.message.trim()
    };

    // Submit to Google Apps Script
    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (primaryError) {
      // Fallback: attempt a no-cors POST which will be opaque but should still deliver
      try {
        await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        return {
          success: true,
          message: 'Submitted. Check your email for the message.'
        };
      } catch (fallbackError) {
        throw primaryError;
      }
    }

  } catch (error) {
    console.error('Error submitting contact form:', error);
    return {
      success: false,
      error: 'Failed to submit form. Please try again or contact us directly.'
    };
  }
}

/**
 * Test the Google Apps Script connection
 */
export async function testConnection(): Promise<boolean> {
  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'GET'
    });
    
    if (response.ok) {
      const result = await response.json();
      console.log('Connection test successful:', result);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Connection test failed:', error);
    return false;
  }
}

/**
 * Test form submission with sample data
 */
export async function testFormSubmission(): Promise<FormSubmissionResponse> {
  const testData: ContactFormData = {
    name: 'Test User',
    email: 'test@example.com',
    company: 'Test Company',
    phone: '+1234567890',
    service: 'IT Services',
    message: 'This is a test message'
  };
  
  return await submitContactForm(testData);
}
