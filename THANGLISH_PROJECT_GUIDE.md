# Stock Price Prediction Project - Thanglish Guide
## ไกด์การใช้โปรเจคทั้ง 3 หน้า

---

## 📄 **PAGE 1: โปรเจคคืออะไร และเริ่มต้นยังไง**

### **PROJECT OVERVIEW - โปรเจคนี้ทำอะไร**

Stock Price Prediction Project นี้เป็น **เว็บแอปพลิเคชัน** ที่ช่วยให้คุณสามารถ:
- ทำนายราคาหุ้นในอนาคต (Future prices)
- ดูข้อมูลหุ้นย้อนหลัง 5 ปี (Historical data)
- เปรียบเทียบหุ้นหลายตัว (Multi-stock comparison)
- วิเคราะห์ผลการทำนาย (Prediction analysis)

### **วิธีการทำงาน - How It Works**

**1. ดึงข้อมูลหุ้น (Data Collection)**
```
คุณพิมพ์ "AAPL" → แอปตรวจสอบ Yahoo Finance → ได้ข้อมูลราคาหุ้น 5 ปี
ข้อมูลที่ได้: วันที่, Open, High, Low, Close, Volume
```

**2. ทำความสะอาดข้อมูล (Data Preprocessing)**
```
ข้อมูลดิบ → ตรวจสอบค่าหายไป (Missing values)
         → ปรับปรุงวันที่ให้เป็นรูปแบบเดียว
         → ปรับขนาดตัวเลข (Normalize) ให้อยู่ในช่วง 0-1
         → ข้อมูลสะอาด ✓
```

**3. แบ่งข้อมูล (Data Split)**
```
ข้อมูลทั้งหมด 1,250 วัน
         ↓
80% = 1,000 วัน สำหรับ Train (สอนโมเดล)
20% = 250 วัน สำหรับ Test (ทดสอบโมเดล)
```

**4. เทรนโมเดล (Train Model)**
```
Linear Regression Model จะเรียนรู้:
"ถ้าราคาเมื่อวานมี X → ราคาวันนี้จะมี Y"

สูตร: Price = (Slope × Days) + Intercept
```

### **เริ่มใช้งาน - Getting Started**

```
1. เข้าเว็บไซต์ → https://019c17f4-a239-78c1-a722-a33e1b66b919.arena.site/

2. หน้าจอแรกจะเห็น:
   ☐ ช่องใส่ชื่อหุ้น (Stock Symbol)
   ☐ ปุ่ม Predict (คลิกเพื่อทำนาย)
   ☐ Advanced Options (ตัวเลือกเพิ่มเติม)

3. พิมพ์ชื่อหุ้น เช่น:
   - "AAPL" (Apple)
   - "GOOGL" (Google)
   - "MSFT" (Microsoft)
   - "AMZN" (Amazon)

4. คลิก "Predict" → รอสักครู่ → ดูผลลัพธ์
```

### **ตัวอย่างการใช้งาน - Example**

```
INPUT: AAPL (หุ้น Apple)
       ↓
PROCESSING: ดึงข้อมูล 5 ปี → ประมวลผล → เทรนโมเดล
       ↓
OUTPUT: 
   MAE: 2.45 (ผิดพลาดเฉลี่ย $2.45)
   RMSE: 3.12 (Root Mean Squared Error)
   R² Score: 0.92 (โมเดลถูกต้อง 92%)
   + กราฟแสดงราคาจริง vs ราคาทำนาย
```

---

## 📄 **PAGE 2: ส่วนประกอบหลักของโปรเจค**

### **MAIN COMPONENTS - ส่วนประกอบสำคัญ**

#### **1. Data Collection Module (ส่วนดึงข้อมูล)**

```typescript
ทำงานอย่างไร:
├─ ต่อเชื่อมกับ Yahoo Finance API
├─ ขอข้อมูลราคาหุ้น 5 ปีย้อนหลัง
├─ ได้ข้อมูล: Date, Open, High, Low, Close, Volume
└─ ถ้า API ขัดข้อง → ใช้ข้อมูลสมมติแทน (Fallback)

เช่น Apple (AAPL):
วันที่         Open    High    Low     Close   Volume
2024-01-01    150.5   151.8   149.2   150.8   50M
2024-01-02    150.8   152.1   150.1   151.5   52M
...
```

