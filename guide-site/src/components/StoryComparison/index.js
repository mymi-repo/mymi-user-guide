import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function StoryComparison({src, alt, beforeLabel, afterLabel, before, after}) {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.figure}>
      <a className={styles.art} href={url} target="_blank" rel="noopener noreferrer">
        <img src={url} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption className={styles.captions}>
        <span>
          <strong>{beforeLabel}</strong>
          {before}
        </span>
        <span>
          <strong>{afterLabel}</strong>
          {after}
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </figcaption>
    </figure>
  );
}
