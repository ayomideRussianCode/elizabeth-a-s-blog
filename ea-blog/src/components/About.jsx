import styles from './About.module.css'

export default function About() {
  return (
    <div className={styles.about}>
      <h2>Hey, I'm Elizabeth 👋</h2>
      <p>I'm a techie based in Lagos, Nigeria — curious about a lot of things, certain about very few. This blog is my way of thinking out loud.</p>
      <p>I write about tech, ideas that won't leave me alone, and occasionally the small stuff that makes life interesting. No fixed schedule, no niche — just writing.</p>
      <p>If something I write resonates with you, I'd love to hear from you.</p>
      <div className={styles.contactStrip}>
        <a href="mailto:your@email.com" className={styles.contactBtn}>✉ get in touch</a>
        <a href="https://twitter.com/" target="_blank" rel="noreferrer" className={styles.contactBtn}>𝕏 twitter</a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className={styles.contactBtn}>in linkedin</a>
      </div>
    </div>
  )
}
