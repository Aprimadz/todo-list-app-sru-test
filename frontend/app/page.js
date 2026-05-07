"use client";

import { useState, useEffect } from "react";
import axios from "axios";

// base url API laravel
const API_URL = "http://localhost:8000/api";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  // ambil semua task dari API saat halaman pertama kali dibuka
  useEffect(() => {
    fetchTasks();
  }, []);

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

  // handle submit form tambah task baru
  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await axios.post(`${API_URL}/tasks`, {
        title: title,
        description: description,
      });

      // kosongkan form setelah berhasil
      setTitle("");
      setDescription("");

      // refresh daftar task
      fetchTasks();
    } catch (error) {
      console.error("Gagal menambah task:", error);
    }
  }

  // toggle status selesai / belum selesai
  async function handleToggle(task) {
    try {
      await axios.put(`${API_URL}/tasks/${task.id}`, {
        is_completed: !task.is_completed,
      });
      fetchTasks();
    } catch (error) {
      console.error("Gagal update status task:", error);
    }
  }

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

            {loading ? (
              <div className="text-center py-4">
                <span className="loading loading-spinner loading-md"></span>
              </div>
            ) : tasks.length === 0 ? (
              <p className="text-center text-gray-400 py-4">
                Belum ada tugas.
              </p>
            ) : (
              <ul className="space-y-3">
                {tasks.map((task) => (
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
                          task.is_completed
                            ? "line-through text-gray-400"
                            : ""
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
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
