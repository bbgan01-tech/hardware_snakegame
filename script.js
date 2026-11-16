'use strict';
/* =====================================================================
   COMPUTER ADVENTURE – ตะลุยบันไดงู พิชิตโลกคอมพิวเตอร์
   ===================================================================== */

/* ============ 1. Game Configuration ============ */
const CFG = {
  LADDERS: {3:22, 8:30, 20:41, 28:55, 36:57, 51:72, 71:92},
  SNAKES:  {17:7, 34:12, 47:26, 62:19, 87:24, 95:75, 99:78},
  KNOW: [5,10,13,15,31,33,38,43,45,49,53,58,64,67,73,77,82,85,90,97], // 20 ช่องความรู้
  BONUS: 2, MIN: 2, MAX: 6, POINTS: 10,
  COLORS: ['#73C8F0','#FF9EBB','#FFE477','#8DE0C0','#FFAA66','#B8A1F5'],
  EMOJIS: ['🐱','🐸','🐼','🦊','🐯','🐵'],
  NAMES:  ['น้องแมว','น้องกบ','น้องแพนด้า','น้องจิ้งจอก','น้องเสือ','น้องลิง'],
  CATS: ['ความหมายของคอมพิวเตอร์','ประเภทของคอมพิวเตอร์','หลักการทำงาน','องค์ประกอบ','อุปกรณ์ต่อพ่วง','Hardware/Software/Data'],
  SNAKE_COLORS: ['#4CC38A','#9A6BFF','#FF7A59','#2EB5E0','#E85BA0','#F2B705','#5C7CFA']
};

/* ============ คลังคำถาม (แก้ไข/เพิ่มได้ที่นี่) ============
   Q(หมวด 0-5, ระดับ, คำถาม, [ตัวเลือก — ข้อแรกคือคำตอบที่ถูก], คำอธิบาย)
   ลำดับตัวเลือกจะถูกสุ่มทุกครั้งที่แสดงผล */
let _qn = 0;
const Q = (cat, level, question, options, explain) =>
  ({id: 'Q' + String(++_qn).padStart(3, '0'), cat, level, question, options, answer: options[0], explain});
