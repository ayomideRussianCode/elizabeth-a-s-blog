import { useState } from 'react'
import styles from './Admin.module.css'

const emptyForm = { title: '', excerpt: '', content: '', category: 'tech', readTime: '' }

export default function Admin({ posts, addPost, updatePost, deletePost }) {
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [showEditor, setShowEditor] = useState(false)
  const [saved, setSaved] = useState(false)

  function openNew() {
    setEditingId(null)
    setForm(emptyForm)
    setShowEditor(true)
    setSaved(false)
  }

  function openEdit(post) {
    setEditingId(post.id)
    setForm({ title: post.title, excerpt: post.excerpt, content: post.content || '', category: post.category, readTime: post.readTime })
    setShowEditor(true)
    setSaved(false)
  }

  function closeEditor() {
    setShowEditor(false)
    setEditingId(null)
  }

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSave() {
    if (!form.title.trim()) return
    const data = { ...form, readTime: form.readTime || '3 min read' }
    if (editingId) {
      updatePost(editingId, data)
    } else {
      addPost(data)
    }
    setSaved(true)
    setTimeout(() => { setSaved(false); closeEditor() }, 1500)
  }

  function handleDelete(id) {
    if (window.confirm('Delete this post?')) deletePost(id)
  }

  return (
    <div className={styles.admin}>
      <div className={styles.header}>
        <h2>Posts</h2>
        <button className={styles.newBtn} onClick={openNew}>+ New post</button>
      </div>

      {posts.length === 0 ? (
        <p className={styles.empty}>No posts yet. Write your first one!</p>
      ) : (
        <div className={styles.list}>
          {posts.map(post => (
            <div key={post.id} className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.listTitle}>{post.title}</div>
                <div className={styles.listMeta}>{post.date} · {post.category}</div>
              </div>
              <div className={styles.listActions}>
                <button className={styles.editBtn} onClick={() => openEdit(post)}>Edit</button>
                <button className={styles.delBtn} onClick={() => handleDelete(post.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showEditor && (
        <div className={styles.editor}>
          <h3>{editingId ? 'Edit post' : 'New post'}</h3>

          <div className={styles.field}>
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="What's this post about?" />
          </div>
          <div className={styles.field}>
            <label>Excerpt</label>
            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} placeholder="A short teaser shown on the home page..." />
          </div>
          <div className={styles.field}>
            <label>Content</label>
            <textarea name="content" value={form.content} onChange={handleChange} placeholder="Write your full post here..." className={styles.contentArea} />
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="tech">tech</option>
                <option value="life">life</option>
                <option value="thoughts">thoughts</option>
              </select>
            </div>
            <div className={styles.field}>
              <label>Read time</label>
              <input name="readTime" value={form.readTime} onChange={handleChange} placeholder="e.g. 3 min read" />
            </div>
          </div>
          <div className={styles.actions}>
            <button className={styles.saveBtn} onClick={handleSave}>
              {editingId ? 'Save changes' : 'Publish post'}
            </button>
            <button className={styles.cancelBtn} onClick={closeEditor}>Cancel</button>
            {saved && <span className={styles.savedMsg}>✓ {editingId ? 'Saved!' : 'Published!'}</span>}
          </div>
        </div>
      )}
    </div>
  )
}
