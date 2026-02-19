async function getGoldPrice() {
    const apiKey = 'const apiKey = 'goldapi-519xvsmlt0085g-io;
    
    const headers = new Headers();
    headers.append("x-access-token", apiKey);
    headers.append("Content-Type", "application/json");

    try {
        // Get USD Price
        const response = await fetch("https://www.goldapi.io/api/XAU/USD", {
            method: 'GET',
            headers: headers
        });
        const data = await response.json();

        // Update USA Price
        document.getElementById('usa-price').innerText = "$" + data.price.toLocaleString();

        // Calculate India Price (Price per gram * 10 grams * Exchange Rate)
        // 31.1035 grams = 1 ounce. 83.5 is the approx USD to INR rate.
        const pricePerGram = data.price / 31.1035;
        const indiaPrice = (pricePerGram * 10 * 83.5).toFixed(0);
        
        document.getElementById('india-price').innerText = "₹" + Number(indiaPrice).toLocaleString();
        document.getElementById('update-time').innerText = "Last Updated: " + new Date().toLocaleTimeString();

    } catch (error) {
        console.error('Error:', error);
        alert("Could not update price. Check API key.");
    }
}

// Load price automatically when page opens
getGoldPrice();