const E = 'Easy', M = 'Medium', C = 'Challenge';
const BANK = [
  Q(0,E,'คอมพิวเตอร์คืออุปกรณ์อิเล็กทรอนิกส์ที่ทำหน้าที่ใด',['รับข้อมูล ประมวลผล และแสดงผลตามชุดคำสั่ง','ผลิตกระแสไฟฟ้า','ส่งเสียงอย่างเดียว','เก็บน้ำและความร้อน'],'คอมพิวเตอร์ทำงานตามชุดคำสั่ง โดยรับข้อมูล ประมวลผล และแสดงผลลัพธ์'),
  Q(0,E,'ข้อใดเป็นคุณสมบัติเด่นของคอมพิวเตอร์',['ทำงานได้รวดเร็วและแม่นยำ','คิดเองได้โดยไม่ต้องมีคำสั่ง','ทำงานได้โดยไม่ใช้พลังงาน','ผิดพลาดบ่อยเป็นปกติ'],'คอมพิวเตอร์เด่นเรื่องความเร็ว ความแม่นยำ และเก็บข้อมูลได้จำนวนมาก'),
  Q(0,E,'ข้อใดเป็นตัวอย่างการใช้คอมพิวเตอร์ด้านการศึกษา',['การเรียนออนไลน์และค้นคว้าข้อมูล','การซักผ้าด้วยมือ','การเดินเท้าไปโรงเรียน','การนวดแผนไทย'],'การเรียนออนไลน์ใช้คอมพิวเตอร์และอินเทอร์เน็ตช่วยการเรียนรู้'),
  Q(0,M,'การถอนเงินสดที่ตู้ ATM เป็นการประยุกต์ใช้คอมพิวเตอร์ในด้านใด',['ด้านการธนาคาร','ด้านการเกษตร','ด้านกีฬา','ด้านการท่องเที่ยวอวกาศ'],'ตู้ ATM ใช้คอมพิวเตอร์ประมวลผลบัญชีและธุรกรรมของธนาคาร'),
  Q(0,M,'ลำดับการทำงานพื้นฐานของคอมพิวเตอร์ข้อใดถูกต้อง',['รับข้อมูล → ประมวลผล → แสดงผล','แสดงผล → ประมวลผล → รับข้อมูล','ประมวลผล → แสดงผล → รับข้อมูล','แสดงผล → รับข้อมูล → ประมวลผล'],'ต้องมีข้อมูลเข้าก่อน จึงประมวลผล แล้วจึงแสดงผลลัพธ์'),
  Q(0,C,'ร้านสะดวกซื้อใช้ระบบ POS สแกนบาร์โค้ดและคิดเงิน ข้อใดเป็นประโยชน์โดยตรง',['คำนวณราคาและออกใบเสร็จได้รวดเร็ว ลดความผิดพลาด','ทำให้สินค้าราคาลดลงเอง','ทำให้ลูกค้าไม่ต้องชำระเงิน','ทำให้ร้านไม่ต้องมีสินค้า'],'POS ช่วยคำนวณและบันทึกการขายอัตโนมัติ จึงเร็วและแม่นยำขึ้น'),

  Q(1,E,'Supercomputer คือคอมพิวเตอร์ลักษณะใด',['เร็วที่สุด ใช้ในงานวิจัยและพยากรณ์อากาศ','เล็กมากและฝังอยู่ในเครื่องใช้ไฟฟ้า','เป็นเครื่องส่วนบุคคลสำหรับใช้ที่บ้าน','เป็นเครื่องคิดเลขพกพา'],'Supercomputer มีความเร็วสูงสุด เหมาะกับงานคำนวณมหาศาล'),
  Q(1,E,'ข้อใดเป็นตัวอย่างของ Microcomputer',['โน้ตบุ๊ก','เครื่องพยากรณ์อากาศระดับประเทศ','เครื่องประมวลผลธุรกรรมของธนาคารใหญ่','ชิปควบคุมในไมโครเวฟ'],'Microcomputer คือคอมพิวเตอร์ส่วนบุคคล เช่น PC โน้ตบุ๊ก แท็บเล็ต'),
  Q(1,M,'คอมพิวเตอร์ที่ฝังอยู่ในเครื่องซักผ้าอัตโนมัติ จัดเป็นประเภทใด',['Embedded Computer','Supercomputer','Mainframe Computer','Minicomputer'],'Embedded Computer ฝังอยู่ในอุปกรณ์เพื่อควบคุมการทำงานเฉพาะอย่าง'),
  Q(1,M,'หน่วยงานที่ต้องประมวลผลธุรกรรมของผู้ใช้จำนวนมากพร้อมกัน เช่น ธนาคารขนาดใหญ่ มักใช้ข้อใด',['Mainframe Computer','Embedded Computer','Microcomputer','เครื่องคิดเลข'],'Mainframe รองรับผู้ใช้และงานจำนวนมากพร้อมกันได้อย่างเสถียร'),
  Q(1,M,'Mainframe ต่างจาก Microcomputer อย่างไร',['Mainframe ใหญ่กว่าและรองรับผู้ใช้จำนวนมากพร้อมกัน','Mainframe เล็กกว่าและใช้คนเดียว','Mainframe ไม่มี CPU','Mainframe ไม่ต้องใช้ไฟฟ้า'],'Mainframe เป็นเครื่องขนาดใหญ่ ใช้ในองค์กร ส่วน Microcomputer ใช้ส่วนบุคคล'),
  Q(1,C,'องค์กรวิจัยต้องการจำลองสภาพอากาศของทั้งโลกที่ต้องคำนวณมหาศาล ควรใช้เครื่องประเภทใด',['Supercomputer','Embedded Computer','Microcomputer','Smart Watch'],'งานคำนวณซับซ้อนมหาศาลเหมาะกับ Supercomputer'),

  Q(2,E,'IPOS ย่อมาจากข้อใด',['Input, Process, Output, Storage','Internet, Page, Online, Store','Input, Program, Order, Save','Image, Print, Output, Screen'],'IPOS คือ Input, Process, Output และ Storage'),
  Q(2,E,'หน้าที่หลักของ CPU คือข้อใด',['ประมวลผลและควบคุมการทำงานของระบบ','แสดงภาพบนจอ','ขยายเสียง','พิมพ์เอกสาร'],'CPU เปรียบเสมือนสมองของคอมพิวเตอร์'),
  Q(2,E,'อุปกรณ์ใดใช้จัดเก็บข้อมูลแบบถาวร',['Hard Disk','RAM','จอภาพ','ลำโพง'],'Hard Disk เป็นหน่วยเก็บข้อมูลถาวร ปิดเครื่องแล้วข้อมูลยังอยู่'),
  Q(2,M,'RAM มีลักษณะสำคัญข้อใด',['เก็บข้อมูลชั่วคราวขณะทำงาน ปิดเครื่องข้อมูลหาย','เก็บข้อมูลถาวร','รับข้อมูลจากผู้ใช้','แสดงผลทางหน้าจอ'],'RAM เป็นหน่วยความจำหลักแบบชั่วคราว'),
  Q(2,M,'ขั้นตอน Storage ในหลักการ IPOS ทำหน้าที่ใด',['บันทึกข้อมูลไว้ใช้ภายหลัง','รับข้อมูลจากแป้นพิมพ์','แสดงผลทางจอ','ขยายสัญญาณเสียง'],'Storage คือการจัดเก็บข้อมูลหรือผลลัพธ์ไว้ใช้ต่อ'),
  Q(2,M,'การพิมพ์รายงานออกทางเครื่องพิมพ์ตรงกับขั้นตอนใด',['Output','Input','Process','Storage'],'การนำผลลัพธ์ออกมาแสดงหรือพิมพ์คือ Output'),
  Q(2,C,'นักเรียนพิมพ์งานใน Word แต่ยังไม่กดบันทึก แล้วไฟดับ งานหายเพราะเหตุใด',['ข้อมูลอยู่ใน RAM และยังไม่ถูกบันทึกลง Storage','จอภาพเสีย','เมาส์เสีย','CPU เก็บข้อมูลถาวร'],'RAM เก็บชั่วคราว ต้องบันทึกลง Storage ก่อนจึงไม่หาย'),

  Q(3,E,'องค์ประกอบ 5 ส่วนของระบบคอมพิวเตอร์ ได้แก่ข้อใด',['Hardware, Software, Data, Peopleware, Procedures','Hardware, Internet, Game, Mouse, Wire','Software, Monitor, Cable, Data, Disk','Data, Printer, Keyboard, Mouse, Screen'],'ระบบคอมพิวเตอร์ประกอบด้วย 5 องค์ประกอบดังกล่าว'),
  Q(3,E,'Peopleware หมายถึงข้อใด',['บุคลากรที่เกี่ยวข้องกับการใช้และดูแลระบบ','จอภาพ','โปรแกรมคอมพิวเตอร์','ไฟล์ข้อมูล'],'Peopleware คือผู้ใช้ ผู้ดูแลระบบ โปรแกรมเมอร์ ฯลฯ'),
  Q(3,E,'Software หมายถึงข้อใด',['ชุดคำสั่งหรือโปรแกรมที่สั่งให้เครื่องทำงาน','ส่วนที่จับต้องได้ของเครื่อง','ข้อเท็จจริงดิบ','ผู้ใช้งานเครื่อง'],'Software คือโปรแกรมหรือชุดคำสั่ง จับต้องไม่ได้'),
  Q(3,M,'Procedures ในระบบคอมพิวเตอร์ หมายถึงข้อใด',['ขั้นตอนและวิธีปฏิบัติ เช่น คู่มือการใช้งาน','เมาส์และคีย์บอร์ด','ข้อมูลดิบ','ผู้ดูแลระบบ'],'Procedures คือขั้นตอน กฎ หรือคู่มือที่กำหนดวิธีใช้ระบบ'),
  Q(3,M,'โปรแกรมเมอร์จัดอยู่ในองค์ประกอบใดของระบบคอมพิวเตอร์',['Peopleware','Hardware','Data','Procedures'],'โปรแกรมเมอร์เป็นบุคลากร จึงอยู่ใน Peopleware'),
  Q(3,C,'บริษัทเขียนเอกสารขั้นตอนการสำรองข้อมูลประจำวันให้พนักงานทำตาม เอกสารนี้จัดเป็นองค์ประกอบใด',['Procedures','Hardware','Data','Software'],'เอกสารที่กำหนดขั้นตอนปฏิบัติคือ Procedures'),

  Q(4,E,'Keyboard จัดเป็นอุปกรณ์ประเภทใด',['Input Device','Output Device','Storage Device','Communication Device'],'Keyboard ใช้ป้อนข้อมูลเข้าเครื่อง'),
  Q(4,E,'Monitor จัดเป็นอุปกรณ์ประเภทใด',['Output Device','Input Device','Storage Device','Communication Device'],'Monitor แสดงผลลัพธ์ทางภาพ'),
  Q(4,E,'ลำโพงจัดเป็นอุปกรณ์ประเภทใด',['Output Device','Input Device','Storage Device','Communication Device'],'ลำโพงแสดงผลลัพธ์ในรูปแบบเสียง'),
  Q(4,M,'Scanner ทำหน้าที่ใด',['นำภาพหรือเอกสารเข้าสู่คอมพิวเตอร์ (Input)','พิมพ์เอกสารออกกระดาษ','ฉายภาพขึ้นจอใหญ่','เก็บไฟล์สำรอง'],'Scanner แปลงเอกสารหรือภาพเป็นข้อมูลดิจิทัล'),
  Q(4,M,'Flash Drive จัดเป็นอุปกรณ์ประเภทใด',['Storage Device','Input Device','Output Device','Communication Device'],'Flash Drive ใช้จัดเก็บและพกพาข้อมูล'),
  Q(4,M,'Network Adapter จัดเป็นอุปกรณ์ประเภทใด',['Communication Device','Input Device','Output Device','Storage Device'],'Network Adapter ใช้เชื่อมต่อคอมพิวเตอร์เข้าสู่เครือข่าย'),
  Q(4,C,'อุปกรณ์ใดทำหน้าที่ได้ทั้ง Input และ Output',['จอสัมผัส (Touch Screen)','เมาส์','ลำโพง','เครื่องพิมพ์'],'จอสัมผัสรับการสัมผัสเป็น Input และแสดงภาพเป็น Output'),
  Q(4,C,'ครูต้องการฉายสไลด์ให้ทั้งห้องและบันทึกเสียงบรรยาย ควรใช้อุปกรณ์ใด',['Projector (Output) และ Microphone (Input)','Scanner และ Printer','Flash Drive และ Mouse','Speaker และ Keyboard เท่านั้น'],'Projector แสดงภาพ ส่วน Microphone รับเสียงเข้าเครื่อง'),

  Q(5,E,'ส่วนของคอมพิวเตอร์ที่สัมผัสและจับต้องได้ เรียกว่าอะไร',['Hardware','Software','Data','Procedures'],'Hardware คืออุปกรณ์ที่มองเห็นและจับต้องได้'),
  Q(5,E,'Windows จัดเป็นซอฟต์แวร์ประเภทใด',['System Software','Application Software','Hardware','Data'],'ระบบปฏิบัติการเป็น System Software'),
  Q(5,M,'Microsoft Word จัดเป็นซอฟต์แวร์ประเภทใด',['Application Software','System Software','Hardware','Peopleware'],'Word เป็นโปรแกรมประยุกต์สำหรับพิมพ์เอกสาร'),
  Q(5,M,'ข้อใดอธิบายความแตกต่างระหว่าง Data และ Information ได้ถูกต้อง',['Data คือข้อเท็จจริงดิบ ส่วน Information คือข้อมูลที่ผ่านการประมวลผลแล้ว','Data ผ่านการประมวลผลแล้ว ส่วน Information เป็นข้อเท็จจริงดิบ','ทั้งสองอย่างเป็นอุปกรณ์','ทั้งสองอย่างเป็นโปรแกรม'],'Data เมื่อประมวลผลแล้วจะได้ Information'),
  Q(5,M,'คะแนนสอบดิบของนักเรียนแต่ละคนที่ยังไม่ได้ประมวลผล จัดเป็นอะไร',['Data','Information','System Software','Hardware'],'ข้อเท็จจริงดิบที่ยังไม่ผ่านการประมวลผลคือ Data'),
  Q(5,C,'ครูคำนวณคะแนนเฉลี่ยของห้องจากคะแนนรายคน ค่าเฉลี่ยที่ได้จัดเป็นอะไร',['Information','Data ดิบ','Hardware','Peopleware'],'ผลจากการประมวลผลที่นำไปใช้ตัดสินใจได้คือ Information'),
  Q(5,C,'ข้อใดอธิบายความสัมพันธ์ของ Hardware และ Software ได้ถูกต้อง',['Software ต้องอาศัย Hardware ในการทำงาน และ Hardware ต้องมี Software สั่งงาน','Software ทำงานได้โดยไม่ต้องมี Hardware','Hardware ทำงานเองได้โดยไม่ต้องมี Software','ทั้งสองไม่เกี่ยวข้องกัน'],'ทั้งสองส่วนต้องทำงานร่วมกัน')
];

