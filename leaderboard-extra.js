import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, collection, doc, onSnapshot, query, orderBy,
  limit, runTransaction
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
const login = signInAnonymously(auth);
const page = location.pathname.split("/").pop();

let boardPath = "";
let unsubscribe = null;
let savedResult = null;

const card = document.createElement("section");
card.className = "card";
card.innerHTML = `
  <h2>BXH riêng: <span id="extraBoardTitle"></span></h2>
  <p>Chỉ lưu kết quả sau khi làm đủ câu và nhấn Chấm bài.</p>
  <label for="extraBoardName">Tên hiển thị:</label>
  <input id="extraBoardName" type="text" maxlength="24"
         placeholder="Tên của bạn" style="width:100%;padding:11px">
  <p><button id="extraBoardSave" type="button">Lưu điểm</button></p>
  <p id="extraBoardMessage" aria-live="polite"></p>
  <ol id="extraBoardList"></ol>
`;

if (page === "index.html" || page === "") {
  document.getElementById("quiz").appendChild(card);
} else {
  document.querySelector("main").appendChild(card);
}

const title = document.getElementById("extraBoardTitle");
const message = document.getElementById("extraBoardMessage");
const list = document.getElementById("extraBoardList");
const nameInput = document.getElementById("extraBoardName");
nameInput.value = localStorage.getItem("leaderboardName") || "";

function currentBoard() {
  if (page === "index.html" || page === "") {
    const level = document.getElementById("difficulty")?.value;
    if (level === "Trung bình") {
      return { path: "leaderboard_medium", title: "Trung bình", max: 100 };
    }
    if (level === "Khó") {
      return { path: "leaderboard_hard", title: "Khó", max: 100 };
    }
    return null; // Mức Dễ dùng BXH cũ trên trang chủ.
  }

  if (page === "luyen-theo-chu-de.html") {
    const subject = document.getElementById("subject");
    const topic = document.getElementById("topic");
    const subjectIndex = subject.selectedIndex;
    const topicIndex = topic.selectedIndex;
    if (subjectIndex < 0 || topicIndex < 0) return null;
    return {
      path: `leaderboard_topic/${subjectIndex}-${topicIndex}/scores`,
      title: `${subject.value} – ${topic.value}`,
      max: 100
    };
  }

  if (page === "de-toan-9-hki.html") {
    return {
      path: "leaderboard_hki",
      title: "Toán 9 HKI – trắc nghiệm /3 điểm",
      max: 12 // 12 ý, mỗi ý 0,25 điểm.
    };
  }

  return null;
}

function displayScore(score, board) {
  return board.max === 12 ? `${score / 4}/3 điểm` : `${score}%`;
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
    boardPath = "";
    return;
  }

  card.hidden = false;
  title.textContent = board.title;
  boardPath = board.path;
  list.replaceChildren();
  message.textContent = "Đang tải BXH...";

  const boardQuery = query(
    collection(db, board.path),
    orderBy("score", "desc"),
    limit(20)
  );

  unsubscribe = onSnapshot(boardQuery, snapshot => {
    list.replaceChildren();

    snapshot.forEach(record => {
      const row = document.createElement("li");
      const data = record.data();
      row.textContent = `${data.name} — ${displayScore(data.score, board)}`;
      list.appendChild(row);
    });

    message.textContent = snapshot.empty
      ? "Chưa có điểm nào ở BXH này."
      : "";
  }, error => {
    console.error(error);
    message.textContent = "Không tải được BXH; hãy kiểm tra Firestore Rules.";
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
    const user = (await login).user;
    const playerRef = doc(db, board.path, user.uid);

    const best = await runTransaction(db, async transaction => {
      const previous = await transaction.get(playerRef);
      const oldScore = previous.exists() ? previous.data().score : 0;
      const score = Math.max(savedResult.score, oldScore);
      transaction.set(playerRef, { name, score });
      return score;
    });

    localStorage.setItem("leaderboardName", name);
    message.textContent = `Đã lưu: ${displayScore(best, board)}.`;
  } catch (error) {
    console.error(error);
    message.textContent = "Không lưu được điểm. Kiểm tra mạng và Firestore Rules.";
  }
});

// Đổi bài hoặc đáp án thì kết quả cũ không còn hợp lệ.
document.addEventListener("change", event => {
  if (event.target.matches("#difficulty, #subject, #topic")) {
    refreshBoard();
  } else if (event.target.matches('input[type="radio"]')) {
    savedResult = null;
  }
});

refreshBoard();
