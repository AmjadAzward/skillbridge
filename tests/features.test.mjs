import test from "node:test"
import assert from "node:assert/strict"
import {streak,reminders,validTools,newApplication} from "../lib/tools.ts"
test("calendar streak survives midnight and expires after a missed day",()=>{
 const days=["2025-12-31","2026-01-01","2026-01-01","2026-01-05"]
 assert.deepEqual(streak(days,"2026-01-02"),{current:2,best:2})
 assert.deepEqual(streak(days,"2026-01-03"),{current:0,best:2})
 assert.deepEqual(streak(days,"2026-01-05"),{current:1,best:2})
})
test("saved deadlines and active follow-ups through seven days",()=>{
 const a={...newApplication("Example","Developer"),deadline:"2026-01-08",followUp:"2026-01-01"}
 assert.equal(reminders([a],"2026-01-01").length,2)
 assert.equal(reminders([{...a,stage:"Applied"}],"2026-01-01").length,1)
 assert.equal(reminders([{...a,stage:"Rejected"}],"2026-01-01").length,0)
 assert.equal(reminders([a],"2025-12-31").length,1)
})
test("workspace supports old records and rejects bad dates and invalid styles",()=>{
 const a=newApplication("Example","Developer")
 const ok=data=>validTools(data,[],[])
 assert.ok(ok({applications:[a],resumeStyle:"Technical",challengeDays:["2024-02-29"]}))
 assert.equal(ok({applications:[{...a,deadline:"2026-02-29"}]}),false)
 assert.equal(ok({resumeStyle:"invalid"}),false)
 assert.equal(ok({challengeDays:["2026-01-02","2026-01-02"]}),false)
})
