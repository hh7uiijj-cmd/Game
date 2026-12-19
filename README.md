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

## Deploy
โฟลเดอร์นี้ไม่มี `firebase.json` เพื่อไม่ให้ทับเว็บบอร์ดคะแนนเดิมที่ root ของ ft20-89c5b.web.app
คัดลอก `public/quiz/index.html` ไปไว้ในโปรเจกต์ hosting เดิม (`public/quiz/index.html`) แล้วรัน

```
firebase deploy --only hosting
```