/* ============ ยูทิลิตี้ ============ */
const $ = s => document.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const D = ms => RM ? Math.min(ms, 80) : ms;           // ลดเวลาเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหว
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.random() * (b - a);
const pos = n => { const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, col = r % 2 === 0 ? c : 9 - c; return {x: col * 10 + 5, y: (9 - r) * 10 + 5}; };

/* ============ 12. Game State & LocalStorage ============ */
const Store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} }
};
let G = null;                       // สถานะเกมปัจจุบัน
let UID = Date.now();
let settings = Store.get('ca_settings', {sound: false});
let setupPlayers = [];
const saveGame = () => G && Store.set('ca_game', G);

/* ============ 10.1 Audio System ============ */
const Snd = {
  ctx: null, on: false,
  tone(f, d = .12, type = 'sine', v = .15, at = 0) {
    if (!this.on) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx, o = c.createOscillator(), g = c.createGain(), s = c.currentTime + at;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d);
      o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + d);
    } catch {}
  },
  seq(a, d, t, v) { a.forEach((f, i) => this.tone(f, d, t, v, i * d * .9)); },
  dice() { for (let i = 0; i < 6; i++) this.tone(rnd(200, 500), .05, 'square', .08, i * .08); },
  step() { this.tone(520, .06, 'triangle', .12); },
  ladder() { this.seq([392, 494, 587, 784, 988], .1, 'triangle', .15); },
  snake() { this.seq([600, 520, 430, 340, 220], .14, 'sawtooth', .09); },
  right() { this.seq([523, 659, 784, 1047], .1, 'sine', .18); },
  wrong() { this.seq([300, 220], .2, 'square', .1); },
  win() { this.seq([523, 659, 784, 1047, 784, 1047, 1319], .14, 'triangle', .18); }
};

