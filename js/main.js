//Retrieving field element "objects"
const ipInput = document.getElementById("ipAddress");
const cidrInput = document.getElementById("cidr");
const calculateBtn = document.getElementById("calculateBtn");
const resultsContainer = document.getElementById("resultsContainer");

//Attaching an on click listener to the calculate button.
calculateBtn.addEventListener("click", function(){

    resultsContainer.textContent = "";

    if (cidrInput.value === "" || ipInput.value === "") {
        console.log("Please ensure IP & CIDR prefix fields are entered.");
        return;
    }

    if (!validateIpV4Format(ipInput.value)) {
        resultsContainer.textContent = "Invalid IPv4 address.";
        return;
    }

    if (!validateCIDR(Number(cidrInput.value))) {
        resultsContainer.textContent = "Invalid CIDR prefix.";
        return;
    }

    const ipAddress = ipInput.value;
    const cidr = Number(cidrInput.value);
});