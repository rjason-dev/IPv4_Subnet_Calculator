export function convertIpToInteger(ipAddress) {

    const octets = ipAddress.split(".");

    const firstOctet = Number(octets[0]) * (2 ** 24);
    const secondOctet = Number(octets[1]) * (2 ** 16);
    const thirdOctet = Number(octets[2]) * (2 ** 8);

    return firstOctet + secondOctet + thirdOctet + Number(octets[3]);
}

export function convertIntegerToIp(integer) {

    const firstOctet = Math.floor(integer / (2 ** 24));
    const remainder = integer % (2 ** 24);

    const secondOctet = Math.floor(remainder / (2 ** 16));
    const remainder2 = remainder % (2 ** 16);
    
    const thirdOctet = Math.floor(remainder2 / (2 ** 8));

    const fourthOctet = remainder2 % (2 ** 8);

    return [firstOctet, secondOctet, thirdOctet, fourthOctet].join(".");
}

export function generateSubnetMask(cidr) {

    let hostNetwork = "";

    for(let i = 0; i < cidr; i++) {
        
        hostNetwork += "1";

        if(i === 7 || i === 15 || i === 23)
            hostNetwork += ".";
    }

    let remainingBits = cidr;

    while(remainingBits < 32) {

        hostNetwork += "0";
        remainingBits++;

        if(remainingBits === 8 || remainingBits === 16 || remainingBits === 24)
            hostNetwork += ".";
    }

    return hostNetwork;

}

export function convertToIp(binaryIp) {

    const binaryOctets = binaryIp.split(".");

    let convertedIpAddress = "";

    for(let i = 0; i < binaryOctets.length; i++) {

        convertedIpAddress += String(parseInt(binaryOctets[i], 2));

        if(i !== 3)
            convertedIpAddress += ".";
    }
    return convertedIpAddress;
}

export function calculateNetworkAddress(ipAddress, cidr) {

    const subnetMaskAsInteger = convertIpToInteger (
        convertToIp(generateSubnetMask(cidr))
    );

    const ipAddressAsInteger = convertIpToInteger(ipAddress);

    const networkAddress = subnetMaskAsInteger & ipAddressAsInteger;

    return convertIntegerToIp(networkAddress >>> 0);
}

export function calculateBroadCastAddress(ipAddress, cidr) {

    const subnetMaskAsInteger = convertIpToInteger (
        convertToIp(generateSubnetMask(cidr))
    );

    const inverseSubnetMask = ~subnetMaskAsInteger >>> 0;

    const ipAddressAsInteger = convertIpToInteger(ipAddress);

    const broadCastAddress = inverseSubnetMask | ipAddressAsInteger;

    return (convertIntegerToIp(broadCastAddress >>> 0));
}

export function calculateTotalIpAddresses(cidr) {

    return 2 ** (32 - cidr);

}

export function calculateUsableHostCount(cidr) {

    if(cidr === 31)
        return 2;
    else if(cidr === 32)
        return 1;

    return calculateTotalIpAddresses(cidr) - 2;

}

export function calculateFirstUsableHost(ipAddress, cidr) {

    const networkAddressAsInteger = convertIpToInteger(
        calculateNetworkAddress(ipAddress, cidr)
    );

    if(cidr === 31 || cidr === 32)
        return convertIntegerToIp(networkAddressAsInteger);

    return convertIntegerToIp(networkAddressAsInteger + 1);

}

export function calculateLastUsableHost(ipAddress, cidr) {

    const broadcastAddressAsInteger = convertIpToInteger(
        calculateBroadCastAddress(ipAddress, cidr)
    );

    if(cidr === 31)
        return convertIntegerToIp(broadcastAddressAsInteger);
    else if(cidr === 32)
        return calculateNetworkAddress(ipAddress, cidr);

    return convertIntegerToIp(broadcastAddressAsInteger - 1);

}

export function convertIpToBinary(ipAddress) {

    const octets = ipAddress.split(".");

    let convertedIpAddress = "";

    for(let i = 0; i < octets.length; i++) {

        convertedIpAddress += (Number(octets[i]).toString(2)).padStart(8, "0");

        if(i !== 3)
            convertedIpAddress += ".";
    }

    return convertedIpAddress;
}