#### **2. Data Preprocessing (ทำความสะอาดข้อมูล)**

```
ขั้นตอน A: ตรวจหาค่าหายไป (Missing Values)
  ถ้าบางวันไม่มีข้อมูล → ใช้ข้อมูลวันก่อนหน้า (Forward Fill)
  
ขั้นตอน B: ปรับปรุงรูปแบบวันที่
  "2024-01-01" → Date Object ที่ JavaScript เข้าใจได้
  
ขั้นตอน C: Normalize ตัวเลข
  ราคา: 100-200 → ปรับเป็น 0-1 ช่วง
  ทำให้โมเดล ML เรียนรู้ได้ดีขึ้น
  สูตร: (ค่า - ค่าต่ำสุด) / (ค่าสูงสุด - ค่าต่ำสุด)

ขั้นตอน D: สร้าง Features
  ใช้ราคา Close ย้อนหลัง เป็น input
  ราคาวันถัดไป เป็น target output
  เช่น: X = [150, 151, 152] → Y = 153
```

#### **3. Machine Learning Model (โมเดล)**

```
Linear Regression - สมการเส้นตรง

สูตร: y = mx + b
      y = ราคาหุ้นทำนาย
      m = Slope (ความชัน)
      x = Days (จำนวนวันที่ผ่านไป)
      b = Intercept (ค่าตัดแกน)

วิธีหา m และ b:
1. คำนวณค่าเฉลี่ย (mean) ของ x และ y
2. หา Covariance (ความสัมพันธ์)
3. หา Variance (ความกระจายตัว)
4. m = Covariance / Variance
5. b = mean_y - (m × mean_x)

ผลลัพธ์:
Price = 0.5 × Days + 150
(ราคาเพิ่มขึ้น $0.50 ต่อวัน + ราคาเริ่มต้น $150)
```

#### **4. Model Evaluation (ประเมินผล)**

```
ที่ใช้วัดความถูกต้อง:

MAE (Mean Absolute Error)
├─ คำนวณ: เฉลี่ยความต่างระหว่างราคาจริง vs ทำนาย
├─ สูตร: MAE = Σ|actual - predicted| / n
├─ ตัวอย่าง: MAE = 2.45 → เฉลี่ยพลาด $2.45

RMSE (Root Mean Squared Error)
├─ คล้าย MAE แต่ให้น้ำหนักมากขึ้นกับข้อผิดพลาดใหญ่
├─ สูตร: RMSE = √(Σ(actual - predicted)² / n)
├─ ตัวอย่าง: RMSE = 3.12 → ความผิดพลาดที่รุนแรง $3.12

R² Score (Coefficient of Determination)
├─ บอกว่า "โมเดลอธิบายข้อมูลได้กี่เปอร์เซนต์"
├─ 0-1 หรือ 0-100%
├─ ตัวอย่าง: R² = 0.92 → โมเดลถูกต้อง 92% ✓

Training Accuracy
├─ ความถูกต้องบนข้อมูล Training
├─ ตัวอย่าง: 94% → โมเดลจำข้อมูล Training ได้ 94%
```

#### **5. Visualization (แสดงผลกราฟ)**

```
แสดง 2 กราฟ:

กราฟที่ 1: Actual vs Predicted Prices
├─ เส้นสีน้ำเงิน = ราคาจริง (Actual)
├─ เส้นสีส้ม = ราคาทำนาย (Predicted)
├─ เห็นได้ว่าโมเดลทำนายเบี่ยงเบนมากน้อยแค่ไหน
└─ ขยายได้ (Interactive)

กราฟที่ 2: Prediction Errors
├─ แท่งสีแดง = ข้อผิดพลาด ขนาดของข้อผิดพลาด
├─ สูงขึ้น = ข้อผิดพลาดมากขึ้น
└─ ช่วยเห็นจุดที่โมเดลประมาณไม่ดี
```

---

## 📄 **PAGE 3: ฟีเจอร์พิเศษ และวิธีใช้งาน**

### **12 EXTRA FEATURES - ฟีเจอร์พิเศษ 12 อย่าง**

#### **1. Future Price Forecasting (ทำนายราคาในอนาคต)**

