import { parseReport, validateReport } from "./report.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";

function runCases(parseReport,validateReport) {
  const sample={model:"iPhone XR",os_version:"18.7.1",host_os:"macOS",recognition:"observed"};
  const cases=[
    ["A12 model",()=>validateReport(sample).chip_family==="A12"],
    ["A12X model",()=>validateReport({...sample,model:"iPad Pro 11-inch (1st generation)"}).chip_family==="A12X"],
    ["A12Z model",()=>validateReport({...sample,model:"iPad Pro 11-inch (2nd generation)"}).chip_family==="A12Z"],
    ["Unknown OS accepted",()=>validateReport({...sample,os_version:null}).os_version===null],
    ["Not tested distinct from observed",()=>validateReport({...sample,recognition:"not-tested"}).recognition==="not-tested"],
    ["Detection is not functional support",()=>validateReport(sample).functional_support==="not-assessed"],
    ["Evidence is self-reported",()=>validateReport(sample).evidence==="self-reported"],
    ["Valid JSON round trip",()=>parseReport(JSON.stringify(sample)).model===sample.model],
    ["Unknown model rejected",()=>rejects(()=>validateReport({...sample,model:"unknown"}))],
    ["Prototype keys rejected",()=>rejects(()=>validateReport({...sample,model:"constructor"}))],
    ["Extra personal-data field rejected",()=>rejects(()=>validateReport({...sample,serial_number:"synthetic"}))],
    ["Missing field rejected",()=>rejects(()=>validateReport({model:sample.model}))],
    ["Malformed version rejected",()=>rejects(()=>validateReport({...sample,os_version:"18.7 extra"}))],
    ["Invalid host rejected",()=>rejects(()=>validateReport({...sample,host_os:"unknown"}))],
    ["Invalid status rejected",()=>rejects(()=>validateReport({...sample,recognition:"success"}))],
    ["Array rejected",()=>rejects(()=>validateReport([]))],
    ["Null rejected",()=>rejects(()=>validateReport(null))],
    ["Malformed JSON rejected",()=>rejects(()=>parseReport("{"))],
    ["Oversized input rejected",()=>rejects(()=>parseReport(" ".repeat(4097)))],
    ["Failed status preserved",()=>validateReport({...sample,recognition:"failed"}).recognition==="failed"],
    ["Unavailable status preserved",()=>validateReport({...sample,recognition:"unavailable"}).recognition==="unavailable"]
  ];
  function rejects(fn){try {fn();return false;} catch{return true;}}
  return cases.map(([name,fn])=>({name,passed:fn()}));
}

for (const result of runCases(parseReport, validateReport)) {
  test(result.name, () => assert.equal(result.passed, true));
}
