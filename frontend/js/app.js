async function checkBackendConnection() {
    const statusElement = document.getElementById("status");

    try {
        const response = await fetch("/api/status");
        const data = await response.json();

        statusElement.textContent = data.status;
    } catch (error) {
        statusElement.textContent = "Backend connection failed!";
        console.error(error);
    }
}

checkBackendConnection();