/* ============ 3/4 จัดการหน้าจอและ Modal ============ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}
// Modal เดียวทั้งระบบ: การเปิดใหม่จะแทนที่ของเดิม จึงไม่เกิดหน้าต่างซ้อนกัน
function openModal(html) { $('#box').innerHTML = html; $('#overlay').hidden = false; const f = $('#box').querySelector('button'); f && f.focus(); }
function closeModal() { $('#overlay').hidden = true; $('#box').innerHTML = ''; }
const modalOpen = () => !$('#overlay').hidden;
function confirmBox(text, onYes) {
  openModal(`<h2>❓ ยืนยัน</h2><p>${text}</p><div class="modal-btns"><button class="btn" id="cNo">ยกเลิก</button><button class="btn primary" id="cYes">ยืนยัน</button></div>`);
  $('#cNo').onclick = closeModal; $('#cYes').onclick = () => { closeModal(); onYes(); };
}
const RULES_HTML = `<h2>📖 วิธีเล่น</h2><ul class="rules">
<li>ผลัดกันกด <b>ทอยลูกเต๋า 🎲</b> แล้วเดินตามแต้มที่ได้</li>
<li>ตกช่องโคนบันได 🪜 ได้ขึ้นไปปลายบันได ตกช่องหัวงู 🐍 ถูกพาลงไปหางงู</li>
<li>ตกช่อง 💡 จะมีคำถามคอมพิวเตอร์ ตอบถูกได้เดินหน้าเพิ่ม 2 ช่อง และได้ 10 คะแนนความรู้ ตอบผิดจะได้เห็นเฉลย และอาจถูกลงโทษตามโหมดที่เลือก (ถอยหลัง หรือกลับจุดเริ่มต้น)</li>
<li>ถ้าโบนัสหรือบทลงโทษพาไปตกช่องงู/บันได จะมีผลตามปกติ แต่จะไม่เกิดคำถามซ้ำ</li>
<li>ถึงช่อง <b>100</b> ก่อนเป็นผู้ชนะ ถ้าแต้มเกิน 100 ต้องเดินถอยกลับตามแต้มที่เกิน</li>
<li>กด <b>ผู้เล่นคนถัดไป</b> เมื่อจบตา</li></ul>
<div class="modal-btns"><button class="btn primary" id="mClose">เข้าใจแล้ว</button></div>`;
function knowledgeHtml() {
  const t = ['ความหมาย คุณสมบัติ และการประยุกต์ใช้คอมพิวเตอร์','Supercomputer, Mainframe, Minicomputer, Microcomputer, Embedded','Input, Process, Output, Storage (IPOS), CPU, หน่วยความจำ','Hardware, Software, Data, Peopleware, Procedures','Input / Output / Storage / Communication Devices','System & Application Software, Data และ Information'];
  return `<h2>💡 ความรู้ที่ใช้ในเกม</h2><ul class="rules">${t.map((x, i) => `<li><b>${CFG.CATS[i]}</b><br>${x}</li>`).join('')}</ul><p class="hint">คลังคำถาม ${BANK.length} ข้อ ระดับ Easy / Medium / Challenge</p><div class="modal-btns"><button class="btn primary" id="mClose">ปิด</button></div>`;
}
function info(html) { openModal(html); $('#mClose').onclick = closeModal; }

/* ============ 2. Player Management ============ */
function newPlayer(list) {
  const used = list.map(p => p.ci);
  let ci = 0; while (used.includes(ci)) ci++;      // สี/Avatar ไม่ซ้ำ
  return {id: UID++, ci, name: CFG.NAMES[ci], emoji: CFG.EMOJIS[ci], color: CFG.COLORS[ci]};
}
// วาดการ์ดผู้เล่น ใช้ร่วมกันทั้งหน้าตั้งค่าและระหว่างเกม
function drawPlayers(box, list, o) {
  box.innerHTML = list.map((p, i) => `<div class="pcard" style="--pc:${p.color}"><span class="av">${p.emoji}</span>
    <input value="${esc(p.name)}" maxlength="14" data-i="${i}" aria-label="ชื่อผู้เล่นคนที่ ${i + 1}">
    <button class="del" data-d="${i}" aria-label="ลบ ${esc(p.name)}" ${list.length <= o.min ? 'disabled' : ''}>🗑️</button></div>`).join('')
    + `<button class="btn add" data-add="1" ${list.length >= CFG.MAX ? 'disabled' : ''}>+ Add Player</button>`;
  box.querySelectorAll('input').forEach(inp => {
    inp.oninput = () => { list[+inp.dataset.i].name = inp.value; };
    inp.onchange = () => { const p = list[+inp.dataset.i]; p.name = inp.value.trim() || CFG.NAMES[p.ci]; inp.value = p.name; o.changed && o.changed(); };
  });
  box.querySelectorAll('.del').forEach(b => b.onclick = () => o.remove(+b.dataset.d));
  box.querySelector('[data-add]').onclick = () => o.add();
}
function renderSetup() {
  drawPlayers($('#setupList'), setupPlayers, {
    min: 1,
    add: () => { if (setupPlayers.length < CFG.MAX) setupPlayers.push(newPlayer(setupPlayers)); renderSetup(); },
    remove: i => { setupPlayers.splice(i, 1); renderSetup(); },
    changed: () => Store.set('ca_settings', {...settings, names: setupPlayers.map(p => p.name)})
  });
  const n = setupPlayers.length, ok = n >= CFG.MIN && n <= CFG.MAX;
  $('#btnGo').disabled = !ok;
  $('#setupWarn').textContent = n < CFG.MIN ? 'ต้องมีผู้เล่นอย่างน้อย 2 คนจึงจะเริ่มเกมได้' : '';
}
function openSetup() {
  if (!setupPlayers.length) { setupPlayers = [newPlayer([])]; setupPlayers.push(newPlayer(setupPlayers)); }
  renderSetup(); showScreen('setup');
}
// จัดการผู้เล่นระหว่างเกม (เกมหยุดชั่วคราวระหว่างเปิดหน้าต่างนี้)
function openGamePlayers() {
  openModal(`<h2>👥 จัดการผู้เล่น</h2><p class="hint">ผู้เล่นใหม่จะเริ่มเล่นในรอบถัดไป (ขั้นต่ำ 2 คน สูงสุด 6 คน)</p><div id="pbox" class="plist-edit"></div><div class="modal-btns"><button class="btn primary" id="pDone">เสร็จสิ้น ▶️ เล่นต่อ</button></div>`);
  const draw = () => drawPlayers($('#pbox'), G.players, {
    min: CFG.MIN,
    add: () => {
      if (G.players.length >= CFG.MAX) return;
      const p = newPlayer(G.players); Object.assign(p, {pos: 1, right: 0, wrong: 0, score: 0, cat: {}, joinNext: true});
      G.players.push(p); addLog(`${p.name} ${p.emoji} เข้าร่วมเกม (เริ่มเล่นรอบถัดไป)`); draw(); renderAll();
    },
    remove: i => { removeInGame(i); draw(); renderAll(); },
    changed: renderAll
  });
  draw(); $('#pDone').onclick = () => { closeModal(); renderAll(); };
}
function removeInGame(i) {
  if (G.players.length <= CFG.MIN) return;
  const was = i === G.turn, name = G.players[i].name;
  G.players.splice(i, 1);
  if (i < G.turn) G.turn--;                         // ลบคนก่อนหน้า: เลื่อนดัชนีเทิร์นตาม
  else if (was) { G.turn = i - 1; advanceTurn(); G.status = 'idle'; } // ลบคนที่กำลังเล่น: ข้ามไปคนถัดไป
  addLog(`${name} ออกจากเกม`); saveGame();
}

