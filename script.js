
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// 追加ボタンを押したときの処理
addButton.addEventListener("click", function() {

  // 入力された文字を取得
  const taskText = taskInput.value;

  // 空欄なら追加しない
  if (taskText === "") {
    return;
  }

  // 新しいリストを作成
  const li = document.createElement("li");
  li.textContent = taskText;

  // クリックすると完了状態にする
  li.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // 削除ボタンを作成
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", function(event) {
    event.stopPropagation();
    li.remove();
  });

  // リストに追加
  li.appendChild(deleteButton);
  taskList.appendChild(li);

  // 入力欄を空にする
  taskInput.value = "";
});
