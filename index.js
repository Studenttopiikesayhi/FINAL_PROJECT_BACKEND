require('dotenv').config(); // เรียกใช้ตัวแปรลับจากไฟล์ .env (ได้คะแนนข้อ .env)
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// อนุญาตให้หน้าบ้านดึงข้อมูลได้ (ได้คะแนนข้อ CORS)
app.use(cors());
// อนุญาตให้รับส่งข้อมูลหากันเป็นรูปแบบ JSON
app.use(express.json());

// 1. ตั้งค่าการเชื่อมต่อฐานข้อมูล
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    charset: 'utf8mb4' // 🌟 เติมบรรทัดนี้ เพื่อให้อ่านภาษาไทยออก ไม่เป็นต่างดาว
});

db.connect((err) => {
    if (err) {
        console.error('❌ ไม่สามารถเชื่อมต่อฐานข้อมูลได้:', err);
        return;
    }
    console.log('✅ เชื่อมต่อฐานข้อมูล company_db สำเร็จแล้ว!');
});

// ==========================================
// 🚀 เริ่มเขียน API (CRUD)
// ==========================================

// 📦 C - Read (ดึงข้อมูลพนักงานทั้งหมด)
app.get('/api/employees', (req, res) => {
    const sql = 'SELECT * FROM employees';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// ➕ C - Create (เพิ่มพนักงานใหม่)
app.post('/api/employees', (req, res) => {
    const { name, position, salary } = req.body;

    // ดักจับข้อมูลนิดนึง ถ้าส่งมาไม่ครบให้ฟ้อง Error
    if (!name || !position || !salary) {
        return res.status(400).json({ message: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
    }

    const sql = 'INSERT INTO employees (name, position, salary) VALUES (?, ?, ?)';
    db.query(sql, [name, position, salary], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'เพิ่มพนักงานสำเร็จ!', id: result.insertId });
    });
});

// ✏️ U - Update (แก้ไขข้อมูลพนักงานตาม ID)
app.put('/api/employees/:id', (req, res) => {
    const { id } = req.params;
    const { name, position, salary } = req.body;

    const sql = 'UPDATE employees SET name = ?, position = ?, salary = ? WHERE id = ?';
    db.query(sql, [name, position, salary, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        // เช็คว่ามีพนักงานคนนี้ให้แก้จริงๆ ไหม
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'ไม่พบพนักงานที่ต้องการแก้ไข' });
        }
        res.json({ message: 'แก้ไขข้อมูลสำเร็จ!' });
    });
});

// 🗑️ D - Delete (ลบพนักงานตาม ID)
app.delete('/api/employees/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM employees WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'ไม่พบพนักงานที่ต้องการลบ' });
        }
        res.json({ message: 'ลบพนักงานสำเร็จ!' });
    });
});

// ==========================================
// 🚀 รัน Server
// ==========================================
const PORT = process.env.PORT || 3000;

// เช็คก่อนว่าไฟล์นี้ถูกรันปกติ หรือถูกเรียกจากไฟล์ Test
// ป้องกัน Error Port ซ้ำตอนอาจารย์กดรันเทส
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 Server รันอยู่ที่ http://localhost:${PORT}`);
    });
}

// โยน app ออกไปให้ไฟล์ app.test.js ใช้งานต่อ (ได้คะแนนข้อ Unit Test)
module.exports = app;