
// HTMLの要素を取得する
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// 追加ボタンを押したときの処理
addButton.addEventListener("click", function() {

  // 入力された文字を取得する
  const taskText = taskInput.value;

  // 空欄の場合は追加しない
  if (taskText === "") {
    return;
  }

  // 新しいリスト項目を作る
  const li = document.createElement("li");
  li.textContent = taskText;

  // タスクをクリックすると完了状態になる
  li.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // 削除ボタンを作る
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", function(event) {
    event.stopPropagation();
    li.remove();
  });

  // リストに追加する
  li.appendChild(deleteButton);
  taskList.appendChild(li);

  // 入力欄を空にする
  taskInput.value = "";
});

/* 完了したタスク */
.completed {
  text-decoration: line-through;
  color: #aaaaaa;
  background-color: #e8e8e8;
}
