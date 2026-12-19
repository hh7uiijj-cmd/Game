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

## OBS
Browser Source · Width 1920 · Height 1080 · **ปิด** “Shutdown source when not visible” และ “Refresh browser when scene becomes active”

## ข้อมูลใน Firebase Realtime Database
| path | เนื้อหา | สิทธิ์ (ตาม Rules ที่แนะนำ) |
|---|---|---|
| `rooms/{ห้อง}` | สถานะเกม | อ่านทุกคน · เขียนเฉพาะแอดมิน |
| `rooms/{ห้อง}-live` | สถานะจอไลฟ์ | อ่านทุกคน · เขียนเฉพาะแอดมิน |
| `rooms/{ห้อง}-gfx/{id}` | รูปกราฟิก | อ่านทุกคน · เขียนเฉพาะแอดมิน |
| `backups/{ห้อง}` | สำรองข้อมูลอัตโนมัติ | แอดมินเท่านั้น |
| `packs/` | ชุดงาน | แอดมินเท่านั้น |
| `presence/{ห้อง}` | สัญญาณจอ OBS ออนไลน์ | อ่าน/เขียนทุกคน (ข้อมูลเล็ก) |
| `admins/{uid}` | รายชื่อแอดมิน (ตั้งเองใน Console) | — |

Rules ฉบับเต็มคัดลอกได้จากการ์ด **🔒 ล็อกระบบ** ในแท็บเชื่อมต่อ (ใส่ UID ให้อัตโนมัติ)

## Firebase project: `game-f57a0`
เว็บ: https://game-f57a0.web.app/quiz/ (หลัง deploy ครั้งแรก)

### ตั้งค่าครั้งแรก
1. Firebase Console › **Build › Realtime Database** › Create database (แนะนำ Singapore `asia-southeast1`) › คัดลอก URL ไว้ใช้ตอนเชื่อมห้อง
2. **Authentication** › Sign-in method › เปิด Email/Password › Users › Add user (บัญชีแอดมิน)
3. Authentication › Settings › User actions › ปิด **Enable create (sign-up)**
4. เปิดเว็บ › แท็บเชื่อมต่อ › เชื่อมห้อง › เข้าสู่ระบบ › คัดลอก UID
5. Realtime Database › Data › เพิ่ม `admins/<UID>` = `true`

### Deploy (เว็บ + Rules ในคำสั่งเดียว)
```
npm i -g firebase-tools   # ครั้งแรก
firebase login            # ครั้งแรก
git pull
firebase deploy
```
`database.rules.json` ในโฟลเดอร์นี้คือ Rules ที่ล็อกระบบ จะถูกตั้งให้อัตโนมัติตอน deploy
ถ้ายังไม่ได้ทำขั้นที่ 5 ให้ deploy เฉพาะเว็บก่อนด้วย `firebase deploy --only hosting` ไม่งั้นจะเขียนข้อมูลไม่ได้
