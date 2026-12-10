function validateIpV4Format(ipAddress) {
    const octets = ipAddress.split(".");

    for (let i = 0; i < octets.length; i++) {

        if (octets[i].trim() === "" || !/^\d+$/.test(octets[i])) {
            return false;
        }
        const octet = Number(octets[i]);

        if (octet < 0 || octet > 255 || Number.isNaN(octet)) {
            return false;
        }
    }

    return octets.length === 4;
}

function validateCIDR(cidr) {

    if (Number.isInteger(cidr) && cidr >= 0 && cidr <= 32) {
        return true;
    }

    return false;
}