/* ============ 3. Board Management ============ */
function buildBoard() {
  const b = $('#board'); b.innerHTML = '';
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) {
    const r = 9 - i, n = r * 10 + (r % 2 === 0 ? j + 1 : 10 - j), k = CFG.KNOW.includes(n);
    const d = document.createElement('div');
    d.className = 'cell ' + ((i + j) % 2 ? 'c1' : 'c0') + (k ? ' know' : '') + (n === 1 ? ' start' : '') + (n === 100 ? ' goal' : '');
    d.dataset.n = n;
    d.innerHTML = `<span class="num">${n}</span>` + (k ? '<i class="qm">💡</i>' : n === 100 ? '<i class="qm">🏆</i>' : n === 1 ? '<i class="qm">🚩</i>' : '');
    b.appendChild(d);
  }
  b.insertAdjacentHTML('beforeend', '<svg id="art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div id="tokens"></div><div id="fx"></div>' + cubeHtml());
  drawArt(); sizeBoard();
}
const FACE_ROT = {1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180]};   // มุมหมุนให้หน้า v หันมาทางผู้เล่น
const cubeHtml = () => '<div id="rollStage"><div id="cube">' + [1, 2, 3, 4, 5, 6].map(v => `<div class="face f${v}">${Array.from({length: 9}, (_, i) => `<i class="${PIPS[v].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`).join('') + '</div></div>';
function tumbleCube(v, ms) {        // ลูกเต๋าหมุนกลิ้งแล้วหยุดที่หน้า v
  const st = $('#rollStage'), cu = $('#cube'), [rx, ry] = FACE_ROT[v];
  st.classList.remove('show'); void st.offsetWidth; st.classList.add('show');
  cu.style.transition = 'none'; cu.style.transform = 'rotateX(-40deg) rotateY(-40deg)'; void cu.offsetWidth;
  cu.style.transition = `transform ${ms}ms cubic-bezier(.15,.7,.25,1)`;
  cu.style.transform = `rotateX(${1080 + rx}deg) rotateY(${1440 + ry}deg)`;
}
function sizeBoard() { const b = $('#board'); b.style.setProperty('--cell', (b.clientWidth / 10) + 'px'); }
// วาดบันไดและงูด้วย SVG ให้ตรงกับช่องบนกระดาน
function drawArt() {
  let s = '';
  Object.entries(CFG.LADDERS).forEach(([a, b]) => {
    const p = pos(+a), q = pos(b), dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy), nx = -dy / L * 1.4, ny = dx / L * 1.4;
    s += `<g><line x1="${p.x + nx}" y1="${p.y + ny}" x2="${q.x + nx}" y2="${q.y + ny}" stroke="#6b3d16" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${p.x - nx}" y1="${p.y - ny}" x2="${q.x - nx}" y2="${q.y - ny}" stroke="#6b3d16" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${p.x + nx}" y1="${p.y + ny}" x2="${q.x + nx}" y2="${q.y + ny}" stroke="#F2B866" stroke-width="1.3" stroke-linecap="round"/>
      <line x1="${p.x - nx}" y1="${p.y - ny}" x2="${q.x - nx}" y2="${q.y - ny}" stroke="#F2B866" stroke-width="1.3" stroke-linecap="round"/>`;
    const rungs = Math.max(3, Math.round(L / 4));
    for (let i = 1; i < rungs; i++) { const t = i / rungs; s += `<line x1="${p.x + dx * t + nx}" y1="${p.y + dy * t + ny}" x2="${p.x + dx * t - nx}" y2="${p.y + dy * t - ny}" stroke="#B5762F" stroke-width="1.4" stroke-linecap="round"/>`; }
    s += '</g>';
  });
  Object.entries(CFG.SNAKES).forEach(([h, t], idx) => {
    const p = pos(+h), q = pos(t), dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    const A = Math.min(4, L * .14), waves = 2 + L / 28; let d = '';
    for (let i = 0; i <= 30; i++) { const u = i / 30, w = Math.sin(u * Math.PI * waves) * A * Math.min(1, u * 4); d += (i ? 'L' : 'M') + (p.x + dx * u + nx * w).toFixed(2) + ' ' + (p.y + dy * u + ny * w).toFixed(2); }
    const col = CFG.SNAKE_COLORS[idx % CFG.SNAKE_COLORS.length];
    s += `<g class="snake" id="sn${h}"><path d="${d}" fill="none" stroke="#273653" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="snake-scales" d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.9" stroke-dasharray="1 2" stroke-linecap="round"/>
      <g transform="translate(${p.x} ${p.y})"><g class="head"><ellipse rx="3" ry="2.6" fill="${col}" stroke="#273653" stroke-width=".5"/>
      <polyline class="tongue" points="0,-2.5 0,-4.3 -.9,-5.2 M0,-4.3 .9,-5.2" fill="none" stroke="#e11d48" stroke-width=".4"/>
      <circle class="eye" cx="-1.3" cy="-.7" r="1" fill="#fff200"/><circle class="eye" cx="1.3" cy="-.7" r="1" fill="#fff200"/>
      <circle cx="-1.3" cy="-.7" r=".45" fill="#273653"/><circle cx="1.3" cy="-.7" r=".45" fill="#273653"/>
      <path d="M-1.4 1.1 L-1 2.3 L-.6 1.1 M.6 1.1 L1 2.3 L1.4 1.1" fill="#fff" stroke="#fff" stroke-width=".25"/></g></g></g>`;
  });
  $('#art').innerHTML = s;
}
function renderTokens() {
  const t = $('#tokens'), groups = {};
  G.players.forEach((p, i) => (groups[p.pos] = groups[p.pos] || []).push(i));
  G.players.forEach((p, i) => {
    let el = document.getElementById('tk' + p.id);
    if (!el) { el = document.createElement('div'); el.id = 'tk' + p.id; el.className = 'token'; t.appendChild(el); }
    const g = groups[p.pos], k = g.indexOf(i), m = g.length, P = pos(p.pos);   // วางตัวหมากหลายตัวไม่ทับกัน
    const row = m > 3 ? (k < 3 ? 0 : 1) : 0, inRow = m > 3 ? (row ? m - 3 : 3) : m, kk = m > 3 ? (row ? k - 3 : k) : k;
    el.style.left = P.x + '%'; el.style.top = P.y + '%';
    el.style.setProperty('--sz', m === 1 ? .58 : m <= 3 ? .42 : .36);
    el.style.setProperty('--ox', inRow > 1 ? (kk - (inRow - 1) / 2) * (m <= 3 ? .36 : .34) : 0);
    el.style.setProperty('--oy', m > 3 ? (row ? .2 : -.2) : 0);
    el.style.background = p.color; el.textContent = p.emoji; el.title = `${p.name} (ช่อง ${p.pos})`;
    el.classList.toggle('active', i === G.turn && G.status !== 'won'); el.style.zIndex = i === G.turn ? 5 : 2;
  });
  [...t.children].forEach(e => { if (!G.players.some(p => 'tk' + p.id === e.id)) e.remove(); });
}

