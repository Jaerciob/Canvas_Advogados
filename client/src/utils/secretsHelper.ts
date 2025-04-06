/**
 * Utility functions for checking and requesting secrets
 */

/**
 * Checks if the specified secrets exist in the environment
 * @param secretKeys Array of secret keys to check
 * @returns Object with keys as the secret names and boolean values indicating if they exist
 */
export async function check_secrets(secretKeys: string[]): Promise<Record<string, boolean>> {
  try {
    const response = await fetch('/api/check-secrets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ secretKeys }),
    });

    if (!response.ok) {
      throw new Error(`Error checking secrets: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error checking for secrets:', error);
    // Return all secrets as false if there was an error
    return secretKeys.reduce((acc, key) => ({ ...acc, [key]: false }), {});
  }
}

/**
 * Asks the user to provide API keys or other secrets
 * @param secretKeys Array of secret keys to request
 * @param message Message explaining why these secrets are needed
 * @returns Promise resolving to true if secrets were successfully added
 */
export async function ask_secrets(secretKeys: string[], message: string): Promise<boolean> {
  try {
    const response = await fetch('/api/ask-secrets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ secretKeys, message }),
    });

    if (!response.ok) {
      throw new Error(`Error requesting secrets: ${response.status}`);
    }

    const result = await response.json();
    return result.success || false;
  } catch (error) {
    console.error('Error requesting secrets:', error);
    return false;
  }
}