function convertIpToInteger(ipAddress) {
    const octets = ipAddress.split(".");

    const firstOctet = Number(octets[0]) * (2 ** 24);
    const secondOctet = Number(octets[1]) * (2 ** 16);
    const thirdOctet = Number(octets[2]) * (2 ** 8);

    return firstOctet + secondOctet + thirdOctet + Number(octets[3]);
}