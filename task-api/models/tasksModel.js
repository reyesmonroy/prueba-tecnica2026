class Task {
  constructor(id, user_id, title, priority, due_date) {
    this.id = id;
    this.user_id = user_id;
    this.title = title;
    this.status = "OPEN" || "IN_PROGRESS" || "DONE" || "CANCELLED";
    this.priority = "LOW" || "MEDIUM" || "HIGH";
    this.due_date = due_date;
    this.created_at = new Date().toISOString();
    this.completed_at = null;
  }
}

module.exports = Task;