/**
 * Google AI Studio Gemini API Service
 * Handles image generation using the gemini-2.0-flash-exp model
 */

const API_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

/**
 * Convert file to base64 string
 * @param {File} file - The image file to convert
 * @returns {Promise<string>} Base64 encoded string
 */
export const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            // Remove the data URL prefix (e.g., "data:image/png;base64,")
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.onerror = (error) => reject(error);
    });
};

/**
 * Generate 3D exterior from 2D floor plan using Google Gemini API
 * @param {string} base64Image - Base64 encoded floor plan image
 * @param {string} apiKey - Google AI Studio API key
 * @param {string} customPrompt - Custom architectural style prompt
 * @returns {Promise<string>} URL of the generated image
 */
export const generateExteriorDesign = async (base64Image, apiKey, customPrompt = '') => {
    if (!apiKey) {
        throw new Error('API key is required. Please set VITE_GOOGLE_AI_API_KEY in your .env file.');
    }

    const defaultPrompt = 'Transform this 2D floor plan into a realistic 3D exterior architectural visualization with modern design, detailed materials, proper lighting, and photorealistic rendering';
    const promptText = customPrompt || defaultPrompt;

    try {
        const response = await fetch(`${API_ENDPOINT}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    role: 'user',
                    parts: [
                        { text: promptText },
                        {
                            inlineData: {
                                mimeType: 'image/jpeg',
                                data: base64Image
                            }
                        }
                    ]
                }],
                generationConfig: {
                    responseModalities: ["TEXT", "IMAGE"]
                }
            }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));

            // Handle specific error cases
            if (response.status === 401 || response.status === 403) {
                throw new Error('Invalid API key. Please check your Google AI Studio API key.');
            } else if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else if (response.status === 400) {
                throw new Error(errorData.error?.message || 'Invalid request. Please check your image format and size.');
            }

            throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
        }

        const data = await response.json();

        // Extract the generated image from the response
        // Gemini 2.0 Flash returns inlineData for images
        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
            for (const part of data.candidates[0].content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    // Construct the data URL
                    const mimeType = part.inlineData.mimeType || 'image/png';
                    return `data:${mimeType};base64,${part.inlineData.data}`;
                }
            }

            // If no image found but text exists, throw error
            const textPart = data.candidates[0].content.parts.find(p => p.text);
            if (textPart) {
                console.warn('Model returned text instead of image:', textPart.text);
                throw new Error('The model returned a text response instead of an image. Please try refining your prompt.');
            }
        }

        throw new Error('Unexpected API response format. Unable to extract generated image.');
    } catch (error) {
        // Network errors or other exceptions
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            throw new Error('Network error. Please check your internet connection and try again.');
        }

        throw error;
    }
};

/**
 * Validate uploaded file
 * @param {File} file - The file to validate
 * @returns {Object} Validation result with isValid and error message
 */
export const validateFile = (file) => {
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];

    if (!file) {
        return { isValid: false, error: 'No file selected' };
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
        return {
            isValid: false,
            error: 'Invalid file type. Please upload a PNG, JPG, or JPEG image.',
        };
    }

    if (file.size > MAX_SIZE) {
        return {
            isValid: false,
            error: `File size exceeds 10MB limit. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB.`,
        };
    }

    return { isValid: true, error: null };
};
