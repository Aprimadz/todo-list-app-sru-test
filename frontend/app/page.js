"use client";

import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000/api";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [toast, setToast] = useState(null);

  // state untuk edit modal
  const [editTask, setEditTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  // tampilkan toast lalu hilangkan setelah 3 detik
  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  async function fetchTasks() {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil data task:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await axios.post(`${API_URL}/tasks`, {
        title: title,
        description: description,
      });
      setTitle("");
      setDescription("");
      fetchTasks();
      showToast("Tugas berhasil ditambahkan");
    } catch (error) {
      console.error("Gagal menambah task:", error);
    }
  }

  async function handleToggle(task) {
    try {
      await axios.put(`${API_URL}/tasks/${task.id}`, {
        is_completed: !task.is_completed,
      });
      fetchTasks();
      showToast(task.is_completed ? "Tugas ditandai belum selesai" : "Tugas ditandai selesai");
    } catch (error) {
      console.error("Gagal update status:", error);
    }
  }

  async function handleDelete(taskId) {
    if (!confirm("Yakin ingin menghapus tugas ini?")) return;

    try {
      await axios.delete(`${API_URL}/tasks/${taskId}`);
      fetchTasks();
      showToast("Tugas berhasil dihapus");
    } catch (error) {
      console.error("Gagal menghapus task:", error);
    }
  }

  // buka modal edit dan isi form dengan data task yang dipilih
  function openEditModal(task) {
    setEditTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  }

  async function handleEditSubmit(e) {
    e.preventDefault();
    if (!editTitle.trim()) return;

    try {
      await axios.put(`${API_URL}/tasks/${editTask.id}`, {
        title: editTitle,
        description: editDescription,
      });
      setEditTask(null);
      fetchTasks();
      showToast("Tugas berhasil diperbarui");
    } catch (error) {
      console.error("Gagal update task:", error);
    }
  }

  // filter tasks berdasarkan tab yang dipilih
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.is_completed;
    if (filter === "completed") return task.is_completed;
    return true;
  });

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">To-Do List</h1>

        {/* form tambah task */}
        <div className="card bg-base-100 shadow mb-6">
          <div className="card-body">
            <h2 className="card-title text-lg">Tambah Tugas Baru</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-3">
                <label className="label">
                  <span className="label-text">Judul</span>
                </label>
                <input
                  type="text"
                  placeholder="Masukkan judul tugas"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Deskripsi (opsional)</span>
                </label>
                <textarea
                  placeholder="Masukkan deskripsi"
                  className="textarea textarea-bordered w-full"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Tambah
              </button>
            </form>
          </div>
        </div>

        {/* daftar task */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title text-lg">Daftar Tugas</h2>

            {/* filter tabs */}
            <div role="tablist" className="tabs tabs-bordered mb-4">
              <button
                role="tab"
                className={`tab ${filter === "all" ? "tab-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                Semua
              </button>
              <button
                role="tab"
                className={`tab ${filter === "active" ? "tab-active" : ""}`}
                onClick={() => setFilter("active")}
              >
                Aktif
              </button>
              <button
                role="tab"
                className={`tab ${filter === "completed" ? "tab-active" : ""}`}
                onClick={() => setFilter("completed")}
              >
                Selesai
              </button>
            </div>

            {loading ? (
              <div className="text-center py-4">
                <span className="loading loading-spinner loading-md"></span>
              </div>
            ) : filteredTasks.length === 0 ? (
              <p className="text-center text-gray-400 py-4">
                Belum ada tugas.
              </p>
            ) : (
              <ul className="space-y-3">
                {filteredTasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-base-200"
                  >
                    <input
                      type="checkbox"
                      className="checkbox checkbox-primary mt-1"
                      checked={task.is_completed}
                      onChange={() => handleToggle(task)}
                    />
                    <div className="flex-1">
                      <p
                        className={`font-medium ${
                          task.is_completed ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-sm text-gray-500 mt-1">
                          {task.description}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => openEditModal(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-ghost btn-sm text-error"
                        onClick={() => handleDelete(task.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* toast notification */}
      {toast && (
        <div className="toast toast-end toast-bottom">
          <div className="alert alert-success">
            <span>{toast}</span>
          </div>
        </div>
      )}

      {/* edit modal */}
      {editTask && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Edit Tugas</h3>
            <form onSubmit={handleEditSubmit}>
              <div className="form-control mb-3">
                <label className="label">
                  <span className="label-text">Judul</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Deskripsi</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={3}
                />
              </div>
              <div className="modal-action">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setEditTask(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => setEditTask(null)}></div>
        </div>
      )}
    </div>
  );
}
