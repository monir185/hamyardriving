import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { UAParser } from "ua-parser-js";

export async function getDeviceInfo() {

    const fp = await FingerprintJS.load();

    const result = await fp.get();

   const parser = new UAParser();

    const ua = parser.getResult();

    const browser =

        `${ua.browser.name} ${ua.browser.version}`;

    const os =

        `${ua.os.name} ${ua.os.version}`;

    const device =

        ua.device.vendor

            ? `${ua.device.vendor} ${ua.device.model}`

            : "Desktop";

    return {

        fingerprint: result.visitorId,

        browser,

        device,

        os,

    };

}