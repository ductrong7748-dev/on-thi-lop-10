/*
 * NGÂN HÀNG 300 CÂU
 * 100 Toán + 100 Ngữ văn + 100 Tiếng Anh.
 *
 * Mỗi câu:
 * [môn, câu hỏi, [3 lựa chọn], chỉ số đáp án đúng, giải thích, độ khó]
 *
 * Sau khi tải file:
 * window.nganHangCauHoi
 * window.nganHangTheoMon
 *
 * File này chỉ cung cấp dữ liệu; hai trang HTML cần được nối với
 * ngân hàng trước khi các câu này xuất hiện trên web.
 */
(() => {
  "use strict";

  const all = [];
  const seen = new Set();

  function add(subject, level, prompt, correct, wrong1, wrong2, explain) {
    const text = String(prompt).trim();
    const answers = [
      String(correct).trim(),
      String(wrong1).trim(),
      String(wrong2).trim()
    ];

    if (!text || answers.some(answer => !answer) || !String(explain).trim()) {
      throw new Error(`Câu hoặc đáp án bị trống: ${text}`);
    }
    if (new Set(answers).size !== 3) {
      throw new Error(`Các lựa chọn bị trùng: ${text}`);
    }

    const key = `${subject}|${text.toLocaleLowerCase("vi")}`;
    if (seen.has(key)) {
      throw new Error(`Trùng nguyên văn câu hỏi: ${text}`);
    }
    seen.add(key);

    // Đặt đáp án đúng lần lượt ở vị trí 0, 1, 2.
    const correctIndex = all.length % 3;
    const choices = [wrong1, wrong2];
    choices.splice(correctIndex, 0, correct);

    all.push([
      subject,
      text,
      choices.map(String),
      correctIndex,
      String(explain),
      level
    ]);
  }

  // =========================================================
  // TOÁN: 10 nhóm × 10 câu = 100 câu
  // =========================================================

  for (let i = 0; i < 10; i++) {
    const x = i + 2;
    const a = i + 3;
    add(
      "Toán", "Dễ",
      `Giải phương trình x + ${a} = ${x + a}.`,
      `x = ${x}`, `x = ${x + 1}`, `x = ${x - 1}`,
      `Trừ ${a} ở hai vế: x = ${x + a} − ${a} = ${x}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const n = i + 3;
    add(
      "Toán", "Dễ",
      `Căn bậc hai số học của ${n * n} là bao nhiêu?`,
      String(n), String(n + 1), String(-n),
      `Vì ${n}² = ${n * n} và ${n} ≥ 0 nên √${n * n} = ${n}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const x = i + 1;
    const y = 2 * x + 3;
    add(
      "Toán", "Dễ",
      `Với y = 2x + 3, khi x = ${x} thì y bằng bao nhiêu?`,
      String(y), String(y + 2), String(y - 2),
      `Thay x = ${x}: y = 2 × ${x} + 3 = ${y}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const side = i + 5;
    add(
      "Toán", "Dễ",
      `Hình vuông có cạnh ${side} cm. Chu vi bằng bao nhiêu?`,
      `${4 * side} cm`,
      `${side * side} cm`,
      `${2 * side + 4} cm`,
      `Chu vi = 4 × ${side} = ${4 * side} cm.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const x = i + 2;
    const a = i + 1;
    const b = 2 * x + a;
    add(
      "Toán", "Trung bình",
      `Giải phương trình 2x + ${a} = ${b}.`,
      `x = ${x}`, `x = ${x + 1}`, `x = ${x - 1}`,
      `2x = ${b} − ${a} = ${2 * x}, nên x = ${x}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const x = i + 2;
    const k = 2;
    const value = 4 * x * k;
    add(
      "Toán", "Trung bình",
      `Rút gọn (${x} + ${k})² − (${x} − ${k})².`,
      String(value), String(2 * x * k), String(value + 4),
      `(a+b)² − (a−b)² = 4ab; kết quả là ${value}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const x = i + 5;
    const y = i + 1;
    const sum = x + y;
    add(
      "Toán", "Trung bình",
      `Hệ x + y = ${sum}, x − y = 4 có y bằng bao nhiêu?`,
      String(y), String(x), String(y + 2),
      `Cộng hai phương trình: 2x = ${sum + 4}, x = ${x}; y = ${y}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const r1 = i + 2;
    const r2 = i + 4;
    const sum = r1 + r2;
    const product = r1 * r2;
    add(
      "Toán", "Khó",
      `Nếu x₁, x₂ là nghiệm của x² − ${sum}x + ${product} = 0, x₁ + x₂ bằng bao nhiêu?`,
      String(sum), String(product), String(-sum),
      `Theo Viète, x₁ + x₂ = −b/a = ${sum}.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const k = i + 2;
    add(
      "Toán", "Khó",
      `Tam giác vuông có hai cạnh góc vuông ${3 * k} cm và ${4 * k} cm. Cạnh huyền dài bao nhiêu?`,
      `${5 * k} cm`, `${7 * k} cm`, `${3 * k} cm`,
      `Theo Pythagore, cạnh huyền = ${5 * k} cm.`
    );
  }

  for (let i = 0; i < 10; i++) {
    const n = i + 1;
    const angle = n * 30;
    add(
      "Toán", "Khó",
      `Hình quạt bán kính 6 cm, góc ở tâm ${angle}°. Diện tích bằng bao nhiêu?`,
      `${3 * n}π cm²`,
      `${2 * n}π cm²`,
      `${4 * n}π cm²`,
      `S = (${angle}/360) × π × 6² = ${3 * n}π cm².`
    );
  }

  // =========================================================
  // NGỮ VĂN: 20 nhóm × 5 câu = 100 câu
  // =========================================================

  function literature(level, stems, makePrompt, correct, wrong1, wrong2, explain) {
    if (stems.length !== 5) {
      throw new Error("Nhóm Ngữ văn phải có đúng 5 ngữ liệu.");
    }
    stems.forEach(stem => {
      add(
        "Ngữ văn", level, makePrompt(stem),
        correct, wrong1, wrong2, explain
      );
    });
  }

  literature("Dễ",
    ["Nhanh như gió", "Trắng như mây", "Sáng như sao",
     "Khỏe như voi", "Êm như lời ru"],
    s => `Cụm từ “${s}” sử dụng biện pháp nào?`,
    "So sánh", "Nhân hóa", "Điệp ngữ",
    "Từ “như” tạo phép so sánh."
  );

  literature("Dễ",
    ["Mặt trời thức dậy", "Dòng sông ôm bờ bãi",
     "Cây bàng vẫy tay", "Ngọn gió thì thầm",
     "Cánh đồng mỉm cười"],
    s => `Hình ảnh “${s}” chủ yếu sử dụng biện pháp nào?`,
    "Nhân hóa", "So sánh", "Liệt kê",
    "Sự vật được gán hoạt động của con người."
  );

  literature("Dễ",
    ["Đi, đi mãi trên con đường", "Nhớ, nhớ mãi quê nhà",
     "Học nữa, học mãi", "Mưa, mưa mãi ngoài hiên",
     "Mong, mong ngày trở về"],
    s => `Việc lặp từ trong “${s}” là biện pháp gì?`,
    "Điệp ngữ", "Ẩn dụ", "Nói giảm",
    "Lặp từ giúp nhấn mạnh ý hoặc cảm xúc."
  );

  literature("Dễ",
    ["Cánh đồng là tấm thảm vàng", "Tuổi trẻ là ngọn lửa",
     "Mẹ là bến đỗ bình yên", "Tri thức là chìa khóa",
     "Kí ức là ngọn đèn"],
    s => `Hình ảnh trong câu “${s}” chủ yếu sử dụng biện pháp nào?`,
    "Ẩn dụ", "Điệp ngữ", "Nói quá",
    "Gọi sự vật bằng hình ảnh khác dựa trên nét tương đồng."
  );

  literature("Dễ",
    ["Lộp bộp trên mái tôn", "Rì rào bên hàng tre",
     "Lách tách trong bếp nhỏ", "Róc rách dưới chân đồi",
     "Tí tách ngoài khung cửa"],
    s => `Từ gợi âm thanh trong “${s}” có tác dụng gì?`,
    "Gợi âm thanh cụ thể", "Chỉ số lượng người", "Thay dấu câu",
    "Từ tượng thanh giúp âm thanh trở nên cụ thể."
  );

  literature("Dễ",
    ["Lan đang đọc sách", "Minh chăm sóc cây",
     "Các bạn quét sân", "Bà kể chuyện", "Con mèo nằm ngủ"],
    s => `Trong câu “${s}”, bộ phận đứng trước hoạt động có vai trò gì?`,
    "Nêu chủ thể thực hiện hoạt động", "Nêu thời điểm", "Nêu kết quả",
    "Bộ phận đứng trước hoạt động là chủ ngữ."
  );

  literature("Dễ",
    ["Vì trời mưa nên đường ướt",
     "Vì chăm học nên Lan tiến bộ",
     "Vì mất điện nên phòng tối",
     "Vì gió mạnh nên cây nghiêng",
     "Vì luyện tập nên em chạy bền hơn"],
    s => `Quan hệ ý trong câu “${s}” là gì?`,
    "Nguyên nhân – kết quả", "Tương phản", "Liệt kê",
    "“Vì... nên...” thể hiện nguyên nhân và kết quả."
  );

  literature("Trung bình",
    ["Trời mưa nhưng lớp vẫn học đúng giờ",
     "Đường xa nhưng em không bỏ cuộc",
     "Bài khó nhưng bạn vẫn kiên trì",
     "Gió mạnh nhưng cây vẫn đứng vững",
     "Đã muộn nhưng mọi người vẫn làm việc"],
    s => `Từ “nhưng” trong câu “${s}” nối hai ý theo quan hệ nào?`,
    "Tương phản", "Nguyên nhân", "Thứ tự thời gian",
    "Hai ý trái với điều thường dự đoán."
  );

  literature("Trung bình",
    ["Hãy đọc sách có chọn lọc", "Cần giữ lời hứa",
     "Nên bảo vệ môi trường", "Hãy sử dụng mạng xã hội có trách nhiệm",
     "Cần biết lắng nghe"],
    s => `Với luận điểm “${s}”, nên chọn lí lẽ như thế nào?`,
    "Giải thích trực tiếp vì sao cần làm điều đó",
    "Chỉ kể màu sắc đồ vật",
    "Đưa thông tin không liên quan",
    "Lí lẽ cần trực tiếp phục vụ luận điểm."
  );

  literature("Trung bình",
    ["Cây bàng dang tay che mát sân trường",
     "Con đường làng ôm lấy cánh đồng",
     "Dòng suối hát giữa rừng",
     "Đêm lặng lẽ bước qua cửa sổ",
     "Nắng gọi những mầm xanh"],
    s => `Nêu tác dụng nhân hóa trong “${s}” nên tập trung vào điều gì?`,
    "Làm hình ảnh sống động và gợi cảm xúc",
    "Chỉ đếm số từ trong câu",
    "Chỉ gọi tên biện pháp rồi dừng",
    "Tác dụng cần gắn với hình ảnh được nhân hóa."
  );

  literature("Trung bình",
    ["Đọc sách giúp mở rộng hiểu biết",
     "Luyện tập đều giúp tiến bộ",
     "Giữ lời hứa tạo niềm tin",
     "Tôn trọng người khác giúp xây dựng tình bạn",
     "Tiết kiệm nước bảo vệ tài nguyên"],
    s => `Nếu “${s}” là câu chủ đề, câu tiếp theo nên làm gì?`,
    "Giải thích hoặc đưa dẫn chứng cho ý đó",
    "Chuyển sang chuyện không liên quan",
    "Chép lại nguyên văn nhiều lần",
    "Câu tiếp theo cần triển khai câu chủ đề."
  );

  literature("Trung bình",
    ["Phân tích hình ảnh dòng sông",
     "Phân tích lời nói của nhân vật",
     "Phân tích chi tiết chiếc khăn",
     "Phân tích hình ảnh bầu trời",
     "Phân tích hành động chăm sóc cây"],
    s => `Khi ${s.toLocaleLowerCase("vi")}, cách làm có căn cứ là gì?`,
    "Dẫn chi tiết rồi giải thích ý nghĩa",
    "Chỉ khẳng định theo cảm giác",
    "Bỏ qua ngữ cảnh tác phẩm",
    "Nhận xét cần dẫn chứng và phân tích."
  );

  literature("Trung bình",
    ["Hành trình của một hạt mầm",
     "Một ngày mưa ở quê",
     "Bài học từ lần thất bại",
     "Người bạn luôn giữ lời",
     "Buổi sáng trên cánh đồng"],
    s => `Khi đọc văn bản nhan đề “${s}”, thao tác đúng là gì?`,
    "Dùng nhan đề để định hướng rồi đọc toàn văn bản",
    "Chỉ nhìn nhan đề để đoán mọi đáp án",
    "Bỏ qua hoàn toàn nội dung",
    "Nhan đề định hướng nhưng không thay thế việc đọc."
  );

  literature("Trung bình",
    ["Học tập giúp ta hiểu thế giới",
     "Kiên trì tạo nên tiến bộ",
     "Đọc sách nuôi dưỡng tâm hồn",
     "Lắng nghe giúp thấu hiểu",
     "Hợp tác giúp hoàn thành công việc"],
    s => `Đoạn mở bằng “${s}” rồi giải thích, nêu ví dụ có kết cấu nào?`,
    "Diễn dịch", "Quy nạp", "Điệp ngữ",
    "Ý khái quát ở đầu, các câu sau triển khai."
  );

  literature("Khó",
    ["Thất bại giúp con người trưởng thành",
     "Lòng biết ơn làm cuộc sống tốt đẹp",
     "Sách mở ra những chân trời mới",
     "Tinh thần hợp tác giúp tập thể tiến bộ",
     "Sự trung thực tạo nên niềm tin"],
    s => `Đoạn đưa dẫn chứng, phân tích rồi kết bằng “${s}” thuộc kết cấu nào?`,
    "Quy nạp", "Diễn dịch", "Điệp ngữ",
    "Ý khái quát nằm ở cuối đoạn."
  );

  literature("Khó",
    ["Học đi đôi với hành", "Giữ gìn tiếng Việt",
     "Trân trọng thời gian", "Bảo vệ cây xanh",
     "Quan tâm tới người khác"],
    s => `Đoạn mở và kết bằng nhận định về “${s}”, giữa đoạn phân tích, có kết cấu nào?`,
    "Tổng – phân – hợp", "Chỉ diễn dịch", "Chỉ quy nạp",
    "Có ý khái quát đầu và cuối, giữa là phần phân tích."
  );

  literature("Khó",
    ["Nêu vai trò việc đọc sách nhưng chỉ kể màu bìa",
     "Bàn sự kiên trì nhưng chỉ kể thành tích dễ dàng",
     "Bàn giữ lời hứa nhưng chỉ kể các loại bút",
     "Bàn bảo vệ nước nhưng chỉ tả chiếc cốc",
     "Bàn tình bạn nhưng chỉ kể tên con đường"],
    s => `Đoạn “${s}” mắc lỗi lập luận nào?`,
    "Dẫn chứng không làm rõ luận điểm",
    "Dẫn chứng quá chính xác",
    "Thiếu dấu ngoặc kép",
    "Thông tin được nêu không trực tiếp chứng minh ý chính."
  );

  literature("Khó",
    ["Một hình ảnh thơ có thể gợi cả hi vọng lẫn lo âu",
     "Một lời thoại vừa gợi vui mừng vừa gợi tiếc nuối",
     "Một cảnh chiều vừa đẹp vừa gợi nỗi nhớ",
     "Một chi tiết nhỏ cho thấy hai mặt tính cách",
     "Một câu kết vừa khép chuyện vừa mở suy ngẫm"],
    s => `Với nhận định “${s}”, cách phân tích đáng tin nhất là gì?`,
    "Đối chiếu từ ngữ và ngữ cảnh để chứng minh",
    "Khẳng định tùy ý không cần dẫn chứng",
    "Bỏ qua phần còn lại của văn bản",
    "Cách hiểu cần có căn cứ từ tác phẩm."
  );

  literature("Khó",
    ["Dù đường xa, em vẫn đến trường",
     "Tuy trời lạnh, các bạn vẫn luyện tập",
     "Dẫu bài khó, Lan không bỏ cuộc",
     "Dù mưa lớn, đội vẫn hoàn thành công việc",
     "Tuy thất bại, em vẫn cố gắng"],
    s => `Quan hệ ý nổi bật trong câu “${s}” là gì?`,
    "Nhượng bộ", "Nguyên nhân trực tiếp", "Liệt kê",
    "Vế sau vẫn xảy ra dù có trở ngại ở vế trước."
  );

  literature("Khó",
    ["Bài viết về lòng biết ơn",
     "Bài viết về trách nhiệm học tập",
     "Bài viết về tình bạn",
     "Bài viết về việc giữ lời hứa",
     "Bài viết về tinh thần vượt khó"],
    s => `Kết bài của “${s}” chỉ chép lại mở bài thì hạn chế gì?`,
    "Chưa tổng kết và nâng ý sau lập luận",
    "Thiếu số trang",
    "Có quá nhiều nhân vật",
    "Kết bài nên tổng kết điều rút ra từ phần lập luận."
  );

  // =========================================================
  // TIẾNG ANH: 20 nhóm × 5 câu = 100 câu
  // =========================================================

  function english(level, rows, explain) {
    if (rows.length !== 5) {
      throw new Error("Nhóm Tiếng Anh phải có đúng 5 câu.");
    }
    rows.forEach(([prompt, correct, wrong1, wrong2]) => {
      add("Tiếng Anh", level, prompt, correct, wrong1, wrong2, explain);
    });
  }

  english("Dễ", [
    ["She ___ to school every morning.", "goes", "go", "going"],
    ["He ___ the newspaper each day.", "reads", "read", "reading"],
    ["My sister ___ English on Mondays.", "studies", "study", "studying"],
    ["Nam ___ football every weekend.", "plays", "play", "playing"],
    ["The baby ___ a lot at night.", "cries", "cry", "crying"]
  ], "Chủ ngữ số ít ngôi thứ ba: chia động từ hiện tại đơn.");

  english("Dễ", [
    ["They ___ at school now.", "are", "is", "am"],
    ["We ___ ready for the test.", "are", "is", "am"],
    ["The books ___ on the table.", "are", "is", "am"],
    ["Lan and Mai ___ classmates.", "are", "is", "am"],
    ["These flowers ___ beautiful.", "are", "is", "am"]
  ], "Chủ ngữ số nhiều đi với are.");

  english("Dễ", [
    ["I ___ a student.", "am", "is", "are"],
    ["I ___ very happy today.", "am", "is", "are"],
    ["I ___ from Lang Son.", "am", "is", "are"],
    ["I ___ interested in music.", "am", "is", "are"],
    ["I ___ at home now.", "am", "is", "are"]
  ], "Chủ ngữ I đi với am ở hiện tại.");

  english("Dễ", [
    ["She ___ a letter yesterday.", "wrote", "writes", "write"],
    ["They ___ the museum last week.", "visited", "visit", "visiting"],
    ["I ___ my friend last Sunday.", "met", "meet", "meeting"],
    ["He ___ home an hour ago.", "came", "comes", "come"],
    ["We ___ a film last night.", "watched", "watch", "watching"]
  ], "Mốc thời gian quá khứ: dùng quá khứ đơn.");

  english("Dễ", [
    ["She has ___ orange.", "an", "a", "many"],
    ["I ate ___ apple.", "an", "a", "many"],
    ["He bought ___ umbrella.", "an", "a", "many"],
    ["We saw ___ elephant.", "an", "a", "many"],
    ["Lan found ___ old book.", "an", "a", "many"]
  ], "Dùng an trước danh từ số ít bắt đầu bằng âm nguyên âm.");

  english("Dễ", [
    ["“Protect” means ___.", "bảo vệ", "phá hủy", "quên"],
    ["“Improve” means ___.", "cải thiện", "giảm", "từ chối"],
    ["“Library” means ___.", "thư viện", "nhà ga", "bệnh viện"],
    ["“Recycle” means ___.", "tái chế", "lãng phí", "đốt cháy"],
    ["“Volunteer” means ___.", "tình nguyện viên", "khách du lịch", "bác sĩ"]
  ], "Chọn nghĩa tiếng Việt của từ tiếng Anh.");

  english("Dễ", [
    ["There ___ a notebook on the desk.", "is", "are", "am"],
    ["There ___ one student in the room.", "is", "are", "am"],
    ["There ___ a tree near my house.", "is", "are", "am"],
    ["There ___ a pencil in the box.", "is", "are", "am"],
    ["There ___ a cat under the chair.", "is", "are", "am"]
  ], "There is đi với danh từ số ít.");

  english("Trung bình", [
    ["I have lived here ___ 2020.", "since", "for", "during"],
    ["She has studied English ___ September.", "since", "for", "during"],
    ["They have been friends ___ childhood.", "since", "for", "during"],
    ["He has worked here ___ Monday.", "since", "for", "during"],
    ["We have known her ___ last year.", "since", "for", "during"]
  ], "Since đứng trước mốc thời gian.");

  english("Trung bình", [
    ["I have studied English ___ three years.", "for", "since", "at"],
    ["She has lived here ___ a decade.", "for", "since", "at"],
    ["We have waited ___ two hours.", "for", "since", "at"],
    ["He has worked there ___ six months.", "for", "since", "at"],
    ["They have been married ___ five years.", "for", "since", "at"]
  ], "For đứng trước khoảng thời gian.");

  english("Trung bình", [
    ["The classroom ___ every day.", "is cleaned", "clean", "cleaned"],
    ["English ___ in many countries.", "is spoken", "speaks", "spoke"],
    ["The letters ___ every morning.", "are delivered", "delivers", "delivered"],
    ["These books ___ at the library.", "are kept", "keeps", "kept"],
    ["Rice ___ by farmers in this region.", "is grown", "growing", "grew"]
  ], "Bị động hiện tại đơn: am/is/are + quá khứ phân từ.");

  english("Trung bình", [
    ["If it rains, we ___ at home.", "will stay", "stayed", "staying"],
    ["If she studies, she ___ the test.", "will pass", "passed", "passing"],
    ["If you leave now, you ___ on time.", "will arrive", "arrived", "arriving"],
    ["If he practises, he ___ better.", "will play", "played", "playing"],
    ["If they call, I ___ them.", "will answer", "answered", "answering"]
  ], "Điều kiện loại 1: mệnh đề chính dùng will + động từ.");

  english("Trung bình", [
    ["This bag is ___ than that one.", "heavier", "heavy", "heaviest"],
    ["My house is ___ than yours.", "bigger", "big", "biggest"],
    ["This exercise is ___ than the last one.", "easier", "easy", "easiest"],
    ["Her hair is ___ than mine.", "longer", "long", "longest"],
    ["Today is ___ than yesterday.", "colder", "cold", "coldest"]
  ], "Than là dấu hiệu của so sánh hơn.");

  english("Trung bình", [
    ["This is the school ___ I studied.", "where", "who", "when"],
    ["That is the park ___ we met.", "where", "who", "when"],
    ["This is the room ___ she works.", "where", "who", "when"],
    ["Here is the village ___ my father was born.", "where", "who", "when"],
    ["That is the town ___ they live.", "where", "who", "when"]
  ], "Where là trạng từ quan hệ chỉ nơi chốn.");

  english("Trung bình", [
    ["She is interested ___ science.", "in", "on", "at"],
    ["He is interested ___ music.", "in", "on", "at"],
    ["They are interested ___ reading.", "in", "on", "at"],
    ["Lan is interested ___ painting.", "in", "on", "at"],
    ["We are interested ___ history.", "in", "on", "at"]
  ], "Cấu trúc: be interested in.");

  english("Khó", [
    ["If I ___ you, I would ask for help.", "were", "am", "will be"],
    ["If I ___ taller, I would reach the shelf.", "were", "am", "will be"],
    ["If I ___ rich, I would travel more.", "were", "am", "will be"],
    ["If I ___ the teacher, I would explain it again.", "were", "am", "will be"],
    ["If I ___ free today, I would join you.", "were", "am", "will be"]
  ], "Trong điều kiện loại 2 giả định, dùng If I were.");

  english("Khó", [
    ["If she had studied, she ___ the exam. (Use the third conditional.)", "would have passed", "will pass", "would pass"],
    ["If he had left earlier, he ___ the train. (Use the third conditional.)", "would have caught", "will catch", "would catch"],
    ["If we had hurried, we ___ on time. (Use the third conditional.)", "would have arrived", "will arrive", "would arrive"],
    ["If I had known, I ___ you. (Use the third conditional.)", "would have told", "will tell", "would tell"],
    ["If they had practised, they ___ better. (Use the third conditional.)", "would have played", "will play", "would play"]
  ], "Điều kiện loại 3: would have + quá khứ phân từ.");

  english("Khó", [
    ["She asked where I ___. (Apply tense backshift.)", "lived", "live", "am living"],
    ["He asked what I ___. (Apply tense backshift.)", "wanted", "want", "will want"],
    ["They asked why she ___. (Apply tense backshift.)", "left", "leaves", "will leave"],
    ["Lan asked when we ___. (Apply tense backshift.)", "arrived", "arrive", "will arrive"],
    ["The teacher asked how I ___ it. (Apply tense backshift.)", "did", "do", "will do"]
  ], "Theo yêu cầu lùi thì trong câu gián tiếp, chọn dạng quá khứ.");

  english("Khó", [
    ["The more you practise, ___ you become.", "the more confident", "more confident", "most confident"],
    ["The more she reads, ___ she knows.", "the more", "more", "most"],
    ["The harder he works, ___ results he gets.", "the better", "better", "best"],
    ["The earlier we leave, ___ we arrive.", "the earlier", "earlier", "earliest"],
    ["The more you listen, ___ you understand.", "the better", "better", "best"]
  ], "So sánh kép: The more..., the more...");

  english("Khó", [
    ["The boy ___ won the prize is my friend.", "who", "which", "where"],
    ["The teacher ___ helped us is kind.", "who", "which", "where"],
    ["The woman ___ called yesterday is my aunt.", "who", "which", "where"],
    ["The student ___ answered first was Minh.", "who", "which", "where"],
    ["The doctor ___ treated him was helpful.", "who", "which", "where"]
  ], "Who thay cho người và làm chủ ngữ của mệnh đề quan hệ.");

  english("Khó", [
    ["Hardly had we arrived ___ it started raining.", "when", "than", "then"],
    ["Hardly had she sat down ___ the phone rang.", "when", "than", "then"],
    ["Hardly had they left ___ the storm began.", "when", "than", "then"],
    ["Hardly had I opened the door ___ the dog ran out.", "when", "than", "then"],
    ["Hardly had he fallen asleep ___ the alarm rang.", "when", "than", "then"]
  ], "Cấu trúc: Hardly had ... when ...");

  const counts = {
    "Toán": 0,
    "Ngữ văn": 0,
    "Tiếng Anh": 0
  };

  for (const question of all) {
    counts[question[0]]++;
    if (question[2][question[3]] === undefined) {
      throw new Error(`Sai vị trí đáp án: ${question[1]}`);
    }
  }

  if (
    all.length !== 300 ||
    counts["Toán"] !== 100 ||
    counts["Ngữ văn"] !== 100 ||
    counts["Tiếng Anh"] !== 100
  ) {
    throw new Error(`Sai số lượng: ${JSON.stringify(counts)}`);
  }

  window.nganHangCauHoi = Object.freeze(all);
  window.nganHangTheoMon = Object.freeze({
    "Toán": all.filter(q => q[0] === "Toán"),
    "Ngữ văn": all.filter(q => q[0] === "Ngữ văn"),
    "Tiếng Anh": all.filter(q => q[0] === "Tiếng Anh")
  });
})();
