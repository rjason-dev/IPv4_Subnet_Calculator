import { convertIpToInteger, convertIntegerToIp, generateSubnetMask, convertToIp, calculateNetworkAddress, calculateBroadCastAddress,
    calculateTotalIpAddresses, calculateUsableHostCount, calculateFirstUsableHost, calculateLastUsableHost, convertIpToBinary
 }
 from "../js/calculator.js";
import { describe, it, expect } from "vitest";

//Function to test the convertIpToInteger Function
describe("convertIpToInteger", () => {

    // Testing a middle value.
    it("should convert 192.168.1.10 to its integer value", () => {

        expect(convertIpToInteger("192.168.1.10")).toBe(3232235786);
    });

    // Testing at the max range.
    it("should convert 255.255.255.255 to its integer value", () => {

        expect(convertIpToInteger("255.255.255.255")).toBe(4294967295);
    });

    // Testing at the min range.
    it("should convert 0.0.0.0 to its integer value", () => {

        expect(convertIpToInteger("0.0.0.0")).toBe(0);
    });

});

//Function to test the convertIntegerToIp Function
describe("convertIntegerToIp", () => {

    // Testing a middle value.
    it("should convert 3232235786 to its IP value", () => {

        expect(convertIntegerToIp(3232235786)).toBe("192.168.1.10");
    });

    // Testing at the max range.
    it("should convert 4294967295 to its IP value", () => {

        expect(convertIntegerToIp(4294967295)).toBe("255.255.255.255");
    });

    // Testing at the min range.
    it("should convert 0 to its IP value", () => {

        expect(convertIntegerToIp(0)).toBe("0.0.0.0");
    });

});

describe("generateSubnetMask", () => {

    // Testing at the min range.
    it("should generate CIDR of /0 to a subnet mask based on the value", () => {

        expect(generateSubnetMask(0)).toBe("00000000.00000000.00000000.00000000");
    });

    // Testing at the middle range.
    it("should generate CIDR of /24 to a subnet mask based on the value", () => {
        
        expect(generateSubnetMask(24)).toBe("11111111.11111111.11111111.00000000");
    });

    // Testing at the max range.
    it("should generate CIDR of /32 to a subnet mask based on the value", () => {
        
        expect(generateSubnetMask(32)).toBe("11111111.11111111.11111111.11111111");
    });
});

describe("convertToIp", () => {

    // Testing a middle range.
    it("should convert binary to 192.168.1.10", () => {

        expect(convertToIp("11000000.10101000.00000001.00001010")).toBe("192.168.1.10");
    });

    // Testing the maximum range.
    it("should convert binary to 255.255.255.255", () => {

        expect(convertToIp("11111111.11111111.11111111.11111111")).toBe("255.255.255.255");
    });

    // Testing the minimum range.
    it("should convert binary to 0.0.0.0", () => {

        expect(convertToIp("00000000.00000000.00000000.00000000")).toBe("0.0.0.0");
    });
});

describe("calculateNetworkAddress", () => {

    it("should calculate the network address for a /24 subnet", () => {

        expect(calculateNetworkAddress("192.168.1.10", 24)).toBe("192.168.1.0");
    });

    it("should calculate the network address for a /16 subnet", () => {

        expect(calculateNetworkAddress("172.16.5.10", 16)).toBe("172.16.0.0");
    });

    it("should calculate the network address for a /8 subnet", () => {

        expect(calculateNetworkAddress("10.20.30.40", 8)).toBe("10.0.0.0");
    });

    it("should calculate the network address for /0", () => {
        
        expect(calculateNetworkAddress("192.168.1.10", 0)).toBe("0.0.0.0");
    });

});

describe("calculateBroadCastAddress", () => {

    it("should calculate the broadcast address for a /24 subnet", () => {

        expect(calculateBroadCastAddress("192.168.1.10", 24)).toBe("192.168.1.255");
    });

    it("should calculate the broadcast address for a /17 subnet", () => {

        expect(calculateBroadCastAddress("172.16.5.10", 17)).toBe("172.16.127.255");
    });

    it("should calculate the broadcast address for a /8 subnet", () => {

        expect(calculateBroadCastAddress("10.20.30.40", 8)).toBe("10.255.255.255");
    });

    // Testing the minimum CIDR prefix (/0).
    it("should calculate the broadcast address for /0", () => {
        expect(calculateBroadCastAddress("192.168.1.10", 0)).toBe("255.255.255.255");
    });
});

