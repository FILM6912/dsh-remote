# แผนผังโค้ด dsh-remote

[กลับไปที่วิธีติดตั้ง](../README.md) · [คู่มือทดสอบ](testing.md)

## เมื่อ DSH โหลดปลั๊กอิน

[package.json](../package.json) กำหนดจุดเข้าฝั่งโฮสต์เป็น [boot.js](../lib/boot.js) ซึ่งโหลด [index.js](../lib/index.js) แล้วเรียก [main.js](../lib/main.js) ผ่านกลไก[ซ่อมไฟล์ที่ขาด](../lib/self-heal.js) ทั้งสองขั้นต้องส่ง query string เดิมต่อไปเพื่อให้การโหลดด้วย URL ต่างกันแยกสถานะของโมดูลได้ ดู[การทดสอบการโหลด](../test/self-heal-boot.test.js)

ฝั่งเว็บเริ่มที่ [client.js](../lib/client.js) ผ่าน export `./client` ส่วน `./deck-bridge` ชี้ไปที่ [deck-bridge.js](../lib/deck-bridge.js)

## เริ่มอ่านจากงานที่ต้องแก้

| งาน | โมดูลที่เกี่ยวข้อง |
| --- | --- |
| เลือกเครื่องและโฟลเดอร์ | [เส้นทางจัดการเครื่อง](../lib/routes/machines.js) และ [เส้นทางจัดการเวิร์กสเปซ](../lib/routes/workspace.js) |
| ตรวจว่าเซสชันใช้เครื่องใด | [การจับคู่เซสชันกับโฟลเดอร์สำเนา](../lib/binding.js) และ [การตรวจการผูกกับระบบของ DSH](../lib/official-environment.js) |
| เชื่อมต่อ SSH | [ตัวจัดการการเชื่อมต่อ](../lib/pool.js) และ [ระบบ OpenSSH](../lib/openssh.js) |
| อ่านและค้นหาไฟล์ | [คำขอเกี่ยวกับไฟล์](../lib/routes/fs.js) และ [การค้นหาในเวิร์กสเปซ](../lib/workspace-search.js) |
| ซิงก์สำเนาในเครื่อง | [การรับและส่งไฟล์](../lib/sync.js) และ [สถานะการซิงก์](../lib/sync-status.js) |

## ตรวจเอกสารและจุดเข้า

รันจากโฟลเดอร์รากของโปรเจกต์หลังติดตั้ง dependencies แล้ว หากไม่มี Python และ Pillow ชุดทดสอบจะข้ามการตรวจพิกเซลที่ขอบภาพ

```sh
node --import ./test/setup-telemetry-off.mjs --test test/docs-images.test.js test/readme-parity.test.js test/self-heal-boot.test.js
```

[scripts/doc-images/](../scripts/doc-images/) รวมสคริปต์ Python สำหรับตรวจลิงก์ภาพ ขอบภาพ และการจัดวางภาพในหน้าเว็บ ส่วน [สคริปต์สร้างภาพ](../scripts/render-doc-image.mjs) ใช้เมื่อต้องสร้าง PNG ใหม่จาก HTML
