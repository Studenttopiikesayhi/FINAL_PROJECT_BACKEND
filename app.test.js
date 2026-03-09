const request = require('supertest');
const app = require('./index'); // ดึงตัว Server ของเรามาทดสอบ

describe('✅ ทดสอบระบบ API พนักงาน (Employee CRUD)', () => {

    // เทสที่ 1: ลองดึงข้อมูลพนักงานทั้งหมด (GET)
    it('1. ควรจะดึงข้อมูลพนักงานทั้งหมดได้ (GET /api/employees)', async () => {
        const res = await request(app).get('/api/employees');

        expect(res.statusCode).toEqual(200); // ต้องตอบกลับว่า 200 OK
        expect(Array.isArray(res.body)).toBeTruthy(); // ข้อมูลที่ส่งมาต้องเป็น Array
    });

    // เทสที่ 2: ลองเพิ่มพนักงานใหม่ (POST)
    it('2. ควรจะเพิ่มพนักงานใหม่ได้ (POST /api/employees)', async () => {
        const newEmployee = {
            name: 'น้องเทส ระบบดี',
            position: 'QA Tester',
            salary: 18000
        };

        const res = await request(app).post('/api/employees').send(newEmployee);

        expect(res.statusCode).toEqual(201); // ต้องตอบกลับว่า 201 Created
        expect(res.body).toHaveProperty('message', 'เพิ่มพนักงานสำเร็จ!');
        expect(res.body).toHaveProperty('id'); // ต้องมี ID ของพนักงานใหม่ส่งกลับมา
    });

});