import styles from './PostCard.module.css'

const catClass = {
  tech: styles.catTech,
  life: styles.catLife,
  thoughts: styles.catThoughts,
}

export default function PostCard({ post }) {
  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.date}>{post.date}</span>
        <span className={`${styles.category} ${catClass[post.category] || ''}`}>{post.category}</span>
      </div>
      <div className={styles.title}>{post.title}</div>
      <div className={styles.excerpt}>{post.excerpt}</div>
      <div className={styles.read}>→ {post.readTime}</div>
    </div>
  )
}
