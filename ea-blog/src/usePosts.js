import { useState, useEffect } from 'react'

const STORAGE_KEY = 'ea_blog_posts'

const defaultPosts = [
  {
    id: 1,
    date: 'June 2026',
    category: 'tech',
    title: "What I've been building and why I keep starting over",
    excerpt: "A reflection on side projects, perfectionism, and finally shipping something — even when it's not perfect.",
    content: '',
    readTime: '4 min read',
  },
  {
    id: 2,
    date: 'May 2026',
    category: 'thoughts',
    title: "On being a techie who doesn't always know what to say",
    excerpt: 'Sometimes the most interesting conversations happen when you stop trying to sound smart.',
    content: '',
    readTime: '3 min read',
  },
  {
    id: 3,
    date: 'April 2026',
    category: 'life',
    title: 'A few things I keep returning to',
    excerpt: 'Books, tools, ideas, and small habits that have quietly made my days better.',
    content: '',
    readTime: '5 min read',
  },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : defaultPosts
  } catch {
    return defaultPosts
  }
}

function save(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
  } catch {
    ('Failed to save posts to LS')
  }
}

export function usePosts() {
  const [posts, setPosts] = useState(load)

  useEffect(() => {
    save(posts)
  }, [posts])

  function addPost(data) {
    const newPost = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
      ...data,
    }
    setPosts(prev => [newPost, ...prev])
  }

  function updatePost(id, data) {
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, ...data } : p)))
  }

  function deletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  return { posts, addPost, updatePost, deletePost }
}
