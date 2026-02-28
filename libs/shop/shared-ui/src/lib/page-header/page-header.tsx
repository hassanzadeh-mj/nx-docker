import styles from './page-header.module.css';

export interface PageHeaderProps {
  /** عنوان اصلی هدر */
  title: string;
  /** زیرعنوان اختیاری */
  subtitle?: string;
  /** کلاس اضافی برای کانتینر */
  className?: string;

  href: string;
}

export function PageHeader({ title, href,   subtitle, className = '' }: PageHeaderProps) {
  return (
    <header className={`${styles['page-header']} ${className}`.trim()}>
      <div className={styles['header-content']}>
        <h1 className={styles['page-title']}>{title}</h1>
        {subtitle && <p className={styles['page-subtitle']}>{subtitle}</p>}
        <a href={href}>{href}</a>
      </div>
    </header>
  );
}

export default PageHeader;
