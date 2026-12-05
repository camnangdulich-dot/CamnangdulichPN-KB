(function () {
  "use strict";

  // ---------- Mobile menu ----------
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Level filter ----------
  var chips = document.querySelectorAll(".filters .chip");
  var routeCards = document.querySelectorAll(".route-cards .card");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var lv = chip.getAttribute("data-level");
      chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
      routeCards.forEach(function (card) {
        card.classList.remove("pulse");
        card.classList.toggle("hide", lv !== "all" && card.getAttribute("data-level") !== lv);
      });
    });
  });

  // ---------- Route matcher ----------
  var matcher = document.getElementById("matcher");
  if (matcher) {
    matcher.addEventListener("submit", function (e) {
      e.preventDefault();
      var time = +matcher.elements.time.value;
      var fit = +matcher.elements.fit.value;
      var budget = +matcher.elements.budget.value;
      var ids, text;
      if (time >= 3 && fit >= 3 && budget >= 3) {
        ids = ["son-doong-card", "hang-en"];
        text = "Bạn có thể nhắm tới Hang Sơn Đoòng. Hãy hỏi nhà điều hành sớm vì lịch rất kín, và làm kế hoạch chuẩn bị 24 tuần. Hang Én là chuyến thử sức rất tốt trước đó.";
      } else if (time >= 2 && fit >= 2 && budget >= 2) {
        ids = ["hang-en", "tu-lan", "hang-toi"];
        text = "Hợp với tuyến trekking có cắm trại: Hang Én hoặc Tú Làn, thêm Sông Chày – Hang Tối nếu còn thời gian.";
      } else if (time >= 1 && fit >= 2) {
        ids = ["hang-toi", "nuoc-mooc", "phong-nha"];
        text = "Bạn hợp với ngày vận động: Sông Chày – Hang Tối, rồi nghỉ ở suối Nước Moọc. Ngày còn lại đi Động Phong Nha.";
      } else {
        ids = ["phong-nha", "thien-duong", "nuoc-mooc"];
        text = "Hãy bắt đầu với tuyến nhẹ nhàng: Động Phong Nha bằng thuyền, Động Thiên Đường đi trên lối ván gỗ, và suối Nước Moọc để thư giãn.";
      }
      var out = document.getElementById("matcher-result");
      out.className = "result ok";
      out.textContent = text;
      chips.forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-level") === "all"); });
      routeCards.forEach(function (card) {
        card.classList.remove("hide");
        card.classList.toggle("pulse", ids.indexOf(card.id) !== -1);
      });
    });
  }

  // ---------- Season matrix ----------
  // o = thuận lợi, l = hạn chế / có thể đóng, x = thường đóng. Dữ liệu tổng hợp, chỉ tham khảo.
  var rows = [
    ["Hang Sơn Đoòng", "oooooooo" + "xxxx"],
    ["Hang Én (2 ngày 1 đêm)", "oooooooo" + "lxxo"],
    ["Tú Làn (tour 1 ngày; tour nhiều ngày theo lịch)", "oooooooooooo"],
    ["Động Phong Nha (thuyền)", "oooooooo" + "lll" + "o"],
    ["Động Thiên Đường", "oooooooooooo"],
    ["Sông Chày – Hang Tối, Nước Moọc", "ll" + "oooooo" + "lxll"]
  ];
  var notes = [
    "Tháng 1: Sơn Đoòng bắt đầu mùa, trời lạnh, nên có áo mưa. Hang Tối và Nước Moọc còn hạn chế vì lạnh.",
    "Tháng 2: bắt đầu giai đoạn thuận lợi cho nhiều hang. Trời vẫn mát, có thể thấy tia nắng qua doline ở Sơn Đoòng.",
    "Tháng 3: thời tiết ấm dần, Hang Tối và Nước Moọc thường mở lại thuận lợi.",
    "Tháng 4: thường dễ chịu nhất, mây và sương dễ hình thành trong Sơn Đoòng.",
    "Tháng 5: thời tiết dễ chịu, phù hợp hầu hết các tuyến.",
    "Tháng 6: bắt đầu nóng, thích hợp bơi ở suối và sông.",
    "Tháng 7: nóng, nên đi sớm trong ngày. Hang sông và suối thuận lợi.",
    "Tháng 8: tháng cuối mùa Sơn Đoòng, nóng. Theo dõi dự báo mưa bão.",
    "Tháng 9: bắt đầu mùa lũ. Hang Én mở đến giữa tháng; hang sông có thể đóng trước vài giờ. Sơn Đoòng đã đóng cửa.",
    "Tháng 10: cao điểm lũ, Hang Én, nhiều hang sông và Nước Moọc đóng. Động Thiên Đường vẫn mở trừ khi có bão.",
    "Tháng 11: lũ rút dần nhưng Hang Én chưa mở lại (mở từ tháng 12). Kiểm tra mực nước trong ngày.",
    "Tháng 12: Hang Én mở lại, trời mát. Kiểm tra mực nước và thời tiết trước khi đi."
  ];
  var tbody = document.querySelector("#matrix tbody");
  if (tbody) {
    var label = { o: "Thuận lợi", l: "Hạn chế", x: "Thường đóng" };
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var th = document.createElement("td");
      th.textContent = r[0];
      tr.appendChild(th);
      r[1].split("").forEach(function (c) {
        var td = document.createElement("td");
        var dot = document.createElement("span");
        dot.className = "dot " + c;
        dot.setAttribute("role", "img");
        dot.setAttribute("aria-label", label[c]);
        td.appendChild(dot);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }
  var monthBtns = document.querySelectorAll(".months .chip");
  var note = document.getElementById("month-note");
  monthBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var m = +b.getAttribute("data-m");
      monthBtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      document.querySelectorAll("#matrix tr").forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (cell, i) {
          cell.classList.toggle("sel", i === m + 1);
        });
      });
      if (note) note.textContent = notes[m];
    });
  });

  // ---------- Readiness self-check ----------
  var readiness = document.getElementById("readiness");
  if (readiness) {
    readiness.addEventListener("submit", function (e) {
      e.preventDefault();
      var boxes = readiness.querySelectorAll("input[type=checkbox]");
      var missing = 0;
      boxes.forEach(function (b) { if (!b.checked) missing++; });
      var out = document.getElementById("readiness-result");
      out.className = "result";
      if (missing === 0) {
        out.classList.add("ok");
        out.textContent = "Bạn đáp ứng các yêu cầu cơ bản. Đây chỉ là tự đánh giá; nhà điều hành sẽ xác nhận lại sức khỏe và kinh nghiệm của bạn khi đặt tour.";
      } else {
        out.classList.add("warn");
        out.textContent = "Bạn chưa đáp ứng " + missing + "/" + boxes.length + " mục. Hãy luyện tập thêm theo kế hoạch 24 tuần, hoặc cân nhắc tuyến nhẹ hơn như Hang Én.";
      }
    });
  }

  // ---------- Cost estimator ----------
  var calc = document.getElementById("calc");
  if (calc) {
    var fmt = new Intl.NumberFormat("vi-VN");
    var val = function (n) {
      var v = parseFloat(calc.elements[n].value);
      return isNaN(v) || v < 0 ? 0 : v;
    };
    var update = function () {
      var g = Math.max(1, Math.min(10, val("guests")));
      var perPerson = val("tour") + val("flight") + val("gear") + val("ins") + val("tip");
      var rooms = Math.ceil(g / 2); // hai khách chung một phòng
      var total = perPerson * g + val("nights") * val("room") * rooms;
      document.getElementById("total-vnd").textContent = fmt.format(Math.round(total)) + " đ";
      var fx = val("fx");
      document.getElementById("total-usd").textContent = fx > 0 ? "≈ " + fmt.format(Math.round(total / fx)) + " USD (tính 2 khách/phòng)" : "";
    };
    calc.addEventListener("input", update);
    update();
  }

  // ---------- Contact form -> mailto ----------
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.email.value.trim() || !f.email.validity.valid) {
        alert("Vui lòng nhập họ tên và email hợp lệ.");
        return;
      }
      var body = ["Họ tên: " + f.name.value, "Email: " + f.email.value, "Chủ đề: " + f.topic.value, "", f.message.value].join("\n");
      window.location.href = "mailto:hello@phongnhacompass.example?subject=" +
        encodeURIComponent("[Phong Nha Compass] " + f.topic.value) + "&body=" + encodeURIComponent(body);
    });
  }

  // ---------- Season strips on cave pages ----------
  document.querySelectorAll(".season-strip").forEach(function (el) {
    var row = el.getAttribute("data-row") || "";
    var names = { o: "Thuận lợi", l: "Hạn chế", x: "Thường đóng" };
    row.split("").forEach(function (c, i) {
      var d = document.createElement("div");
      d.appendChild(document.createTextNode("T" + (i + 1)));
      var dot = document.createElement("span");
      dot.className = "dot " + c;
      dot.setAttribute("role", "img");
      dot.setAttribute("aria-label", "Tháng " + (i + 1) + ": " + names[c]);
      d.appendChild(dot);
      el.appendChild(d);
    });
  });

  // ---------- Reveal on scroll ----------
  var targets = document.querySelectorAll(".card, .panel, .photo, .steps li, .facts, .timeline li");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }
})();