/* ============ 9. Dashboard ============ */
const PIPS = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]};
function setDice(v) { $('#dice').innerHTML = Array.from({length: 9}, (_, i) => `<i class="${v && PIPS[v].includes(i) ? 'on' : ''}"></i>`).join(''); $('#dice').setAttribute('aria-label', v ? 'ลูกเต๋าได้ ' + v : 'ลูกเต๋า'); }
const STATUS = {idle: 'รอทอยลูกเต๋า', rolling: 'กำลังทอย…', moving: 'กำลังเดิน…', quiz: 'ตอบคำถาม', next: 'จบตาแล้ว', won: 'จบเกม 🏆'};
function renderAll() {
  const p = G.players[G.turn], st = G.status, won = st === 'won';
  $('#turnBanner').style.setProperty('--tc', p.color);
  $('#turnBanner').innerHTML = won ? `<span class="av">🏆</span>เกมจบแล้ว!` : `<span class="av">${p.emoji}</span>ถึงตาของ${esc(p.name)} ${p.emoji} แล้ว!`;
  $('#rollBtn').disabled = !(st === 'idle' || won); $('#rollBtn').textContent = won ? 'ดูสรุปผล 🏆' : 'ทอยลูกเต๋า 🎲';
  $('#nextBtn').disabled = st !== 'next';
  const free = ['idle', 'next', 'won'].includes(st) && !modalOpen();
  ['mPause', 'mRules', 'mRestart', 'mHome'].forEach(id => $('#' + id).disabled = !free);
  $('#mPlayers').disabled = !free || won;
  const tr = G.players.reduce((a, x) => ({r: a.r + x.right, w: a.w + x.wrong}), {r: 0, w: 0});
  const cards = [['👤', 'ผู้เล่นปัจจุบัน', p.name], ['🔢', 'ลำดับการเล่น', `${G.turn + 1} / ${G.players.length}`], ['🎲', 'แต้มล่าสุด', G.last ?? '-'], ['✅', 'ตอบถูก (รวม)', tr.r],
    ['❌', 'ตอบผิด (รวม)', tr.w], ['⭐', 'คะแนนความรู้ (ผู้เล่นนี้)', p.score], ['📍', 'ตำแหน่งผู้เล่นนี้', 'ช่อง ' + p.pos], ['🎮', 'สถานะเกม', STATUS[st]]];
  $('#cards').innerHTML = cards.map(c => `<div class="dcard">${c[0]} ${c[1]}<b>${esc(c[2])}</b></div>`).join('');
  $('#plist').innerHTML = '<h3>🏁 ผู้เล่นทั้งหมด</h3>' + G.players.map((q, i) => `<div class="prow ${i === G.turn ? 'cur' : ''}"><span class="dot" style="background:${q.color}">${q.emoji}</span>
    <span class="nm">${esc(q.name)}${q.joinNext ? ' <small>(รอรอบหน้า)</small>' : ''}</span><small>ช่อง ${q.pos} · ✅${q.right} ❌${q.wrong} · ⭐${q.score}</small></div>`).join('');
  $('#log').innerHTML = G.log.map(l => `<li>${esc(l)}</li>`).join('');
  $('#msg').textContent = G.msg || ''; $('#msg').className = G.msgClass || '';
  renderTokens();
}
function addLog(t) { G.log.unshift(t); G.log = G.log.slice(0, 8); }
function setMsg(t, cls = '') { G.msg = t; G.msgClass = cls; $('#msg').textContent = t; $('#msg').className = cls; }

/* ============ 9/10.2 Animation System ============ */
function fxBurst(n, emojis, count = 8) {
  const P = pos(n), fx = $('#fx');
  for (let i = 0; i < count; i++) {
    const e = document.createElement('span'); e.className = 'ptc'; e.textContent = emojis[i % emojis.length];
    e.style.left = P.x + '%'; e.style.top = P.y + '%';
    e.style.setProperty('--dx', rnd(-60, 60) + 'px'); e.style.setProperty('--dy', rnd(-70, 40) + 'px');
    fx.appendChild(e); setTimeout(() => e.remove(), 1000);
  }
}
function shakeBoard() { if (RM) return; const w = $('#boardWrap'); w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); setTimeout(() => w.classList.remove('shake'), 650); }
function confetti() {
  const c = $('#confetti'), cols = [...CFG.COLORS, '#fff'];
  for (let i = 0; i < (RM ? 20 : 100); i++) {
    const e = document.createElement('i'); e.style.left = rnd(0, 100) + '%'; e.style.background = cols[i % cols.length];
    e.style.animationDuration = rnd(2.5, 5) + 's'; e.style.animationDelay = rnd(0, 1.5) + 's'; c.appendChild(e);
  }
  for (let i = 0; i < 12; i++) {
    const e = document.createElement('em'); e.textContent = ['🎆', '✨', '⭐', '🎇'][i % 4];
    e.style.left = rnd(8, 88) + '%'; e.style.top = rnd(10, 60) + '%'; e.style.setProperty('--dx', rnd(-40, 40) + 'px'); e.style.setProperty('--dy', rnd(-60, 30) + 'px');
    e.style.animationDelay = rnd(0, 2.5) + 's'; c.appendChild(e);
  }
  setTimeout(() => c.innerHTML = '', 8000);
}

/* ============ 4/5/6 Dice, Turn & Movement ============ */
function nextPlayer() { return advanceTurn(); }
function advanceTurn() {            // เลือกผู้เล่นคนถัดไป ข้ามผู้เล่นที่เพิ่งเข้ามา จนกว่าจะขึ้นรอบใหม่
  let idx = G.turn;
  do { idx++; if (idx >= G.players.length) { idx = 0; G.players.forEach(p => p.joinNext = false); } } while (G.players[idx].joinNext);
  G.turn = idx;
}
function movePath(from, v) {        // สร้างเส้นทางเดิน (เด้งกลับเมื่อเกิน 100)
  const a = []; let c = from, dir = 1;
  for (let i = 0; i < v; i++) { if (c === 100) dir = -1; c += dir; a.push(c); }
  return a;
}
async function walk(p, cells) { for (const n of cells) { p.pos = n; renderTokens(); Snd.step(); await wait(D(280)); } }

async function roll() {
  if (G.status === 'won') return showSummary();
  if (G.status !== 'idle') return;                       // ป้องกันกดซ้ำ/ผิดเทิร์น
  G.status = 'rolling'; renderAll(); Snd.dice();
  const p = G.players[G.turn], dice = $('#dice'); dice.classList.add('rolling');
  const v = 1 + Math.floor(Math.random() * 6);            // สุ่ม 1-6 ด้วย Math.random()
  const iv = setInterval(() => setDice(1 + Math.floor(Math.random() * 6)), 90);
  tumbleCube(v, D(1100));                                 // ลูกเต๋า 3 มิติกลางกระดาน
  await wait(D(1200)); clearInterval(iv); dice.classList.remove('rolling');
  setTimeout(() => { const st = $('#rollStage'); st && st.classList.remove('show'); }, D(600));
  setDice(v); G.last = v; addLog(`${p.name} ทอยลูกเต๋าได้ ${v}`); setMsg(`${p.name} ทอยได้ ${v}`);
  G.status = 'moving'; renderAll();
  await walk(p, movePath(p.pos, v));
  await resolve(p);
}
// ตรวจและทำงานของบันไดหรืองู ณ ตำแหน่งปัจจุบัน คืนค่า true ถ้ามีเหตุการณ์เกิดขึ้น
async function snakeLadder(p) {
  const from = p.pos, L = CFG.LADDERS[from], S = CFG.SNAKES[from];
  if (L) {
    setMsg('เยี่ยมเลย! คุณได้ปีนบันไดขึ้นไปอีกขั้น! 🚀', 'good'); addLog(`${p.name} ปีนบันไดจากช่อง ${from} ไปช่อง ${L}`);
    Snd.ladder(); fxBurst(from, ['🪜', '✨', '⭐']); await slide(p, L, 1100); fxBurst(L, ['🚀', '⭐', '✨']);
    return true;
  }
  if (S) {
    setMsg('โอ้ไม่นะ! 🐍 คุณถูกงูยักษ์พาลงไปแล้ว!', 'bad'); addLog(`${p.name} ถูกงูพาลงจากช่อง ${from} ไปช่อง ${S}`);
    Snd.snake(); shakeBoard(); fxBurst(from, ['🐍', '💥', '💫']);
    const sn = document.getElementById('sn' + from); sn && sn.classList.add('hit');
    await wait(D(500)); await slide(p, S, 1400); sn && sn.classList.remove('hit');
    return true;
  }
  return false;
}
async function resolve(p) {
  if (p.pos === 100) return win(p);
  const hit = await snakeLadder(p);
  if (!hit && CFG.KNOW.includes(p.pos)) {
    await quiz(p);                         // quiz จบแล้ว ผู้เล่นอาจเดินโบนัสหรือถอยหลังไปตกช่องอื่น
    if (p.pos === 100) return win(p);
    await snakeLadder(p);                  // ตกช่องงู/บันไดจากโบนัสหรือบทลงโทษ ต้องทำงานด้วย (ไม่ถามคำถามซ้ำ)
  }
  endTurn();
}
async function slide(p, to, ms) {                         // เคลื่อนตัวหมากแบบลื่นไหลไปยังปลายบันได/หางงู
  const el = document.getElementById('tk' + p.id); if (el) el.style.transitionDuration = D(ms) / 1000 + 's';
  p.pos = to; renderTokens(); await wait(D(ms) + 100); if (el) el.style.transitionDuration = '';
}
function endTurn() { G.status = 'next'; renderAll(); saveGame(); }
function nextTurn() {
  if (G.status !== 'next') return;
  advanceTurn(); G.status = 'idle';
  const p = G.players[G.turn]; setMsg(`ถึงตาของ${p.name} ${p.emoji} แล้ว! กดทอยลูกเต๋าได้เลย`); renderAll(); saveGame();
}

