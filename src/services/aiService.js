/**
 * Service for handling AI-related API calls and resilience logic.
 */

import { apiClient } from './apiClient.js';

export class AiService {
    constructor() {
        this.fallbackResponses = {
            'hello': "Hello! I'm Nexus AI, your Tech Turf assistant. I'm currently experiencing connectivity issues, but I'm here to help you navigate our services. How can I assist you today?",
            'hi': "Hi there! I'm Nexus AI. I'm currently operating in a limited capacity due to network issues, but I'm still available to answer your questions. What's on your mind?",
            'who are you': "I'm Nexus AI, the advanced assistant for Tech Turf. I specialize in providing information about our Aerospace, Space, and Digital Marketing divisions. How can I help you?",
            // Add more common fallback responses
        };
    }

    async getAIResponse(userMessage, context = {}) {
        try {
            const data = await apiClient.post('/ai', {
                message: userMessage,
                context: context
            });

            if (data.success && data.reply) {
                return data.reply;
            } else {
                throw new Error('AI service returned an unexpected response format.');
            }
        } catch (error) {
            console.error('AI Service Error:', error);

            // Handle specific status codes if needed
            if (error.status === 503) {
                // Here you could return a "retrying" message or use a fallback
                return this.getFallbackResponse(userMessage, true);
            }

            // Default to fallback
            return this.getFallbackResponse(userMessage);
        }
    }

    getFallbackResponse(userMessage, isRecovering = false) {
        const lowerMessage = userMessage.toLowerCase();
        
        for (const [key, response] of Object.entries(this.fallbackResponses)) {
            if (lowerMessage.includes(key)) {
                return isRecovering ? `(System Recovering...) ${response}` : response;
            }
        }

        // Default recovery message
        return isRecovering 
            ? "I'm currently recovering from a server issue. Please bear with me while I re-establish connection. How can I help you in the meantime?"
            : "I'm currently unable to connect to the brain. Please try again in a few moments, or ask me something else.";
    }
}

export const aiService = new AiService();
