// Standalone offline educational module; no device I/O or network access.
const models = Object.freeze({
  "iPhone XR": "A12",
  "iPhone XS": "A12",
  "iPhone XS Max": "A12",
  "iPad Air (3rd generation)": "A12",
  "iPad mini (5th generation)": "A12",
  "iPad (8th generation)": "A12",
  "iPad Pro 11-inch (1st generation)": "A12X",
  "iPad Pro 12.9-inch (3rd generation)": "A12X",
  "iPad Pro 11-inch (2nd generation)": "A12Z",
  "iPad Pro 12.9-inch (4th generation)": "A12Z"
});
const fields = Object.freeze(["model","os_version","host_os","recognition"]);

export function validateReport(input) {
  if (input===null || typeof input!=="object" || Array.isArray(input)) {
    throw new Error("Expected a JSON object.");
  }
  const keys=Object.keys(input);
  if (keys.length!==fields.length || !keys.every(k=>fields.includes(k))) {
    throw new Error("Only the four documented fields are allowed.");
  }
  if (typeof input.model!=="string" || !Object.hasOwn(models,input.model)) {
    throw new Error("Unknown or unsupported marketing model.");
  }
  if (input.os_version!==null &&
      (typeof input.os_version!=="string" || !/^(?:[1-9]\d?)\.(?:0|[1-9]\d?)(?:\.(?:0|[1-9]\d?))?$/.test(input.os_version))) {
    throw new Error("OS version must be a numeric version or null.");
  }
  if (!["macOS","Linux","Windows","Other"].includes(input.host_os)) {
    throw new Error("Invalid host OS.");
  }
  if (!["not-tested","observed","failed","unavailable"].includes(input.recognition)) {
    throw new Error("Invalid recognition status.");
  }
  return {
    schema_version:1,
    model:input.model,
    chip_family:models[input.model],
    os_version:input.os_version,
    host_os:input.host_os,
    recognition:input.recognition,
    evidence:"self-reported",
    functional_support:"not-assessed"
  };
}

export function parseReport(raw) {
  if (typeof raw!=="string" || raw.length>4096) {
    throw new Error("Invalid or oversized report.");
  }
  let input;
  try { input=JSON.parse(raw); }
  catch { throw new Error("Invalid JSON."); }
  return validateReport(input);
}
