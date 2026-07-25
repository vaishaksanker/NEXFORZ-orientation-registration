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

  // Prepare URLSearchParams for 100% reliable cross-origin Google Apps Script delivery
  const formParams = new URLSearchParams();
  formParams.append('name', payload.name);
  formParams.append('class', payload.class);
  formParams.append('phone', payload.phone);
  formParams.append('email', payload.email);

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formParams,
    });
    return { success: true };
  } catch (err) {
    console.warn('Primary fetch submission failed, attempting JSON fallback...', err);
  }

  // Fallback using raw JSON payload
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify(payload),
    });
    return { success: true };
  } catch (err) {
    console.error('All submission attempts failed:', err);
    throw err;
  }
};
