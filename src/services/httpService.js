export const httpPost = async (url, body) => {
    try {
        // Note: When sending FormData, we do NOT set 'Content-Type': 'application/json'.
        // The browser automatically sets it to 'multipart/form-data' with the boundary.
        
        const response = await fetch(url, {
            method: "POST",
            // headers: { ...authHeadersIfAny }, // We can add tokens here later
            body: body, 
        });

        // Parse the response
        const data = await response.json();

        // Return a consistent structure
        return {
            status: response.ok, // true if 200-299, false otherwise
            statusCode: response.status,
            data: data
        };

    } catch (error) {
        console.error("API Call Error:", error);
        return {
            status: false,
            error: error.message || "Network Error"
        };
    }
};