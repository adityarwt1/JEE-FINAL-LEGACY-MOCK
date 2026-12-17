const originalFetch = window.fetch;

window.fetch = async function (...args) {
    const url = String(args[0]);

    if (url.includes("/api/v1/test/user/test/")) {

        console.log("Intercepted:", url);

        const customResponse = {}

        return new Response(
            JSON.stringify(customResponse),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }

    return originalFetch.apply(this, args);
};