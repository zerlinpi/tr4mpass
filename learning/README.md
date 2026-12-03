# Offline A12-family observation reports

This isolated Node.js 20+ example validates manually entered, non-sensitive observations and demonstrates input validation, deterministic error handling and unit testing. It does not import the C application, discover devices, communicate over USB, contact Apple, modify activation state or determine whether a device-security operation works.

Run the independent tests from the repository root:

```sh
node --test learning/report.test.mjs
```

Supply a JSON file of your own non-sensitive observations via standard input:

```sh
node learning/cli.mjs < observation.json
```

Example (synthetic data only):

```json
{
  "model": "iPhone XR",
  "os_version": null,
  "host_os": "macOS",
  "recognition": "not-tested"
}
```

Only these four fields are accepted. Use a documented marketing model from the table in report.mjs, a numeric OS version or null, one of macOS / Linux / Windows / Other, and one of not-tested / observed / failed / unavailable. "Observed" describes ordinary host recognition reported by the observer, not a verified hardware capability. The chip family is a lookup from the supplied marketing model, not live hardware detection. Every accepted record explicitly marks functional support as not assessed. Unknown fields are rejected; errors do not echo input. No serial numbers, account details, or device logs are required.

Exit status 0 indicates that a report passed schema validation; 2 indicates invalid input. Neither status means the connected device is supported. The CLI reads at most 4097 bytes. The tests exercise synthetic observations only, without a device.

The original application is unchanged. Do not integrate this example with security-sensitive device operations.
