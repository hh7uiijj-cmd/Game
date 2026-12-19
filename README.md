# FT20 Quiz Control

ระบบเกมตอบคำถามแย่งคะแนน + คุมไลฟ์ สำหรับงานแฟนพันธุ์แท้จิตวิทยา ครั้งที่ 20
ทั้งระบบอยู่ในไฟล์เดียว: `public/quiz/index.html` (HTML + CSS + JS)

web app by Tanawat Sangnon

## หน้าในระบบ
| ลิงก์ | ใช้ทำอะไร |
|---|---|
| `/quiz/` | หน้าแอดมิน: เตรียมเกม · คุมเกม · เชื่อมต่อ/ลิงก์ OBS · ออกแบบ |
| `?view=live&room=…&db=…` | หน้าคุมไลฟ์ (PREVIEW → TAKE → PROGRAM) สำหรับเครื่องคนคุมไลฟ์ |
| `?view=program&clear=1&room=…&db=…` | จอไลฟ์ Program โปร่งใส ใส่ใน OBS อันเดียว (1920×1080) |
| `?view=board&clear=1&room=…&db=…` | เฉพาะบอร์ดคะแนน |
| `?view=stage` / `?view=scene` | จอเกม / ฉากรวม |

ลิงก์ทั้งหมดคัดลอกได้จากแท็บ **เชื่อมต่อ / ลิงก์ OBS** หลังเชื่อมห้อง


## สื่อในไลฟ์: วิดีโอ · เสียง · เอฟเฟกต์เปลี่ยนฉาก
หน้าคุมไลฟ์ › ④ จัดการสื่อ › ＋ 🎞 วิดีโอ / ＋ 🔊 เสียง แล้วใส่ไฟล์ได้ 3 ทาง
1. **โฟลเดอร์ media ของเว็บ (แนะนำ ฟรี ไฟล์ใหญ่ได้):** วางไฟล์ใน `public/media/` → `firebase deploy` → เลือกจากรายการในหน้าคุมไลฟ์
2. **อัปโหลดผ่านหน้าเว็บ:** ใช้ Firebase Storage (ต้องเปิด Storage และอัปเกรดเป็นแพ็กเกจ Blaze) แล้ววาง `storage.rules` ใน Console
3. **วางลิงก์ไฟล์** ที่เปิดได้จากเน็ต

- วิดีโออยู่ใน ① จอหลัก: เลือก → PREVIEW → TAKE · มีปุ่ม ⟲ เล่นใหม่ · ตั้งวนซ้ำ/ปิดเสียง/ระดับเสียงได้
- เสียงอยู่ในส่วน 🔊 เสียง: แตะ = เล่นทันทีบนไลฟ์ แตะซ้ำ = หยุด
- เอฟเฟกต์เปลี่ยนฉาก (ใต้ปุ่ม TAKE): ตัด · จาง · จางผ่าน · สไลด์ · ปาด · ปาดแถบแดง · ซูม · เบลอ · Stinger (วิดีโอเล่นทับแล้วตัดจอ)
- OBS: Browser Source ติ๊ก “Control audio via OBS” · vMix: Add Input › Web Browser · ใช้ลิงก์ Program อันเดียว

## OBS
Browser Source · Width 1920 · Height 1080 · **ปิด** “Shutdown source when not visible” และ “Refresh browser when scene becomes active”

## รหัสผ่าน
เปิดเว็บต้องใส่รหัสผ่านก่อนเป็นอย่างแรก (ครั้งเดียวต่อแท็บ) · ข้างในไม่มีการล็อกอื่น · ลิงก์จอ OBS (program / board / stage / scene ที่มี db=) ไม่ต้องใส่
รหัสเก็บเป็น SHA-256 ในโค้ด (`GATE_H`) — เปลี่ยนรหัสได้โดยแทนค่า hash ใหม่

> รหัสนี้กันคนเปิดหน้าควบคุมเท่านั้น ไม่ได้ล็อกฐานข้อมูล: ใครรู้ URL ฐานข้อมูลและรหัสห้องยังเขียนข้อมูลตรงได้ · อย่าเผยแพร่ลิงก์ที่มี `db=`

## ข้อมูลใน Firebase Realtime Database
| path | เนื้อหา |
|---|---|
| `rooms/{ห้อง}` | สถานะเกม |
| `rooms/{ห้อง}-live` | สถานะจอไลฟ์ |
| `rooms/{ห้อง}-gfx/{id}` | รูปกราฟิก |
| `backups/{ห้อง}` | สำรองข้อมูลอัตโนมัติ |
| `packs/` | ชุดงาน |
| `presence/{ห้อง}` | สัญญาณจอ OBS ออนไลน์ |

## Firebase project: `game-f57a0`
เว็บ: https://game-f57a0.web.app/quiz/ (หลัง deploy ครั้งแรก)

### ตั้งค่าครั้งแรก
1. Firebase Console › **Build › Realtime Database** › Create database (แนะนำ Singapore `asia-southeast1`) › คัดลอก URL ไว้ใช้ตอนเชื่อมห้อง

### Deploy (เว็บ + Rules ในคำสั่งเดียว)
```
npm i -g firebase-tools   # ครั้งแรก
firebase login            # ครั้งแรก
git pull
firebase deploy
```
`database.rules.json` เปิดอ่าน/เขียนเฉพาะ 4 path ที่ระบบใช้ (path อื่นปิด) และถูกตั้งให้อัตโนมัติตอน deploy

## Deploy อัตโนมัติ (GitHub Actions)
ทุกครั้งที่ push ขึ้น `main` เว็บจะขึ้น Firebase Hosting เอง (ไม่ต้องรัน `firebase deploy`)
ตั้งครั้งเดียว:
1. Firebase Console › ⚙ Project settings › **Service accounts** › **Generate new private key** → ได้ไฟล์ .json
2. GitHub repo › **Settings › Secrets and variables › Actions › New repository secret**
   - Name: `FIREBASE_SERVICE_ACCOUNT_GAME_F57A0`
   - Secret: วางเนื้อหาทั้งไฟล์ .json
3. ลบไฟล์ .json ออกจากเครื่อง (ห้าม commit ขึ้น repo)

ไฟล์ใน `public/media` ไม่ได้อยู่ใน GitHub → วิดีโอ/เสียงในโฟลเดอร์นั้นยังต้อง `firebase deploy` จากเครื่องตัวเอง
