
import { useEffect, useState } from "react";
import {
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  ArrowLeft,
  Feather,
  CalendarDays,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api/posts/";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchPosts = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to load posts");
      }

      const data = await response.json();
      setPosts(data);
      setError("");
    } catch (err) {
      setError("Cannot connect to Django server. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const postData = { title, content };

    try {
      const url = editingPostId
        ? `${API_URL}${editingPostId}/`
        : API_URL;

      const response = await fetch(url, {
        method: editingPostId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error("Unable to save post");
      }

      setTitle("");
      setContent("");
      setEditingPostId(null);
      await fetchPosts();

      alert(editingPostId ? "Post updated successfully!" : "Post published successfully!");
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingPostId(post.id);
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete post");
      }

      setSelectedPost(null);
      await fetchPosts();
    } catch (err) {
      alert(err.message);
    }
  };

  const cancelEdit = () => {
    setTitle("");
    setContent("");
    setEditingPostId(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F8] text-[#3D1726]">

      {/* Header */}
      <header className="bg-[#641E35] text-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/15 p-2 rounded-xl">
              <Feather size={27} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                Rose Journal
              </h1>
              <p className="text-xs text-rose-100 tracking-widest">
                STORIES THAT MATTER
              </p>
            </div>
          </div>

          <a
            href="#create"
            className="bg-[#F2DDE2] text-[#641E35] px-5 py-2.5 rounded-full font-semibold hover:bg-white transition"
          >
            Write a Story
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#641E35] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <p className="uppercase tracking-[4px] text-rose-200 text-sm mb-5">
            Welcome to Rose Journal
          </p>

          <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
            Every thought deserves a beautiful story.
          </h2>

          <p className="text-rose-100 mt-6 max-w-xl text-lg leading-8">
            A little space for your ideas, experiences and stories.
            Write freely and share your world with others.
          </p>

          <a
            href="#create"
            className="inline-flex items-center gap-2 mt-8 bg-[#F2DDE2] text-[#641E35] px-7 py-3 rounded-full font-bold hover:bg-white transition"
          >
            Start Writing <Plus size={19} />
          </a>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* Create Post Form */}
        <section
          id="create"
          className="bg-white border border-[#F2DDE2] rounded-3xl p-6 md:p-10 shadow-sm mb-20"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-[#F2DDE2] text-[#641E35] p-3 rounded-xl">
              <Feather size={24} />
            </div>

            <div>
              <p className="text-sm text-[#A63D57] font-semibold uppercase tracking-widest">
                Your Writing Space
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#641E35]">
                {editingPostId ? "Edit Your Story" : "Create a New Story"}
              </h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 mt-8">
            <div>
              <label className="block font-semibold mb-2">
                Story Title
              </label>

              <input
                type="text"
                placeholder="Give your story a beautiful title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full border border-[#E8CDD4] bg-[#FFF8F8] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#A63D57]"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Your Story
              </label>

              <textarea
                placeholder="Start writing your thoughts here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows="7"
                className="w-full border border-[#E8CDD4] bg-[#FFF8F8] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#A63D57] resize-y"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 bg-[#641E35] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#A63D57] transition disabled:opacity-60"
              >
                {editingPostId ? <Save size={18} /> : <Plus size={19} />}
                {saving
                  ? "Saving..."
                  : editingPostId
                  ? "Update Story"
                  : "Publish Story"}
              </button>

              {editingPostId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="flex items-center gap-2 border border-[#A63D57] text-[#641E35] px-6 py-3 rounded-full hover:bg-[#F2DDE2]"
                >
                  <X size={18} /> Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Blog Posts */}
        {selectedPost ? (
          <section className="max-w-4xl mx-auto">
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 text-[#A63D57] font-semibold mb-8 hover:text-[#641E35]"
            >
              <ArrowLeft size={19} /> Back to all stories
            </button>

            <article className="bg-white rounded-3xl border border-[#F2DDE2] p-7 md:p-12 shadow-sm">
              <p className="text-[#A63D57] uppercase tracking-widest text-sm font-bold mb-5">
                Featured Story
              </p>

              <h2 className="text-3xl md:text-5xl font-bold text-[#641E35] leading-tight">
                {selectedPost.title}
              </h2>

              <p className="flex items-center gap-2 text-sm text-[#A63D57] mt-6">
                <CalendarDays size={17} />
                {new Date(selectedPost.created_at).toLocaleString()}
              </p>

              <div className="border-t border-[#F2DDE2] my-8" />

              <p className="text-lg text-[#593B45] leading-9 whitespace-pre-wrap">
                {selectedPost.content}
              </p>

              <div className="flex flex-wrap gap-3 mt-10">
                <button
                  onClick={() => handleEdit(selectedPost)}
                  className="flex items-center gap-2 bg-[#641E35] text-white px-5 py-3 rounded-full hover:bg-[#A63D57]"
                >
                  <Pencil size={17} /> Edit Story
                </button>

                <button
                  onClick={() => handleDelete(selectedPost.id)}
                  className="flex items-center gap-2 border border-red-300 text-red-600 px-5 py-3 rounded-full hover:bg-red-50"
                >
                  <Trash2 size={17} /> Delete Story
                </button>
              </div>
            </article>
          </section>
        ) : (
          <section>
            <div className="flex items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-[#A63D57] uppercase tracking-widest text-sm font-bold mb-2">
                  Explore the Journal
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#641E35]">
                  Latest Stories
                </h2>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-[#A63D57]">
                <BookOpen size={20} />
                <span>{posts.length} Stories</span>
              </div>
            </div>

            {loading && (
              <p className="text-[#A63D57] py-8">Loading stories...</p>
            )}

            {error && (
              <p className="bg-red-50 text-red-600 p-4 rounded-xl">{error}</p>
            )}

            {!loading && !error && posts.length === 0 && (
              <div className="text-center bg-white rounded-3xl p-12 border border-[#F2DDE2]">
                <BookOpen size={40} className="mx-auto text-[#A63D57] mb-4" />
                <h3 className="text-2xl font-bold text-[#641E35]">
                  No stories yet
                </h3>
                <p className="text-gray-500 mt-2">
                  Be the first to share a story!
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-7">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#F2DDE2] shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="h-2 bg-[#A63D57]" />

                  <div className="p-7">
                    <p className="text-xs uppercase tracking-widest text-[#A63D57] font-bold mb-4">
                      Journal Entry
                    </p>

                    <h3 className="text-2xl font-bold text-[#641E35] mb-4">
                      {post.title}
                    </h3>

                    <p className="text-[#72535E] leading-7 line-clamp-4 whitespace-pre-wrap">
                      {post.content}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-[#A63D57] mt-6">
                      <CalendarDays size={15} />
                      {new Date(post.created_at).toLocaleDateString()}
                    </div>

                    <div className="border-t border-[#F2DDE2] mt-6 pt-5 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="font-bold text-[#641E35] hover:text-[#A63D57]"
                      >
                        Read Story →
                      </button>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(post)}
                          title="Edit story"
                          className="text-[#A63D57] hover:text-[#641E35]"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(post.id)}
                          title="Delete story"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#641E35] text-white mt-16">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <div className="flex justify-center items-center gap-2 mb-3">
            <Feather size={22} />
            <h2 className="text-2xl font-bold">Rose Journal</h2>
          </div>

          <p className="text-rose-100">
            Your thoughts. Your stories. Your world.
          </p>

          <div className="border-t border-white/20 mt-7 pt-6 text-sm text-rose-200">
            © 2026 Rose Journal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