/* ============ 7/8 Quiz System ============ */
function nextQuestion() { if (!G.pool || !G.pool.length) G.pool = shuffle(BANK.map((_, i) => i)); return BANK[G.pool.pop()]; }
// เลือกบทลงโทษเมื่อตอบผิด ตามโหมดที่ตั้งไว้ คืนค่า {to: ช่องปลายทาง, start: กลับจุดเริ่มต้นหรือไม่}
function pickPenalty(p) {
  const m = settings.penalty || 'back12', r = Math.random();
  let back = 0, start = false;
  if (m === 'back12') back = 1 + Math.floor(Math.random() * 2);
  else if (m === 'start') start = true;
  else if (m === 'random') { if (r < .4) back = 1; else if (r < .75) back = 2; else if (r < .9) back = 3 + Math.floor(Math.random() * 3); else start = true; }
  const to = start ? 1 : Math.max(1, p.pos - back);
  return to < p.pos ? {to, start, steps: p.pos - to} : null;   // ถ้าอยู่ช่อง 1 อยู่แล้วจะไม่ถูกลงโทษ
}
function quiz(p) {
  return new Promise(res => {
    G.status = 'quiz'; renderAll();
    const q = nextQuestion(), opts = shuffle(q.options);
    openModal(`<h2>💡 ช่องความรู้!</h2><p class="tag">${CFG.CATS[q.cat]} · ${q.level}</p><p class="qtext">${esc(q.question)}</p>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${'ABCD'[i]}</b>${esc(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`);
    let locked = false;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (locked) return; locked = true;
      const ok = opts[+b.dataset.i] === q.answer, c = p.cat[q.cat] = p.cat[q.cat] || {r: 0, t: 0};
      c.t++; if (ok) { c.r++; p.right++; p.score += CFG.POINTS; } else p.wrong++;
      document.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === q.answer) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      ok ? Snd.right() : Snd.wrong();
      const pen = ok ? null : pickPenalty(p);
      $('#fb').innerHTML = ok
        ? `<div class="v">ถูกต้อง! เก่งมาก ⭐</div><p>${esc(q.explain)}</p><p><b>โบนัสเดินหน้า ${CFG.BONUS} ช่อง!</b> (+${CFG.POINTS} คะแนน)</p>`
        : `<div class="v">ยังไม่ถูกต้อง ลองจดจำความรู้นี้ไว้นะ 💡</div><p><b>เฉลย:</b> ${esc(q.answer)}</p><p>${esc(q.explain)}</p>${pen ? `<p class="pen">⚠️ บทลงโทษ: ${pen.start ? 'กลับไปจุดเริ่มต้น (ช่อง 1) 🚩' : 'ถอยหลัง ' + pen.steps + ' ช่อง'}</p>` : ''}`;
      $('#fb').insertAdjacentHTML('afterend', '<div class="modal-btns"><button class="btn primary" id="qGo">ดำเนินการต่อ</button></div>');
      addLog(ok ? `${p.name} ตอบคำถามถูกต้อง ได้โบนัสเดินหน้า ${CFG.BONUS} ช่อง` : `${p.name} ตอบคำถามไม่ถูกต้อง` + (pen ? (pen.start ? ' ถูกส่งกลับจุดเริ่มต้น' : ` ถอยหลัง ${pen.steps} ช่อง`) : ''));
      renderAll(); const go = $('#qGo'); go.focus();
      go.onclick = async () => {
        go.disabled = true; closeModal();
        if (ok && p.pos + CFG.BONUS <= 100) {               // โบนัส: เดินเสร็จแล้วระบบจะตรวจงู/บันไดต่อใน resolve (ไม่ถามซ้ำ)
          G.status = 'moving'; renderAll(); setMsg('ตอบถูก! เดินหน้า 2 ช่อง ⭐', 'good');
          await walk(p, Array.from({length: CFG.BONUS}, (_, i) => p.pos + 1 + i));
        } else if (pen) {
          G.status = 'moving'; renderAll();
          setMsg(pen.start ? 'โอ๊ย! ตอบผิด ต้องกลับไปจุดเริ่มต้น 🚩' : `ตอบผิด ถอยหลัง ${pen.steps} ช่อง 😢`, 'bad');
          if (pen.start) { fxBurst(p.pos, ['💨', '😵', '💫']); await slide(p, 1, 1300); }
          else await walk(p, Array.from({length: pen.steps}, (_, i) => p.pos - 1 - i));
        } else setMsg(ok ? 'ตอบถูก! แต่โบนัสเกินช่อง 100 จึงอยู่ที่เดิม' : 'ไม่เป็นไร ครั้งหน้าเอาใหม่นะ 💪', ok ? 'good' : '');
        res();
      };
    });
  });
}

