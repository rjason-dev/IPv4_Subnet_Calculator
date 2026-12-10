function validateIpV4Format(ipAddress) {
    const octets = ipAddress.split(".");

    for (let i = 0; i < octets.length; i++) {

        const octet = Number(octets[i]);

        if (octet < 0 || octet > 255 || Number.isNaN(octet)) {
            return false;
        }
    }

    return octets.length === 4;
}

function validateCIDR(cidr) {

    if (cidr >= 0 && cidr <= 32) {
        return true;
    }

    return false;
}