import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, collection, doc, onSnapshot, query,
  orderBy, limit, runTransaction
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyC0ICaUBvyqYfcBj3EsjDiDDQEuueu-b3M",
  authDomain: "on-thi-lop-10.firebaseapp.com",
  projectId: "on-thi-lop-10",
  storageBucket: "on-thi-lop-10.firebasestorage.app",
  messagingSenderId: "891791463922",
  appId: "1:891791463922:web:59cc1fb13e89f19c55c76b"
});

const auth = getAuth(app);
const db = getFirestore(app);
const login = signInAnonymously(auth).catch(error => {
  console.error("Đăng nhập Firebase:", error);
  return null;
});

const page = location.pathname.split("/").pop();
const onHome = page === "index.html" || page === "";

let unsubscribe = null;
let savedResult = null;

const card = document.createElement("section");
card.className = "card";
card.innerHTML = `
  <h2>BXH riêng: <span id="extraBoardTitle"></span></h2>
  <p>Chỉ lưu kết quả sau khi làm đủ câu và nhấn Chấm bài.</p>
  <label for="extraBoardName">Tên hiển thị:</label>
  <input id="extraBoardName" type="text" maxlength="24"
         placeholder="Tên của bạn"
         style="width:100%;padding:11px;border:1px solid #cbd5e1;border-radius:9px">
  <p><button id="extraBoardSave" type="button">Lưu điểm</button></p>
  <p id="extraBoardMessage" aria-live="polite"></p>
  <h3>Top 20</h3>
  <ol id="extraBoardList"></ol>
`;

if (onHome) {
  document.getElementById("quiz").appendChild(card);
} else {
  document.querySelector("main").appendChild(card);
}

const title = document.getElementById("extraBoardTitle");
const message = document.getElementById("extraBoardMessage");
const list = document.getElementById("extraBoardList");
const nameInput = document.getElementById("extraBoardName");

try {
  nameInput.value = localStorage.getItem("leaderboardName") || "";
} catch {}

function currentBoard() {
  if (onHome) {
    const level = document.getElementById("difficulty")?.value;

    if (level === "Trung bình") {
      return {
        path: "leaderboard_medium",
        title: "Trung bình",
        max: 100
      };
    }
    if (level === "Khó") {
      return {
        path: "leaderboard_hard",
        title: "Khó",
        max: 100
      };
    }
    return null; // Mức Dễ dùng BXH riêng sẵn có trên trang chủ.
  }

  if (page === "luyen-theo-chu-de.html") {
    const subject = document.getElementById("subject");
    const topic = document.getElementById("topic");

    if (!subject || !topic ||
        subject.selectedIndex < 0 || topic.selectedIndex < 0) {
      return null;
    }

    return {
      path: `leaderboard_topic/${subject.selectedIndex}-${topic.selectedIndex}/scores`,
      title: `${subject.value} – ${topic.value}`,
      max: 100
    };
  }

  if (page === "de-toan-9-hki.html") {
    return {
      path: "leaderboard_hki",
      title: "Toán 9 HKI – trắc nghiệm /3 điểm",
      max: 12
    };
  }

  return null;
}

function displayScore(score, board) {
  return board.max === 12
    ? `${score / 4}/3 điểm`
    : `${score}%`;
}

function addHocBa(row) {
  const badge = document.createElement("strong");
  badge.textContent = " · Học Bá";
  badge.style.color = "#b45309";
  row.appendChild(badge);
}

function refreshBoard() {
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }

  savedResult = null;
  const board = currentBoard();

  if (!board) {
    card.hidden = true;
    return;
  }

  card.hidden = false;
  title.textContent = board.title;
  list.replaceChildren();
  message.textContent = "Đang tải BXH...";

  const boardQuery = query(
    collection(db, board.path),
    orderBy("score", "desc"),
    limit(20)
  );

  unsubscribe = onSnapshot(boardQuery, snapshot => {
    list.replaceChildren();

    let rank = 0;
    snapshot.forEach(record => {
      rank++;
      const row = document.createElement("li");
      const data = record.data();
      row.append(`${data.name} — ${displayScore(data.score, board)}`);

      if (rank === 1) addHocBa(row);
      list.appendChild(row);
    });

    message.textContent = snapshot.empty
      ? "Chưa có điểm nào ở BXH này."
      : "";
  }, error => {
    console.error("Đọc BXH:", error);
    message.textContent = "Không tải được BXH. Hãy kiểm tra mạng và Firestore Rules.";
  });
}

window.addEventListener("quizboard:graded", () => {
  const result = window.quizBoardResult;
  const board = currentBoard();

  if (!result || !board || result.board !== board.path) {
    savedResult = null;
    return;
  }

  savedResult = { ...result };
  message.textContent = "Đã chấm bài. Nhập tên rồi nhấn Lưu điểm.";
});

