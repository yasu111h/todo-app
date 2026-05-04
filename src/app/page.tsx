"use client";

import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id: number) => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="flex flex-1 items-start justify-center px-4 py-12 font-[var(--font-geist-sans)]">
      <div className="w-full max-w-lg">
        {/* ヘッダー */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
            TODO
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            タスクを管理しよう
          </p>
        </div>

        {/* 入力エリア */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition-all focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-indigo-500 dark:focus:ring-indigo-800"
          />
          <button
            onClick={addTodo}
            className="rounded-xl bg-indigo-500 px-6 py-3 font-medium text-white shadow-sm transition-all hover:bg-indigo-600 active:scale-95"
          >
            追加
          </button>
        </div>

        {/* フィルター */}
        {todos.length > 0 && (
          <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-1 rounded-lg bg-white/60 p-1 dark:bg-gray-800/60">
              {(["all", "active", "completed"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
                    filter === f
                      ? "bg-indigo-500 text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                  }`}
                >
                  {f === "all" ? "すべて" : f === "active" ? "未完了" : "完了済み"}
                </button>
              ))}
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              残り {activeCount} 件
            </span>
          </div>
        )}

        {/* TODOリスト */}
        <div className="space-y-2">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="group flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
            >
              {editingId === todo.id ? (
                /* 編集モード */
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(todo.id);
                      if (e.key === "Escape") cancelEdit();
                    }}
                    autoFocus
                    className="flex-1 rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-gray-800 outline-none dark:border-indigo-600 dark:bg-gray-700 dark:text-gray-100"
                  />
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="rounded-lg bg-green-500 px-3 py-1.5 text-sm text-white hover:bg-green-600"
                  >
                    保存
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="rounded-lg bg-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-400 dark:bg-gray-600 dark:text-gray-200"
                  >
                    取消
                  </button>
                </div>
              ) : (
                /* 通常表示 */
                <>
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                      todo.completed
                        ? "border-green-400 bg-green-400 text-white"
                        : "border-gray-300 hover:border-indigo-400 dark:border-gray-600"
                    }`}
                  >
                    {todo.completed && (
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span
                    onDoubleClick={() => startEdit(todo)}
                    className={`flex-1 cursor-pointer select-none transition-all ${
                      todo.completed
                        ? "text-gray-400 line-through dark:text-gray-500"
                        : "text-gray-800 dark:text-gray-100"
                    }`}
                  >
                    {todo.text}
                  </span>
                  <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      onClick={() => startEdit(todo)}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-indigo-500 dark:hover:bg-gray-700"
                      title="編集"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                      title="削除"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* 空の状態 */}
        {filteredTodos.length === 0 && todos.length > 0 && (
          <div className="py-8 text-center text-gray-400">
            {filter === "active" ? "未完了のタスクはありません" : "完了済みのタスクはありません"}
          </div>
        )}

        {todos.length === 0 && (
          <div className="py-12 text-center text-gray-400">
            <p className="text-lg">タスクがありません</p>
            <p className="mt-1 text-sm">上の入力欄からタスクを追加しましょう</p>
          </div>
        )}

        {/* フッター */}
        {completedCount > 0 && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearCompleted}
              className="text-sm text-gray-400 transition-colors hover:text-red-500"
            >
              完了済みを削除 ({completedCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
