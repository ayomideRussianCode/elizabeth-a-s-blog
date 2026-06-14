import PostCard from './PostCard.jsx'
import styles from './Home.module.css'

export default function Home({ posts }) {
  return (
    <div>
      <div className={styles.hero}>
        <div className={styles.avatar}>EA</div>
        <h1 className={styles.name}>E A</h1>
        <p className={styles.bio}>
          A space where I write about things that interest me — tech, ideas, and whatever's been on my mind lately.
        </p>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles.tagRose}`}>tech</span>
          <span className={`${styles.tag} ${styles.tagBrown}`}>life</span>
          <span className={`${styles.tag} ${styles.tagWine}`}>thoughts</span>
        </div>
      </div>

      <div className={styles.sectionLabel}>recent posts</div>

      {posts.length === 0 ? (
        <p className={styles.empty}>No posts yet — head to admin to write your first one.</p>
      ) : (
        <div className={styles.posts}>
          {posts.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </div>
  )
}
