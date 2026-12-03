import Icon from "../Icon/Icon";
import styles from "./Pagination.module.css";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const getPages = (page, totalPages, size) => {
  const offset = Math.floor((size - 1) / 2);
  const start = Math.max(1, Math.min(page - offset, totalPages - size + 1));
  const end = Math.min(totalPages, start + size - 1);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
};

export default function Pagination({ page, totalPages, onChange }) {
  const isTablet = useMediaQuery("(min-width: 768px)");
  const isRegularPhone = useMediaQuery("(min-width: 375px)");

  if (totalPages <= 1) {
    return null;
  }

  const windowSize = isTablet ? 3 : isRegularPhone ? 2 : 1;
  const pages = getPages(page, totalPages, windowSize);
  const isFirst = page === 1;
  const isLast = page === totalPages;

  return (
    <nav className={styles.nav} aria-label="Pagination">
      <ul className={styles.list}>
        <div className={styles.prev}>
          <li>
            <button
              type="button"
              className={styles.control}
              onClick={() => onChange(1)}
              disabled={isFirst}
              aria-label="First page"
            >
              <Icon
                name="chevrons"
                className={`${styles.icon} ${styles.flip}`}
              />
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.control}
              onClick={() => onChange(page - 1)}
              disabled={isFirst}
              aria-label="Previous page"
            >
              <Icon
                name="chevron"
                className={`${styles.icon} ${styles.flip}`}
              />
            </button>
          </li>
        </div>

        <div className={styles.pages}>
          {pages[0] > 1 && (
            <li className={styles.dots} aria-hidden="true">
              ...
            </li>
          )}

          {pages.map((number) => (
            <li key={number}>
              <button
                type="button"
                className={`${styles.page} ${number === page ? styles.active : ""}`}
                onClick={() => onChange(number)}
                aria-label={`Page ${number}`}
                aria-current={number === page ? "page" : undefined}
              >
                {number}
              </button>
            </li>
          ))}

          {pages[pages.length - 1] < totalPages && (
            <li className={styles.dots} aria-hidden="true">
              ...
            </li>
          )}
        </div>

        <div className={styles.next}>
          <li>
            <button
              type="button"
              className={styles.control}
              onClick={() => onChange(page + 1)}
              disabled={isLast}
              aria-label="Next page"
            >
              <Icon name="chevron" className={styles.icon} />
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.control}
              onClick={() => onChange(totalPages)}
              disabled={isLast}
              aria-label="Last page"
            >
              <Icon name="chevrons" className={styles.icon} />
            </button>
          </li>
        </div>
      </ul>
    </nav>
  );
}
