import React, { useState } from "react";
export interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  status: "todo" | "doing" | "done";
}
export interface KanbanBoardProps {
  initialTasks?: KanbanTask[];
  onMove?: (id: string, status: KanbanTask["status"]) => void;
}
export function KanbanBoard({
  initialTasks = [
    {
      id: "a",
      title: "Lên ý tưởng trang chủ",
      tag: "Thiết kế",
      status: "todo",
    },
    {
      id: "b",
      title: "Viết nội dung giới thiệu",
      tag: "Nội dung",
      status: "todo",
    },
    {
      id: "c",
      title: "Hoàn thiện component",
      tag: "Frontend",
      status: "doing",
    },
    { id: "d", title: "Kiểm tra bản mobile", tag: "Kiểm thử", status: "doing" },
    { id: "e", title: "Chốt bảng màu", tag: "Thiết kế", status: "done" },
  ],
  onMove,
}: KanbanBoardProps) {
  const [tasks, setTasks] = useState(initialTasks);
  return (
    <section className="vb-root vb-card vb-kanban">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">KHÔNG GIAN LÀM VIỆC MẪU</span>
          <h2>Từ ý tưởng đến hoàn thành.</h2>
        </div>
        <span className="vb-count">{tasks.length} công việc</span>
      </div>
      <div className="vb-kanban-columns">
        {(["todo", "doing", "done"] as const).map((status, i) => (
          <div key={status}>
            <h3>
              {["Cần làm", "Đang làm", "Hoàn thành"][i]}
              <span>{tasks.filter((t) => t.status === status).length}</span>
            </h3>
            {tasks
              .filter((t) => t.status === status)
              .map((task) => (
                <article key={`${task.id}-${task.status}`}>
                  <span className="vb-task-tag">{task.tag}</span>
                  <strong>{task.title}</strong>
                  <select
                    aria-label={`Trạng thái ${task.title}`}
                    value={task.status}
                    onChange={(e) => {
                      const next = e.target.value as KanbanTask["status"];
                      setTasks((items) =>
                        items.map((t) =>
                          t.id === task.id ? { ...t, status: next } : t,
                        ),
                      );
                      onMove?.(task.id, next);
                    }}
                  >
                    <option value="todo">Cần làm</option>
                    <option value="doing">Đang làm</option>
                    <option value="done">Hoàn thành</option>
                  </select>
                </article>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}
