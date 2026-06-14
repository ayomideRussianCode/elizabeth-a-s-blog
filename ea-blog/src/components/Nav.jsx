import styles from './Nav.module.css'

export default function Nav({ page, setPage }) {
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>E A</span>
      <div className={styles.links}>
        <button className={page === 'home' ? styles.active : ''} onClick={() => setPage('home')}>home</button>
        <button className={page === 'about' ? styles.active : ''} onClick={() => setPage('about')}>about</button>
        <button className={`${styles.adminBtn} ${page === 'admin' ? styles.active : ''}`} onClick={() => setPage('admin')}>
          ⚙ admin
        </button>
      </div>
    </nav>
  )
}
