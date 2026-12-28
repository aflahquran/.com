const SHEETS = {
  enroll: { name: "Students", prefix: "AQA", fields: ["student","father","guardian","dob","age","gender","whatsapp","email","country","city","address","course","mode","experience","timing","message","consent"],
    required: ["student","father","guardian","dob","age","gender","whatsapp","email","country","city","address","course","mode","consent"], status: "New" }
};
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return json({ ok: true, service: "Aflah forms" }); }
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents), c = SHEETS[d.type];
    if (!c) throw new Error("Invalid type");
    if (c.required.some(f => !String(d[f] || "").trim())) throw new Error("Missing fields");
    if (!/^\S+@\S+\.\S+$/.test(d.email)) throw new Error("Invalid email");
    if (!/^\+?[0-9 \-]{10,17}$/.test(d.whatsapp)) throw new Error("Invalid phone");
    if (!(Number(d.age) >= 3 && Number(d.age) <= 100)) throw new Error("Invalid age");
    lock.waitLock(10000);
    const cache = CacheService.getScriptCache(), key = String(d.requestId);
    if (cache.get(key)) return json({ ok: true, id: cache.get(key) });
    const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID"));
    let sh = ss.getSheetByName(c.name);
    if (!sh) { sh = ss.insertSheet(c.name); sh.appendRow(["ID", "Date"].concat(c.fields, "Status")); }
    const id = c.prefix + "-" + Utilities.getUuid().slice(0, 8).toUpperCase();
    // apostrophe: formula injection rokta hai aur phone ka 0 bachata hai
    const row = c.fields.map(f => d[f] ? "'" + String(d[f]).slice(0, 1000) : "");
    sh.appendRow([id, new Date()].concat(row, c.status));
    cache.put(key, id, 21600);
    return json({ ok: true, id: id });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: "Submission failed" });
  } finally { lock.releaseLock(); }
}
