// Tiwtel — /demo admin-shell. Entirely self-contained: no backend, no Google
// Sheets, no network calls. All data is mocked in this file and kept only in
// localStorage on the visitor's own browser, so anyone can click around
// freely and "รีเซ็ตข้อมูลเดโม" always restores the starting scenario.
(function () {
  "use strict";

  var STORAGE_KEY = "tiwtel-demo-state-v1";

  // ---------- Date helpers (always anchored to "today", so the demo looks
  // alive whenever someone opens it) ----------
  function todayMidnight() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function addDays(date, n) {
    var d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }
  function dayKey(date) {
    return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
  }
  var THAI_DOW = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
  var THAI_MONTH = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  function fmtShort(date) { return date.getDate() + " " + THAI_MONTH[date.getMonth()]; }
  function fmtDow(date) { return THAI_DOW[date.getDay()]; }
  function fmtBaht(n) { return "฿" + n.toLocaleString("en-US"); }

  var TODAY = todayMidnight();

  // ---------- Fixed reference data ----------
  var ROOMS = [
    { id: "r1", name: "Deluxe Double 1", type: "ห้องคู่ Deluxe", price: 890 },
    { id: "r2", name: "Deluxe Double 2", type: "ห้องคู่ Deluxe", price: 890 },
    { id: "r3", name: "Twin 1", type: "ห้องคู่ Twin", price: 750 },
    { id: "r4", name: "Twin 2", type: "ห้องคู่ Twin", price: 750 },
    { id: "r5", name: "Family Suite", type: "ห้องครอบครัว", price: 1800 },
    { id: "r6", name: "Dorm หญิง 4 เตียง", type: "ห้องรวมหญิง", price: 350 },
    { id: "r7", name: "Dorm รวม 6 เตียง", type: "ห้องรวมผสม", price: 320 },
    { id: "r8", name: "Pool Villa", type: "วิลล่าส่วนตัว", price: 3200 },
  ];
  var GUESTS = [
    "คุณสมชาย ใจดี", "คุณนภา เรืองศรี", "Mr. John Carter", "คุณปิยะดา วงศ์เจริญ",
    "Ms. Emma Wilson", "คุณธนากร สกุลไทย", "คุณวรรณา ชื่นชม", "Mr. Daniel Kim",
    "คุณอรุณี ทองคำ", "คุณพีรพัฒน์ แสงทอง", "Ms. Sophie Martin", "คุณกิตติศักดิ์ บุญมา",
    "คุณรัตนา ศรีสุข", "Mr. Liam Chen", "คุณสุภาพร วัฒนกุล", "คุณเอกชัย พรหมมา",
  ];
  var CHANNELS = ["Direct", "LINE", "Agoda", "Booking.com", "Agoda", "Direct"];
  var HOUSEKEEPERS = ["พี่แหวว", "น้องปลา", "พี่ตุ้ม"];

  // bookings: offsets are relative to TODAY (0 = today). Hand-placed so the
  // 7-day visible window (0..6) is well covered, with some already checked
  // out (negative) and some further out (for the Overview month total).
  var BOOKING_SEED = [
    { room: "r1", offset: -2, nights: 3, status: "paid", channel: "Agoda" },
    { room: "r2", offset: 0, nights: 2, status: "paid", channel: "Direct" },
    { room: "r3", offset: -1, nights: 4, status: "deposit", channel: "Booking.com" },
    { room: "r4", offset: 1, nights: 2, status: "paid", channel: "LINE" },
    { room: "r5", offset: 0, nights: 1, status: "deposit", channel: "Direct" },
    { room: "r6", offset: 2, nights: 3, status: "paid", channel: "Agoda" },
    { room: "r7", offset: 0, nights: 1, status: "due", channel: "Booking.com" },
    { room: "r8", offset: 3, nights: 2, status: "paid", channel: "Direct" },
    { room: "r1", offset: 2, nights: 2, status: "paid", channel: "LINE" },
    { room: "r3", offset: 4, nights: 2, status: "deposit", channel: "Agoda" },
    { room: "r6", offset: 6, nights: 1, status: "paid", channel: "Direct" },
    { room: "r2", offset: -6, nights: 2, status: "paid", channel: "Agoda" },
    { room: "r5", offset: -9, nights: 2, status: "paid", channel: "Direct" },
    { room: "r8", offset: -14, nights: 3, status: "paid", channel: "Booking.com" },
    { room: "r4", offset: -18, nights: 2, status: "paid", channel: "Direct" },
    { room: "r7", offset: -21, nights: 1, status: "paid", channel: "LINE" },
    { room: "r1", offset: -24, nights: 2, status: "paid", channel: "Agoda" },
    { room: "r3", offset: 7, nights: 1, status: "due", channel: "Agoda" },
    { room: "r5", offset: 5, nights: 3, status: "paid", channel: "Direct" },
    { room: "r2", offset: -10, nights: 2, status: "paid", channel: "Booking.com" },
  ];

  function buildDefaultState() {
    var bookings = BOOKING_SEED.map(function (b, i) {
      var room = ROOMS.filter(function (r) { return r.id === b.room; })[0];
      var total = room.price * b.nights;
      var deposit = b.status === "paid" ? total : b.status === "deposit" ? Math.round(total * 0.3) : 0;
      return {
        id: "bk" + i,
        roomId: b.room,
        checkIn: dayKey(addDays(TODAY, b.offset)),
        offset: b.offset,
        nights: b.nights,
        guest: GUESTS[i % GUESTS.length],
        channel: b.channel,
        status: b.status, // paid | deposit | due
        total: total,
        deposit: deposit,
        balance: total - deposit,
      };
    });

    var housekeeping = ROOMS.map(function (r, i) {
      var stages = ["dirty", "progress", "clean"];
      return {
        roomId: r.id,
        stage: stages[i % 3],
        housekeeper: HOUSEKEEPERS[i % HOUSEKEEPERS.length],
      };
    });

    return { bookings: bookings, housekeeping: housekeeping };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.bookings && parsed.housekeeping) return parsed;
      }
    } catch (e) { /* ignore and fall through to default */ }
    return buildDefaultState();
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: demo still works in-memory */ }
  }

  var state = loadState();

  function roomById(id) { return ROOMS.filter(function (r) { return r.id === id; })[0]; }
  function bookingCoversOffset(b, offset) { return offset >= b.offset && offset < b.offset + b.nights; }
  function bookingForRoomOnOffset(roomId, offset) {
    return state.bookings.filter(function (b) { return b.roomId === roomId && bookingCoversOffset(b, offset); })[0] || null;
  }

  // ---------- Toast ----------
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("demo-toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  // ---------- Tabs ----------
  function showView(name) {
    document.querySelectorAll(".demo-tab").forEach(function (t) { t.classList.toggle("active", t.dataset.view === name); });
    document.querySelectorAll(".demo-view").forEach(function (v) { v.classList.toggle("active", v.id === "view-" + name); });
    render();
  }

  // ---------- Overview ----------
  function renderOverview() {
    var monthBookings = state.bookings.filter(function (b) { return b.offset > -30 && b.offset <= 6; });
    var monthRevenue = monthBookings.reduce(function (sum, b) { return sum + b.total; }, 0);
    var last30 = state.bookings.filter(function (b) { return b.offset >= -30; });
    var direct = last30.filter(function (b) { return b.channel === "Direct" || b.channel === "LINE"; }).length;
    var directPct = Math.round((direct / last30.length) * 100);
    var otaPct = 100 - directPct;
    var occToday = ROOMS.filter(function (r) { return bookingForRoomOnOffset(r.id, 0); }).length;

    document.getElementById("kpi-revenue").textContent = fmtBaht(monthRevenue);
    document.getElementById("kpi-occ").textContent = occToday + " / " + ROOMS.length + " ห้อง";
    document.getElementById("kpi-bookings").textContent = String(last30.length) + " รายการ";
    document.getElementById("kpi-direct").textContent = directPct + "%";

    var split = document.getElementById("direct-split");
    split.innerHTML =
      '<div class="seg direct" style="width:' + directPct + '%">' + directPct + "% จองตรง</div>" +
      '<div class="seg ota" style="width:' + otaPct + '%">' + otaPct + "% ผ่าน OTA</div>";

    // last 14 days revenue bar list
    var days = [];
    for (var i = 13; i >= 0; i--) days.push(-i);
    var dayTotals = days.map(function (off) {
      var total = state.bookings.filter(function (b) { return bookingCoversOffset(b, off); })
        .reduce(function (s, b) { return s + Math.round(b.total / b.nights); }, 0);
      return { off: off, total: total };
    });
    var max = Math.max.apply(null, dayTotals.map(function (d) { return d.total; }).concat([1]));
    var barlist = document.getElementById("revenue-barlist");
    barlist.innerHTML = dayTotals.map(function (d) {
      var label = fmtShort(addDays(TODAY, d.off));
      var pct = Math.round((d.total / max) * 100);
      return '<div class="demo-barrow"><span class="barlabel">' + label + '</span>' +
        '<div class="demo-bartrack"><div class="demo-barfill" style="width:' + pct + '%"></div></div>' +
        '<span class="demo-barval">' + fmtBaht(d.total) + "</span></div>";
    }).join("");

    // today's guest list
    var todays = state.bookings.filter(function (b) { return bookingCoversOffset(b, 0); });
    var tbody = document.getElementById("today-tbody");
    if (!todays.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="color:var(--ink-faint)">ไม่มีแขกเข้าพักวันนี้</td></tr>';
    } else {
      tbody.innerHTML = todays.map(function (b) {
        var room = roomById(b.roomId);
        return "<tr><td>" + b.guest + "</td><td>" + room.name + "</td><td>" + b.channel + "</td>" +
          "<td>" + statusBadge(b.status) + "</td><td>" + fmtBaht(b.balance) + "</td></tr>";
      }).join("");
    }
  }

  function statusBadge(status) {
    if (status === "paid") return '<span class="demo-status paid">ชำระครบ</span>';
    if (status === "deposit") return '<span class="demo-status deposit">มัดจำแล้ว</span>';
    return '<span class="demo-status due">ค้างชำระ</span>';
  }

  // ---------- Calendar ----------
  var calendarDays = [0, 1, 2, 3, 4, 5, 6];
  function renderCalendar() {
    var thead = document.getElementById("cal-thead");
    thead.innerHTML = '<tr><th>ห้อง</th>' + calendarDays.map(function (off) {
      var d = addDays(TODAY, off);
      var cls = off === 0 ? "today-col" : "";
      return '<th class="' + cls + '">' + fmtDow(d) + " " + fmtShort(d) + "</th>";
    }).join("") + "</tr>";

    var tbody = document.getElementById("cal-tbody");
    tbody.innerHTML = ROOMS.map(function (room) {
      var cells = calendarDays.map(function (off) {
        var b = bookingForRoomOnOffset(room.id, off);
        if (!b) {
          return '<td><button class="demo-cal-cell empty" data-action="new" data-room="' + room.id + '" data-offset="' + off + '">ว่าง</button></td>';
        }
        var cls = b.status === "deposit" ? "booked deposit-only" : "booked";
        var label = b.guest.replace(/^(คุณ|Mr\.|Ms\.)\s*/, "").split(" ")[0];
        return '<td><button class="demo-cal-cell ' + cls + '" data-action="detail" data-booking="' + b.id + '">' + label + "</button></td>";
      }).join("");
      return "<tr><td class=\"roomcell\">" + room.name + "<br><span style=\"font-size:11px;color:var(--ink-faint);font-weight:400\">" + room.type + "</span></td>" + cells + "</tr>";
    }).join("");
  }

  function openBookingDetail(bookingId) {
    var b = state.bookings.filter(function (x) { return x.id === bookingId; })[0];
    if (!b) return;
    var room = roomById(b.roomId);
    var box = document.getElementById("modal-box");
    box.innerHTML =
      '<button class="demo-modal-close" data-close>✕</button>' +
      "<h3>" + b.guest + "</h3>" +
      '<div class="sub">' + room.name + " · เช็คอิน " + fmtShort(addDays(TODAY, b.offset)) + " · " + b.nights + " คืน</div>" +
      '<div class="demo-modal-row"><span>ช่องทางการจอง</span><span>' + b.channel + "</span></div>" +
      '<div class="demo-modal-row"><span>ยอดรวม</span><span>' + fmtBaht(b.total) + "</span></div>" +
      '<div class="demo-modal-row"><span>ชำระแล้ว</span><span>' + fmtBaht(b.deposit) + "</span></div>" +
      '<div class="demo-modal-row"><span>คงเหลือ</span><span>' + fmtBaht(b.balance) + "</span></div>" +
      '<div class="demo-modal-row"><span>สถานะ</span><span>' + statusBadge(b.status) + "</span></div>" +
      '<div class="demo-modal-actions">' +
      (b.status !== "paid" ? '<button class="btn btn-primary" data-mark-paid="' + b.id + '" style="padding:10px 18px;font-size:13px">ทำเครื่องหมายว่าชำระครบ</button>' : "") +
      '<button class="btn btn-outline" data-close style="padding:10px 18px;font-size:13px">ปิด</button></div>';
    document.getElementById("modal-overlay").hidden = false;
  }

  function openNewBooking(roomId, offset) {
    var room = roomById(roomId);
    var d = addDays(TODAY, offset);
    var box = document.getElementById("modal-box");
    box.innerHTML =
      '<button class="demo-modal-close" data-close>✕</button>' +
      "<h3>สร้างการจองใหม่ (เดโม)</h3>" +
      '<div class="sub">' + room.name + " · เช็คอิน " + fmtShort(d) + "</div>" +
      '<div class="demo-field"><label>ชื่อแขก</label><input id="nb-guest" placeholder="เช่น คุณวิภา ใจเย็น" /></div>' +
      '<div class="demo-field"><label>จำนวนคืน</label><input id="nb-nights" type="number" min="1" max="14" value="2" /></div>' +
      '<div class="demo-field"><label>ช่องทาง</label><select id="nb-channel"><option>Direct</option><option>LINE</option><option>Agoda</option><option>Booking.com</option></select></div>' +
      '<div class="demo-modal-actions">' +
      '<button class="btn btn-primary" id="nb-submit" style="padding:10px 18px;font-size:13px">บันทึกการจอง</button>' +
      '<button class="btn btn-outline" data-close style="padding:10px 18px;font-size:13px">ยกเลิก</button></div>';
    document.getElementById("modal-overlay").hidden = false;
    document.getElementById("nb-submit").addEventListener("click", function () {
      var guest = document.getElementById("nb-guest").value.trim() || "แขกตัวอย่าง";
      var nights = Math.max(1, Math.min(14, parseInt(document.getElementById("nb-nights").value, 10) || 1));
      var channel = document.getElementById("nb-channel").value;
      var total = room.price * nights;
      state.bookings.push({
        id: "bk" + Date.now(),
        roomId: roomId,
        checkIn: dayKey(d),
        offset: offset,
        nights: nights,
        guest: guest,
        channel: channel,
        status: "deposit",
        total: total,
        deposit: Math.round(total * 0.3),
        balance: total - Math.round(total * 0.3),
      });
      saveState();
      closeModal();
      toast("สร้างการจองของ " + guest + " แล้ว (ข้อมูลตัวอย่าง)");
      render();
    });
  }

  function closeModal() { document.getElementById("modal-overlay").hidden = true; }

  // ---------- Bills ----------
  var selectedBillId = null;
  function renderBills() {
    var sorted = state.bookings.slice().sort(function (a, b) { return b.offset - a.offset; }).slice(0, 14);
    var tbody = document.getElementById("bills-tbody");
    tbody.innerHTML = sorted.map(function (b) {
      var room = roomById(b.roomId);
      return '<tr data-bill="' + b.id + '"><td>#' + b.id.slice(-5).toUpperCase() + "</td><td>" + b.guest + "</td><td>" + room.name + "</td>" +
        "<td>" + fmtBaht(b.total) + "</td><td>" + statusBadge(b.status) + "</td></tr>";
    }).join("");
    if (!selectedBillId && sorted.length) selectedBillId = sorted[0].id;
    renderReceiptPreview();
  }
  function renderReceiptPreview() {
    var panel = document.getElementById("receipt-preview");
    var b = state.bookings.filter(function (x) { return x.id === selectedBillId; })[0];
    if (!b) { panel.innerHTML = '<div class="demo-receipt-empty">เลือกรายการทางซ้ายเพื่อดูใบเสร็จ</div>'; return; }
    var room = roomById(b.roomId);
    var stampColor = b.status === "paid" ? "#7fae84" : b.status === "deposit" ? "#caa43c" : "#d98a7a";
    var stampText = b.status === "paid" ? "ชำระครบ" : b.status === "deposit" ? "มัดจำแล้ว" : "ค้างชำระ";
    panel.innerHTML =
      '<div class="demo-receipt-card">' +
      '<div class="r-head"><div><div style="font-weight:700;font-size:15px">Baan Suan Hostel</div><div style="font-size:11px;color:rgba(43,32,21,.55)">ใบเสร็จรับเงิน #' + b.id.slice(-5).toUpperCase() + '</div></div>' +
      '<span class="r-stamp" style="background:' + stampColor + '22;color:' + stampColor + '">' + stampText + "</span></div>" +
      '<div class="r-row"><span>ผู้เข้าพัก</span><span>' + b.guest + "</span></div>" +
      '<div class="r-row"><span>ห้องพัก</span><span>' + room.name + "</span></div>" +
      '<div class="r-row"><span>เช็คอิน</span><span>' + fmtShort(addDays(TODAY, b.offset)) + " · " + b.nights + " คืน</span></div>" +
      '<div class="r-row"><span>ราคา/คืน</span><span>' + fmtBaht(room.price) + "</span></div>" +
      '<div class="r-row"><span>ชำระแล้ว</span><span>' + fmtBaht(b.deposit) + "</span></div>" +
      '<div class="r-row"><span>คงเหลือ</span><span>' + fmtBaht(b.balance) + "</span></div>" +
      '<div class="r-row total"><span>ยอดรวม</span><span>' + fmtBaht(b.total) + "</span></div>" +
      '<div class="demo-qr">ตัวอย่าง<br>QR PromptPay</div>' +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" id="receipt-share" style="padding:10px 18px;font-size:13px">แชร์ใบเสร็จให้แขก</button></div>';
    document.getElementById("receipt-share").addEventListener("click", function () {
      toast("ในระบบจริง ใบเสร็จนี้จะถูกส่งให้แขกทันทีผ่าน LINE หรืออีเมล");
    });
  }

  // ---------- Housekeeping ----------
  var HK_STAGES = [
    { key: "dirty", label: "รอทำความสะอาด", status: "dirty" },
    { key: "progress", label: "กำลังทำความสะอาด", status: "progress" },
    { key: "clean", label: "พร้อมรับแขก", status: "clean" },
  ];
  function renderHousekeeping() {
    HK_STAGES.forEach(function (stage, idx) {
      var items = state.housekeeping.filter(function (h) { return h.stage === stage.key; });
      var col = document.getElementById("hk-col-" + stage.key);
      col.querySelector(".count").textContent = items.length;
      var body = col.querySelector(".hk-items");
      if (!items.length) {
        body.innerHTML = '<div class="demo-kempty">ไม่มีห้องในขั้นนี้</div>';
        return;
      }
      body.innerHTML = items.map(function (h) {
        var room = roomById(h.roomId);
        var nextLabel = idx < HK_STAGES.length - 1 ? "ย้ายไป \"" + HK_STAGES[idx + 1].label + "\" →" : "↻ รีเซ็ตห้องนี้";
        return '<div class="demo-kcard"><div class="room">' + room.name + '</div>' +
          '<div class="meta">รับผิดชอบ: ' + h.housekeeper + '</div>' +
          '<button data-hk-move="' + h.roomId + '">' + nextLabel + "</button></div>";
      }).join("");
    });
  }
  function moveHousekeeping(roomId) {
    var h = state.housekeeping.filter(function (x) { return x.roomId === roomId; })[0];
    if (!h) return;
    var idx = HK_STAGES.map(function (s) { return s.key; }).indexOf(h.stage);
    var nextIdx = (idx + 1) % HK_STAGES.length;
    h.stage = HK_STAGES[nextIdx].key;
    saveState();
    renderHousekeeping();
    toast(roomById(roomId).name + " → " + HK_STAGES[nextIdx].label);
  }

  // ---------- Report ----------
  function renderReport() {
    var revByRoom = ROOMS.map(function (room) {
      var total = state.bookings.filter(function (b) { return b.roomId === room.id && b.offset > -60; })
        .reduce(function (s, b) { return s + b.total; }, 0);
      return { room: room, total: total };
    }).sort(function (a, b) { return b.total - a.total; });
    var max = Math.max.apply(null, revByRoom.map(function (r) { return r.total; }).concat([1]));
    document.getElementById("report-by-room").innerHTML = revByRoom.map(function (r) {
      var pct = Math.round((r.total / max) * 100);
      return '<div class="demo-barrow"><span class="barlabel">' + r.room.name + '</span>' +
        '<div class="demo-bartrack"><div class="demo-barfill" style="width:' + pct + '%"></div></div>' +
        '<span class="demo-barval">' + fmtBaht(r.total) + "</span></div>";
    }).join("");

    var months = [];
    for (var i = 5; i >= 0; i--) {
      var ref = addDays(TODAY, -i * 30);
      var total = state.bookings.filter(function (b) { return Math.floor(-b.offset / 30) === i; })
        .reduce(function (s, b) { return s + b.total; }, 0);
      // scale sparse seed data up so a 6-month trend still looks like a real property
      total = total || Math.round(40000 + Math.random() * 20000);
      months.push({ label: THAI_MONTH[ref.getMonth()], total: total });
    }
    var maxM = Math.max.apply(null, months.map(function (m) { return m.total; }));
    document.getElementById("report-by-month").innerHTML = months.map(function (m) {
      var pct = Math.round((m.total / maxM) * 100);
      return '<div class="demo-barrow"><span class="barlabel">' + m.label + '</span>' +
        '<div class="demo-bartrack"><div class="demo-barfill" style="width:' + pct + '%"></div></div>' +
        '<span class="demo-barval">' + fmtBaht(m.total) + "</span></div>";
    }).join("");

    var repeat = GUESTS.length ? Math.max(2, Math.round(state.bookings.length * 0.18)) : 0;
    document.getElementById("report-repeat").textContent = repeat + " คน";
  }

  function render() {
    renderOverview();
    renderCalendar();
    renderBills();
    renderHousekeeping();
    renderReport();
  }

  // ---------- Wiring ----------
  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".demo-tab");
    if (tab) { showView(tab.dataset.view); return; }

    var calBtn = e.target.closest(".demo-cal-cell");
    if (calBtn) {
      if (calBtn.dataset.action === "detail") openBookingDetail(calBtn.dataset.booking);
      else openNewBooking(calBtn.dataset.room, parseInt(calBtn.dataset.offset, 10));
      return;
    }

    var markPaid = e.target.closest("[data-mark-paid]");
    if (markPaid) {
      var b = state.bookings.filter(function (x) { return x.id === markPaid.dataset.markPaid; })[0];
      if (b) { b.status = "paid"; b.deposit = b.total; b.balance = 0; saveState(); }
      closeModal(); render();
      toast("อัปเดตสถานะการชำระเงินแล้ว");
      return;
    }

    if (e.target.closest("[data-close]")) { closeModal(); return; }
    if (e.target === document.getElementById("modal-overlay")) { closeModal(); return; }

    var billRow = e.target.closest("tr[data-bill]");
    if (billRow) { selectedBillId = billRow.dataset.bill; renderReceiptPreview(); return; }

    var hkBtn = e.target.closest("[data-hk-move]");
    if (hkBtn) { moveHousekeeping(hkBtn.dataset.hkMove); return; }

    var resetBtn = e.target.closest("#demo-reset");
    if (resetBtn) {
      state = buildDefaultState();
      saveState();
      selectedBillId = null;
      render();
      toast("รีเซ็ตข้อมูลตัวอย่างเรียบร้อย");
      return;
    }
  });

  showView("overview");
})();