```
Advanced Options → Forecast Horizon (1-365 days)

ทำงาน:
├─ เลือกจำนวนวันที่ต้องการ (เช่น 30 วัน)
├─ โมเดลใช้สูตรที่เรียนรู้ได้
├─ คำนวณราคา 30 วันข้างหน้า
└─ แสดงราคาทำนายในตาราง

ตัวอย่าง:
วันที่        ราคาทำนาย
2024-12-01   155.20
2024-12-02   155.70
2024-12-03   156.20
```

#### **2. Multi-Stock Comparison (เปรียบเทียบหุ้นหลายตัว)**

```
ปุ่ม "Compare 6 Major Stocks"

ทำงาน:
├─ เลือกหุ้น 6 ตัวโดยอัตโนมัติ:
│  - AAPL (Apple)
│  - GOOGL (Google)
│  - MSFT (Microsoft)
│  - AMZN (Amazon)
│  - TSLA (Tesla)
│  - META (Meta)
├─ ประมวลผลทั้งหมดพร้อมกัน
├─ แสดงตารางเปรียบเทียบ
└─ เห็นความต่างระหว่างหุ้น

ผลลัพธ์:
Stock   MAE    RMSE   R²    Accuracy
AAPL    2.45   3.12   0.92  94%
GOOGL   3.21   4.05   0.88  91%
MSFT    2.89   3.65   0.90  93%
```

#### **3. CSV Export (ส่งออกข้อมูล)**

```
ปุ่ม "Export Results"

ทำงาน:
├─ สร้างไฟล์ CSV (Excel format)
├─ เก็บวันที่, ราคาจริง, ราคาทำนาย
├─ ดาวน์โหลดไปใช้ได้เลย
└─ เปิดด้วย Excel, Google Sheets, หรือโปรแกรมอื่น

ไฟล์ CSV:
Date,Actual,Predicted,Error
2024-01-01,150.50,150.25,0.25
2024-01-02,151.00,151.45,-0.45
```

#### **4. Advanced Options (ตัวเลือกขั้นสูง)**

```
คลิก "Advanced Options" เพื่อ:

☐ ตั้งค่า Forecast Horizon (1-365 วัน)
☐ ดูสถิติรายละเอียด
☐ เลือกหุ้นหลายตัว
☐ ตั้งค่าการแสดงผล
└─ คลิก "Apply Settings" บันทึกการตั้ง
```

#### **5. Interactive Metrics Dashboard (แdashboard ข้อมูล)**

```
แสดง 4 การ์ดหลัก:

📊 Card 1: MAE (ผิดพลาด)
   ยิ่งต่ำยิ่งดี
   ตัวอย่าง: 2.45 (ดี ✓)

📊 Card 2: RMSE (ผิดพลาดรุนแรง)
   ยิ่งต่ำยิ่งดี
   ตัวอย่าง: 3.12 (ดี ✓)

📊 Card 3: R² Score (ความถูกต้อง %)
   ยิ่งสูงยิ่งดี (0.0-1.0)
   ตัวอย่าง: 0.92 = 92% ✓

📊 Card 4: Training Accuracy
   ยิ่งสูงยิ่งดี
   ตัวอย่าง: 94% ✓
```

#### **6. Enhanced Visualizations (กราฟสวยงาม)**

```
เทคนิค:
├─ Gradient colors (สีไล่ระดับ)
├─ Smooth animations (แอนิเมชันนุ่ม)
├─ Interactive tooltips (คำแนะนำเมื่อ hover)
├─ Responsive design (เหมาะกับขนาดจอ)
└─ Dark theme (ธีมมืด สวยงาม)
```

#### **7-9. Collapsible Sections (4 ส่วนขยายได้)**

```
คลิกเพื่อขยาย/ซ่อน:

📚 "How It Works"
   ├─ อธิบายขั้นตอนการทำงาน
   ├─ สูตร Linear Regression
   ├─ วิธีแบ่งข้อมูล
   └─ ข้อจำกัดของโมเดล

📊 "Model Statistics"
   ├─ MAE, RMSE, R² Score
   ├─ Training/Testing accuracy
   ├─ Data points ทั้งหมด
   └─ ช่วงวันที่

💡 "Tips & Best Practices"
   ├─ หุ้นไหนง่ายทำนาย
   ├─ หุ้นไหนยากทำนาย
   ├─ ตัวแปรที่ส่งผล
   └─ ขีดจำกัดของ ML

⚙️ "Model Details"
   ├─ Slope และ Intercept
   ├─ Data preprocessing steps
   ├─ Formula ที่ใช้
   └─ Technical specifications
```

