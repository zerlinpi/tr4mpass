# Compatibility status and research scope

## Current evidence

| Device family | Read-only detection verified? | Functional support verified? | Evidence |
| --- | --- | --- | --- |
| A12 | Not established | No confirmed result; failure reported | Maintainer report; model, OS version and logs not provided |
| Other families | Not established here | Not established here | Historical README listings are not independent tests |

"Not established" means there is insufficient evidence, not that a device is necessarily incompatible. This document deliberately does not provide a device-security bypass test plan. A successful connection or model identification does not establish functional support or authorization.

## Safe, read-only observations

Use a device you own or are authorized to examine. The following observations do not require changing device security settings, installing firmware, sending crafted requests, or modifying any activation state.

- Device marketing model and chip family, if already known.
- OS version as shown in normal system settings, if accessible.
- Host OS and version.
- Whether the host's ordinary device management interface recognizes the connected device.
- Whether an error occurs during ordinary connection or model identification, with personal data removed.

If the device is not accessible through ordinary supported interfaces, record the observation as unavailable. Do not treat that as permission to circumvent security controls.

## Evidence requirements

Use separate statuses for observations: not tested, observed, failed, or unavailable. Note the observation date, source, and host OS. Do not infer device-level support from simulated tests or a successful compilation. Do not publish serial numbers, UDIDs, ECIDs, account details, activation records, credentials, or unredacted device logs.

For legitimate ownership or account recovery, use [Apple's official Activation Lock support](https://support.apple.com/en-us/108934).

See [CONTRIBUTING.md](../CONTRIBUTING.md) for research contributions and [SECURITY.md](../SECURITY.md) for disclosure.