describe("calculateTotalIpAddresses", () => {

    it("should calculate the total IP addresses for /24", () => {

        expect(calculateTotalIpAddresses(24)).toBe(256);
    });

    it("should calculate the total IP addresses for /16", () => {

        expect(calculateTotalIpAddresses(16)).toBe(65536);
    });

    it("should calculate the total IP addresses for /30", () => {

        expect(calculateTotalIpAddresses(30)).toBe(4);
    });

    it("should calculate total IP addresses for /0", () => {
        expect(calculateTotalIpAddresses(0)).toBe(4294967296);
    });
});

describe("calculateUsableHostCount", () => {

    it("should calculate usable hosts for /24", () => {

        expect(calculateUsableHostCount(24)).toBe(254);
    });

    it("should calculate usable hosts for /30", () => {

        expect(calculateUsableHostCount(30)).toBe(2);
    });

    it("should calculate usable hosts for /31", () => {

        expect(calculateUsableHostCount(31)).toBe(2);
    });

    it("should calculate usable hosts for /32", () => {

        expect(calculateUsableHostCount(32)).toBe(1);
    });

    it("should calculate usable hosts for /0", () => {

        expect(calculateUsableHostCount(0)).toBe(4294967294);
    });
});

describe("calculateFirstUsableHost", () => {

    // Testing a middle range.
    it("should calculate the first usable host for /24", () => {

        expect(calculateFirstUsableHost("192.168.1.10", 24)).toBe("192.168.1.1");
    });

    // Testing a larger subnet.
    it("should calculate the first usable host for /16", () => {

        expect(calculateFirstUsableHost("172.16.5.10", 16)).toBe("172.16.0.1");
    });

    // Testing a small subnet.
    it("should calculate the first usable host for /30", () => {

        expect(calculateFirstUsableHost("192.168.1.10", 30)).toBe("192.168.1.9");
    });

    // Testing the /31 special case.
    it("should calculate the first usable host for /31", () => {

        expect(calculateFirstUsableHost("192.168.1.10", 31)).toBe("192.168.1.10");
    });

    // Testing the /32 special case.
    it("should calculate the first usable host for /32", () => {

        expect(calculateFirstUsableHost("192.168.1.10", 32)).toBe("192.168.1.10");
    });
});

describe("calculateLastUsableHost", () => {

    // Testing a middle range.
    it("should calculate the last usable host for /24", () => {

        expect(calculateLastUsableHost("192.168.1.10", 24)).toBe("192.168.1.254");
    });

    // Testing a larger subnet.
    it("should calculate the last usable host for /16", () => {

        expect(calculateLastUsableHost("172.16.5.10", 16)).toBe("172.16.255.254");
    });

    // Testing a small subnet.
    it("should calculate the last usable host for /30", () => {

        expect(calculateLastUsableHost("192.168.1.10", 30)).toBe("192.168.1.10");
    });

    // Testing the /31 special case.
    it("should calculate the last usable host for /31", () => {

        expect(calculateLastUsableHost("192.168.1.10", 31)).toBe("192.168.1.11");
    });

    // Testing the /32 special case.
    it("should calculate the last usable host for /32", () => {
        
        expect(calculateLastUsableHost("192.168.1.10", 32)).toBe("192.168.1.10");
    });
});

describe("convertIpToBinary", () => {

    // Testing a middle range.
    it("should convert 192.168.1.10 to binary", () => {

        expect(convertIpToBinary("192.168.1.10")).toBe("11000000.10101000.00000001.00001010");
    });

    // Testing the maximum range.
    it("should convert 255.255.255.255 to binary", () => {

        expect(convertIpToBinary("255.255.255.255")).toBe("11111111.11111111.11111111.11111111");
    });

    // Testing the minimum range.
    it("should convert 0.0.0.0 to binary", () => {

        expect(convertIpToBinary("0.0.0.0")).toBe("00000000.00000000.00000000.00000000");
    });
});