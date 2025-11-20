// src/app/page.js
import styles from "./page.module.css";

const categories = [
  "Development",
  "Business",
  "Finance & Accounting",
  "IT & Software",
  "Office Productivity",
  "Personal Development",
  "Design",
  "Marketing",
];

const courses = [
  {
    id: 1,
    title: "The Complete 2025 Web Development Bootcamp",
    instructor: "Angela Yu",
    rating: 4.7,
    ratingCount: 125000,
    price: "E£ 199.99",
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "100 Days of Code: The Complete Python Pro Bootcamp",
    instructor: "Angela Yu",
    rating: 4.8,
    ratingCount: 98000,
    price: "E£ 249.99",
  },
  {
    id: 3,
    title: "React - The Complete Guide (incl Hooks, React Router)",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.6,
    ratingCount: 210000,
    price: "E£ 219.99",
  },
  {
    id: 4,
    title: "Machine Learning A–Z™: Hands-On Python & R in Data Science",
    instructor: "Kirill Eremenko",
    rating: 4.5,
    ratingCount: 150000,
    price: "E£ 189.99",
  },
];

const companies = [
  "Nasdaq",
  "Volkswagen",
  "Box",
  "NetApp",
  "Eventbrite",
  "Tata Consultancy Services",
];

export default function Home() {
  return (
    <main className={styles.page}>
      {/* NAVBAR */}
      <header className={styles.navbar}>
        <div className={styles.logo}>Udemy</div>

        <button className={styles.navLink}>Categories</button>

        <form className={styles.searchForm}>
          <input
            className={styles.searchInput}
            placeholder="Search for anything"
          />
        </form>

        <button className={styles.navLink}>Udemy Business</button>
        <button className={styles.navLink}>Teach on Udemy</button>

        <button className={styles.iconButton}>🛒</button>

        <button className={styles.loginButton}>Log in</button>
        <button className={styles.signupButton}>Sign up</button>
        <button className={styles.iconButton}>🌐</button>
      </header>

      {/* SUB NAV (CATEGORIES BAR) */}
      <nav className={styles.categoryBar}>
        {categories.map((cat) => (
          <button key={cat} className={styles.categoryItem}>
            {cat}
          </button>
        ))}
      </nav>

      {/* HERO SECTION */}
      <section className={styles.heroSection}>
        <div className={styles.heroCard}>
          <h2 className={styles.heroTitle}>
            Learning that gets you where you want to go
          </h2>
          <p className={styles.heroText}>
            Skills for your present (and future). Get started with courses in
            web dev, data science, AI, and more.
          </p>
          <button className={styles.heroButton}>Explore popular courses</button>
        </div>

        <div className={styles.heroImagePlaceholder}>
          Hero image
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Students are viewing</h3>

        <div className={styles.coursesGrid}>
          {courses.map((course) => (
            <article key={course.id} className={styles.courseCard}>
              <div className={styles.courseImage}>Image</div>

              <h4 className={styles.courseTitle}>{course.title}</h4>
              <p className={styles.courseInstructor}>{course.instructor}</p>

              <div className={styles.courseRatingRow}>
                <span className={styles.courseRating}>
                  {course.rating.toFixed(1)}
                </span>
                <span className={styles.stars}>★★★★★</span>
                <span className={styles.ratingCount}>
                  ({course.ratingCount.toLocaleString()})
                </span>
              </div>

              <div className={styles.coursePriceRow}>
                <span className={styles.coursePrice}>{course.price}</span>
                {course.tag && (
                  <span className={styles.courseTag}>{course.tag}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Top categories</h3>

        <div className={styles.topCategoriesGrid}>
          {categories.slice(0, 6).map((cat) => (
            <div key={cat} className={styles.topCategoryCard}>
              <div className={styles.topCategoryImage}>Image</div>
              <div className={styles.topCategoryName}>{cat}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED COMPANIES SECTION */}
      <section className={styles.trustedSection}>
        <p className={styles.trustedTitle}>
          Trusted by over 15,000 companies and millions of learners around the
          world
        </p>

        <div className={styles.companiesRow}>
          {companies.map((name) => (
            <div key={name} className={styles.companyLogo}>
              {name}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
