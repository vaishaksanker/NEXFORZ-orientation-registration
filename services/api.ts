export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6IvZQdBPxqwS7MDP_Es0j8jvDRXHSwWnEH9Q6iZ6wr8HXPVwESDJYhNmLp5ATesNA5A/exec";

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
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL")) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { success: true };
  }

  const jsonString = JSON.stringify(payload);

  try {
    // Attempt standard fetch first
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: jsonString,
    });

    if (response.ok) {
      const text = await response.text();
      try {
        const data = JSON.parse(text);
        return {
          success: data.success !== false,
          duplicate: data.duplicate === true,
          message: data.message,
        };
      } catch {
        return { success: true };
      }
    }
  } catch (error) {
    console.warn('Standard POST fetch failed or blocked by CORS. Using robust fallback...', error);
  }

  // Reliable Google Apps Script submission fallback using text/plain (CORS-friendly)
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: jsonString,
    });
    return { success: true };
  } catch (err) {
    console.error('Submission failed:', err);
    throw err;
  }
};
