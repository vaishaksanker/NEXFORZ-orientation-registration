export const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";

export interface RegistrationPayload {
  name: string;
  class: string;
  phone: string;
  email: string;
}

export interface ApiResponse {
  success: boolean;
  duplicate?: boolean;
  message?: string;
}

export const submitRegistration = async (payload: RegistrationPayload): Promise<ApiResponse> => {
  // If placeholder URL is active, simulate realistic success
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL")) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { success: true };
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const text = await response.text();
      try {
        const data = JSON.parse(text);
        return {
          success: data.success === true,
          duplicate: data.duplicate === true,
          message: data.message,
        };
      } catch {
        return { success: true };
      }
    }
  } catch (error) {
    console.warn('Standard POST failed or blocked by CORS. Attempting no-cors fallback...', error);
  }

  // Fallback for Google Apps Script Web App CORS behavior
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return { success: true };
  } catch (err) {
    console.error('Submission failed:', err);
    throw err;
  }
};