document.getElementById("extraBoardSave").addEventListener("click", async () => {
  const board = currentBoard();
  const name = nameInput.value.trim();

  if (!board || !savedResult || savedResult.board !== board.path) {
    message.textContent = "Hãy làm đủ bài và nhấn Chấm bài trước.";
    return;
  }
  if (!name || name.length > 24) {
    message.textContent = "Nhập tên từ 1 đến 24 ký tự.";
    return;
  }
  if (!Number.isInteger(savedResult.score) ||
      savedResult.score < 0 || savedResult.score > board.max) {
    message.textContent = "Điểm không hợp lệ.";
    return;
  }

  message.textContent = "Đang lưu...";

  try {
    const credential = await login;
    if (!credential) {
      message.textContent = "Không đăng nhập được Firebase.";
      return;
    }

    const playerRef = doc(db, board.path, credential.user.uid);
    const scoreToSave = savedResult.score;

    const best = await runTransaction(db, async transaction => {
      const previous = await transaction.get(playerRef);
      const oldScore = previous.exists() ? previous.data().score : 0;
      const newScore = Math.max(scoreToSave, oldScore);
      transaction.set(playerRef, { name, score: newScore });
      return newScore;
    });

    try {
      localStorage.setItem("leaderboardName", name);
    } catch {}

    message.textContent = `Đã lưu: ${displayScore(best, board)}.`;
  } catch (error) {
    console.error("Lưu BXH:", error);
    message.textContent = "Không lưu được điểm. Kiểm tra mạng và Firestore Rules.";
  }
});

// Khi đổi bài hoặc sửa đáp án, không cho lưu kết quả của bài trước.
document.addEventListener("change", event => {
  if (event.target.matches("#difficulty, #subject, #topic")) {
    refreshBoard();
  } else if (event.target.matches('input[type="radio"]')) {
    savedResult = null;
  }
});

if (onHome) {
  // Thêm đường đi tới BXH Trung bình và Khó ngay trong mục BXH Dễ.
  const easyBoard = document.getElementById("leaderboard");
  const links = document.createElement("div");
  links.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px";

  for (const level of ["Trung bình", "Khó"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `Xem BXH ${level}`;

    button.addEventListener("click", () => {
      const picker = document.getElementById("difficulty");
      picker.value = level;
      picker.dispatchEvent(new Event("change", { bubbles: true }));

      document.querySelector('nav button[data-tab="quiz"]').click();
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    links.appendChild(button);
  }

  easyBoard.prepend(links);

  // BXH Dễ được mã cũ vẽ; gắn danh hiệu khi danh sách thay đổi.
  const easyList = document.getElementById("boardList");

  function markEasyLeader() {
    const first = easyList.querySelector("li");
    if (first && !first.querySelector(".hoc-ba-badge")) {
      const badge = document.createElement("strong");
      badge.className = "hoc-ba-badge";
      badge.textContent = " · Học Bá";
      badge.style.color = "#b45309";
      first.appendChild(badge);
    }
  }

  const observer = new MutationObserver(markEasyLeader);
  observer.observe(easyList, { childList: true });
  markEasyLeader();
}

refreshBoard();// Hiển thị đồng thời BXH Trung bình và Khó trong tab BXH.
if (onHome) {
  const leaderboardTab = document.getElementById("leaderboard");

  for (const board of [
    { path: "leaderboard_medium", title: "Trung bình" },
    { path: "leaderboard_hard", title: "Khó" }
  ]) {
    const section = document.createElement("section");
    section.className = "card";

    const heading = document.createElement("h2");
    heading.textContent = `BXH mức ${board.title}`;

    const status = document.createElement("p");
    status.textContent = "Đang tải BXH...";

    const top = document.createElement("h3");
    top.textContent = "Top 20";

    const ranking = document.createElement("ol");
    section.append(heading, status, top, ranking);
    leaderboardTab.appendChild(section);

    const rankingQuery = query(
      collection(db, board.path),
      orderBy("score", "desc"),
      limit(20)
    );

    onSnapshot(rankingQuery, snapshot => {
      ranking.replaceChildren();

      snapshot.forEach((record, index) => {
        const row = document.createElement("li");
        const data = record.data();
        row.textContent = `${data.name} — ${data.score}%`;

        if (index === 0) addHocBa(row);
        ranking.appendChild(row);
      });

      status.textContent = snapshot.empty
        ? "Chưa có điểm nào ở BXH này."
        : "";
    }, error => {
      console.error(error);
      status.textContent = "Không tải được BXH này.";
    });
  }
}