#### **10. Beautiful Dark UI (ธีมมืด)**

```
ดีไซน์:
├─ Gradient สีน้ำเงิน-ม่วง
├─ ฟอนต์ cleaner ใหญ่
├─ ไอคอนสวยงาม
├─ Spacing ที่สวย
├─ Dark background (สบายตา)
└─ สีตัดกันดี (Good contrast)

Colors:
└─ Primary: #3B82F6 (น้ำเงิน)
└─ Secondary: #8B5CF6 (ม่วง)
└─ Accent: #10B981 (เขียว)
└─ Error: #EF4444 (แดง)
```

#### **11. Error Handling (จัดการข้อผิดพลาด)**

```
ถ้าเกิดปัญหา:

❌ "Invalid stock symbol"
   → ให้ใส่ชื่อหุ้นที่ถูกต้อง เช่น AAPL

❌ "No data available"
   → เว็บของ Yahoo Finance อาจขัดข้อง
   → ลองใหม่หลังสักครู่

❌ "Network error"
   → เช็คการเชื่อมต่ออินเทอร์เน็ต
   → ลองสัญญาณ WiFi ใหม่

✓ "Success"
   → ข้อมูลโหลดเสร็จ แสดงผลได้
```

#### **12. Responsive Design (เหมาะทุกจอ)**

```
ใช้ได้บน:
├─ 📱 โทรศัพท์มือถือ (Mobile)
│  └─ ตั้งแต่ 320px ขึ้นไป
├─ 📱 แท็บเล็ต (Tablet)
│  └─ 768px - 1024px
└─ 🖥️  คอมพิวเตอร์ (Desktop)
   └─ 1024px ขึ้นไป

ทั้งหมด:
├─ กดได้ง่าย
├─ อ่านได้ชัด
├─ กราฟมองเห็นดี
└─ ใช้งานเหมือนกันทั้งหมด
```

### **HOW TO USE - วิธีใช้งานทีละขั้น**

```
ขั้นที่ 1: เข้าเว็บ
   URL: https://019c17f4-a239-78c1-a722-a33e1b66b919.arena.site/
   
ขั้นที่ 2: เลือกหุ้น
   ☐ AAPL, GOOGL, MSFT, AMZN, TSLA, META
   ☐ หรือพิมพ์ชื่อใด ๆ
   
ขั้นที่ 3: คลิก Predict
   ⏳ รอ 2-5 วินาที
   
ขั้นที่ 4: ดูผล
   📊 กราฟและสถิติปรากฏขึ้น
   
ขั้นที่ 5: สำรวจเพิ่มเติม
   ☐ คลิก "Advanced Options"
   ☐ ขยาย "How It Works"
   ☐ กดปุ่ม "Compare 6 Stocks"
   ☐ คลิก "Export Results"
```

### **IMPORTANT NOTES - จุดสำคัญที่ต้องรู้**

```
⚠️ นี่คือการเรียนรู้เท่านั้น
   └─ ไม่ใช่คำแนะนำการลงทุน

⚠️ Linear Regression เป็นแบบจำลองง่าย ๆ
   └─ ตลาดหุ้นมีความซับซ้อนมากกว่า

⚠️ ข้อมูลอาจล้าสมัย
   └─ ลองดาวน์โหลดข้อมูล CSV ใหม่เพื่อความแม่นยำ

⚠️ ผลการทำนายไม่ 100%
   └─ ใช้สำหรับการเรียนรู้และวิเคราะห์เท่านั้น

✓ สนุกและเรียนรู้เรื่อง ML!
```

---

## **สรุป Summary**

```
Project นี้ช่วยให้คุณ:
1. เข้าใจวิธีการทำนาย (ML)
2. ดูข้อมูลหุ้นย้อนหลัง
3. ทดลองเทรนโมเดล
4. เปรียบเทียบหุ้นหลายตัว
5. ส่งออกข้อมูลให้เพื่อนใช้

ทั้งหมด ฟรี และใช้ได้ง่าย! 🚀
```

---

**Created**: Stock Price Prediction Project  
**Language**: Thanglish (ไทย-อังกฤษ)  
**Pages**: 3  
**Status**: ✓ Ready to Print as PDF
