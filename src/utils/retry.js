/**
 * Utility for retrying asynchronous operations with exponential backoff.
 */

export async function retryWithBackoff(fn, retries = 3, initialDelay = 1000) {
    let currentDelay = initialDelay;

    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === retries - 1) throw error;

            console.warn(`Attempt ${i + 1} failed. Retrying in ${currentDelay}ms...`, error);
            
            // Allow the function to customize the next wait time (e.g. Retry-After header)
            const waitTime = error.retryAfter ? error.retryAfter * 1000 : currentDelay;
            
            await new Promise(resolve => setTimeout(resolve, waitTime));
            
            // Exponential backoff
            currentDelay *= 2;
        }
    }
}
