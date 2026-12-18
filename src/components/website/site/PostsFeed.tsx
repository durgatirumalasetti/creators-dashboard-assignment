import { Fragment } from "react";
import {
  ImageIcon,
  LockIcon,
  PlayIcon,
  PushPinIcon,
  VideoCameraIcon,
} from "@/components/icons";
import { AUDIO_WAVEFORM } from "@/constants/website";
import { SAMPLE_SITE } from "@/content/website";
import { cx } from "@/lib/cx";
import type {
  AudioPost,
  GalleryPost,
  PollPost,
  PostBadge,
  ReelPost,
  SitePost,
  VideoPost,
} from "@/types/website";
import styles from "./PostsFeed.module.css";

const { feed, posts } = SAMPLE_SITE;

const BADGE_TONE = {
  info: styles.badgeInfo,
  danger: styles.badgeDanger,
  warning: styles.badgeWarning,
} as const;

/** Small tiles beside the main tile: 4 for "grid5", 2 for "grid3". */
const SIDE_TILES = { grid5: 4, grid3: 2 } as const;

function Badge({ badge }: { badge: PostBadge }) {
  return (
    <span className={cx(styles.badge, BADGE_TONE[badge.tone])}>
      {badge.locked && <LockIcon />}
      {badge.label}
    </span>
  );
}

function PostMeta({ post }: { post: SitePost }) {
  return (
    <div className={styles.meta}>
      <span className={styles.metaStart}>
        {post.pinned && (
          <span className={styles.pinned}>
            <PushPinIcon />
            {feed.pinnedLabel}
          </span>
        )}
        <span className={styles.time}>{post.time}</span>
      </span>
      {post.badge && <Badge badge={post.badge} />}
    </div>
  );
}

/** "Unlock · ₹99" — the gallery pill carries a lock; the video shows a big lock above instead. */
function UnlockPill({
  label,
  withIcon = true,
}: {
  label: string;
  withIcon?: boolean;
}) {
  return (
    <span className={styles.unlock}>
      {withIcon && <LockIcon />}
      {label}
    </span>
  );
}

/** Multi-Image Grid — main tile + side tiles; optional "+N" or members-only lock. */
function Gallery({ post }: { post: GalleryPost }) {
  const locked = Boolean(post.unlockLabel);
  const sideCount = SIDE_TILES[post.layout];

  return (
    <div className={cx(styles.grid, post.layout === "grid3" && styles.grid3)}>
      <span
        className={cx(
          styles.tile,
          styles.tileMain,
          locked && styles.tileLocked,
        )}
      >
        <ImageIcon className={styles.tileIconMain} />
        {post.unlockLabel && <UnlockPill label={post.unlockLabel} />}
      </span>
      {Array.from({ length: sideCount }, (_, index) => {
        const isLast = index === sideCount - 1;
        return (
          <span
            key={index}
            className={cx(styles.tile, locked && styles.tileLocked)}
          >
            <ImageIcon className={styles.tileIcon} />
            {isLast && post.extraCount && (
              <span className={styles.more}>+{post.extraCount}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/** Reel Media · 9:16 — centred, height-capped. */
function Reel({ post }: { post: ReelPost }) {
  return (
    <div className={styles.reelRow}>
      <div className={styles.reel}>
        <VideoCameraIcon className={styles.videoIcon} />
        <span
          className={styles.playButton}
          role="img"
          aria-label={feed.playLabel}
        >
          <PlayIcon />
        </span>
        <span className={cx(styles.chip, styles.chipBottomEnd)}>
          {post.duration}
        </span>
      </div>
    </div>
  );
}

/** Video Media · 16:9 — locked behind a pay-per-view unlock. */
function Video({ post }: { post: VideoPost }) {
  return (
    <div className={cx(styles.video, post.unlockLabel && styles.videoLocked)}>
      <VideoCameraIcon className={styles.videoIconLarge} />
      {post.unlockLabel && (
        <span className={styles.lockStack}>
          <LockIcon className={styles.lockIcon} />
          <UnlockPill label={post.unlockLabel} withIcon={false} />
        </span>
      )}
      <span className={cx(styles.chip, styles.chipTopStart)}>
        {post.aspectLabel}
      </span>
      <span className={cx(styles.chip, styles.chipBottomEnd)}>
        {post.duration}
      </span>
    </div>
  );
}

function Poll({ post }: { post: PollPost }) {
  return (
    <div className={styles.poll}>
      {post.options.map((option) => (
        <div key={option.label} className={styles.pollOption}>
          <progress
            className={styles.pollBar}
            value={option.percent}
            max={100}
            aria-label={option.label}
          />
          <span className={styles.pollLabel}>{option.label}</span>
          <span className={styles.pollPercent}>{option.percent}%</span>
        </div>
      ))}
    </div>
  );
}

function Audio({ post }: { post: AudioPost }) {
  const { barWidth, barStep, maxHeight, barRadius } = AUDIO_WAVEFORM;
  const width = post.waveform.length * barStep - (barStep - barWidth);

  return (
    <div className={styles.player}>
      <span className={styles.audioPlay} role="img" aria-label={feed.playLabel}>
        <PlayIcon />
      </span>
      <svg
        className={styles.waveform}
        viewBox={`0 0 ${width} ${maxHeight}`}
        width={width}
        height={maxHeight}
        aria-hidden="true"
      >
        {post.waveform.map((height, index) => (
          <rect
            key={index}
            x={index * barStep}
            y={(maxHeight - height) / 2}
            width={barWidth}
            height={height}
            rx={barRadius}
          />
        ))}
      </svg>
      <span className={styles.audioDuration}>{post.duration}</span>
    </div>
  );
}

function PostBody({ post }: { post: SitePost }) {
  switch (post.kind) {
    case "gallery":
      return <Gallery post={post} />;
    case "reel":
      return <Reel post={post} />;
    case "video":
      return <Video post={post} />;
    case "poll":
      return <Poll post={post} />;
    case "audio":
      return <Audio post={post} />;
    case "photo":
      return <div className={styles.photo} />;
    case "text":
      return (
        <div className={styles.textBody}>
          <p className={styles.caption}>{post.text}</p>
          {post.seeMore && (
            <span className={styles.seeMore}>{post.seeMore}</span>
          )}
        </div>
      );
  }
}

/** Column 2 · Posts Feed. */
export function PostsFeed() {
  return (
    <section className={styles.feed}>
      <div className={styles.filters}>
        {feed.filters.map((filter, index) => (
          <span
            key={filter}
            className={cx(
              styles.chipFilter,
              index === 0 && styles.chipFilterActive,
            )}
          >
            {filter}
          </span>
        ))}
      </div>

      <h3 className={styles.sectionTitle}>{feed.sectionTitle}</h3>

      {posts.map((post) => (
        <Fragment key={post.id}>
          <article
            className={cx(styles.post, post.kind === "text" && styles.postText)}
          >
            <PostMeta post={post} />
            <PostBody post={post} />
            {"caption" in post && (
              <p className={styles.caption}>{post.caption}</p>
            )}
          </article>
          <hr className={styles.divider} />
        </Fragment>
      ))}
    </section>
  );
}