/* ============ 6.4 / 10.4 Victory & Summary ============ */
function win(p) {
  G.status = 'won'; G.winner = p.id; addLog(`🏆 ${p.name} ถึงช่อง 100 และเป็นผู้ชนะ!`); setMsg(`🏆 ${p.name} ${p.emoji} ชนะแล้ว!`, 'good');
  renderAll(); saveGame(); Snd.win(); confetti(); setTimeout(showSummary, D(1500));
}
function showSummary() {
  const acc = p => p.right + p.wrong ? Math.round(p.right * 100 / (p.right + p.wrong)) : 0;
  const w = G.players.find(p => p.id === G.winner);
  const order = [w, ...G.players.filter(p => p !== w).sort((a, b) => b.pos - a.pos)];
  const best = p => { let bi = -1, bp = -1; Object.entries(p.cat).forEach(([i, c]) => { const v = c.r / c.t; if (v > bp) { bp = v; bi = i; } }); return bp > 0 ? CFG.CATS[bi] : '-'; };
  const tot = CFG.CATS.map((n, i) => { let r = 0, t = 0; G.players.forEach(p => { const c = p.cat[i]; if (c) { r += c.r; t += c.t; } }); return {n, pct: t ? Math.round(r * 100 / t) : 0, t}; });
  openModal(`<div class="trophy">🏆</div><h2 style="text-align:center">${esc(w.name)} ${w.emoji} ชนะเลิศ!</h2>
    ${order.map((p, i) => `<div class="rank ${i ? '' : 'first'}"><span class="m">${['🥇', '🥈', '🥉'][i] || (i + 1)}</span><span class="token" style="position:static;--cell:50px;--sz:.9;transform:none;background:${p.color}">${p.emoji}</span>
      <div class="info"><b>${esc(p.name)}</b> · ช่อง ${p.pos}<br>✅ ${p.right} ❌ ${p.wrong} · แม่นยำ ${acc(p)}% · ⭐ ${p.score}<br>หมวดที่ทำได้ดี: ${best(p)}<div class="bar"><i style="width:${acc(p)}%"></i></div></div></div>`).join('')}
    <h3>📊 ความแม่นยำแยกตามหมวด (ทุกคนรวมกัน)</h3>
    ${tot.map(t => `<div class="crow">${t.n} ${t.t ? `<b>${t.pct}%</b> (${t.t} ข้อ)` : '<i>ยังไม่มีข้อมูล</i>'}<div class="bar"><i style="width:${t.pct}%"></i></div></div>`).join('')}
    <div class="modal-btns"><button class="btn" id="sHome">กลับหน้าหลัก</button><button class="btn" id="sClose">ดูกระดาน</button><button class="btn primary" id="sAgain">เล่นอีกครั้ง 🎮</button></div>`);
  $('#sClose').onclick = () => { closeModal(); renderAll(); };
  $('#sAgain').onclick = () => { closeModal(); restartGame(); };
  $('#sHome').onclick = () => { closeModal(); goHome(); };
}

/* ============ เริ่มเกม / เมนูควบคุม ============ */
function startGame(players) {
  G = {players: players.map(p => ({id: p.id, ci: p.ci, name: p.name, emoji: p.emoji, color: p.color, pos: 1, right: 0, wrong: 0, score: 0, cat: {}, joinNext: false})),
    turn: 0, last: null, status: 'idle', log: [], pool: null, winner: null, msg: '', msgClass: ''};
  showScreen('game'); closeModal(); $('#confetti').innerHTML = ''; buildBoard(); setDice(0);
  setMsg(`ถึงตาของ${G.players[0].name} ${G.players[0].emoji} แล้ว! กดทอยลูกเต๋าได้เลย`); addLog('เริ่มเกมแล้ว! ขอให้สนุก 🎮');
  renderAll(); saveGame();
}
function restartGame() { startGame(G.players.map(p => ({...p}))); }
function goHome() { showScreen('welcome'); refreshResume(); }
function refreshResume() { const s = Store.get('ca_game', null); $('#btnResume').hidden = !(s && s.players && s.status !== 'won'); }
function resumeGame() {
  const s = Store.get('ca_game', null); if (!s) return;
  G = s; if (!['next', 'won'].includes(G.status)) G.status = 'idle';
  showScreen('game'); closeModal(); buildBoard(); setDice(G.last || 0); renderAll();
}
function updateSoundBtn() { const b = $('#mSound'); b.textContent = Snd.on ? '🔊 เสียง: เปิด' : '🔇 เสียง: ปิด'; b.setAttribute('aria-pressed', Snd.on); }
function pauseGame() {
  openModal('<h2>⏸️ หยุดเกมชั่วคราว</h2><p>เกมถูกหยุดไว้ พร้อมเมื่อไหร่กดเล่นต่อได้เลย</p><div class="modal-btns"><button class="btn primary" id="resume">▶️ เล่นต่อ</button></div>');
  $('#resume').onclick = () => { closeModal(); renderAll(); };
}

/* ============ เริ่มต้นระบบ ============ */
function init() {
  Snd.on = !!settings.sound; updateSoundBtn();
  const bg = $('#bg'), em = ['☁️', '⭐', '✨', '💻', '🖥️', '⌨️', '🖱️', '💾', '🌈'];
  for (let i = 0; i < 22; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length]; s.style.left = rnd(0, 96) + '%'; s.style.top = rnd(0, 94) + '%'; s.style.fontSize = rnd(1.4, 3) + 'rem'; s.style.animationDelay = rnd(0, 8) + 's'; bg.appendChild(s); }
  if (settings.names) { setupPlayers = []; settings.names.slice(0, CFG.MAX).forEach((n, i) => { const p = newPlayer(setupPlayers); p.name = n || p.name; setupPlayers.push(p); }); }
  const ps = $('#penaltySel'); ps.value = settings.penalty || 'back12';
  ps.onchange = () => { settings.penalty = ps.value; Store.set('ca_settings', {...settings, names: setupPlayers.map(p => p.name)}); };
  $('#btnStart').onclick = openSetup;
  $('#btnResume').onclick = resumeGame;
  $('#btnHow').onclick = () => info(RULES_HTML);
  $('#btnKnow').onclick = () => info(knowledgeHtml());
  $('#btnBackHome').onclick = goHome;
  $('#btnGo').onclick = () => { if (setupPlayers.length >= CFG.MIN && setupPlayers.length <= CFG.MAX) startGame(setupPlayers); };
  $('#rollBtn').onclick = roll; $('#nextBtn').onclick = nextTurn;
  $('#mPause').onclick = pauseGame; $('#mPlayers').onclick = openGamePlayers;
  $('#mRules').onclick = () => { info(RULES_HTML); $('#mClose').onclick = () => { closeModal(); renderAll(); }; };
  $('#mSound').onclick = () => { Snd.on = !Snd.on; settings.sound = Snd.on; Store.set('ca_settings', {...settings, names: setupPlayers.map(p => p.name)}); updateSoundBtn(); Snd.tone(660, .1); };
  $('#mRestart').onclick = () => confirmBox('ต้องการเริ่มเกมใหม่ใช่ไหม? ความคืบหน้าปัจจุบันจะหายไป', restartGame);
  $('#mHome').onclick = () => confirmBox('ต้องการกลับหน้าหลักใช่ไหม? ระบบจะบันทึกเกมนี้ไว้ให้เล่นต่อได้', goHome);
  new ResizeObserver(sizeBoard).observe($('#board'));
  refreshResume();
}
init();
