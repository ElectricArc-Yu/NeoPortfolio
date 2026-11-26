import type { MediaEpisode, MediaPlatform, MediaSeries, PodcastEpisode } from '@/content';
import { isFutureDate } from './dates';

export type EpisodeKind = 'video' | 'article';

/** Normalizes `episode.type` (single, array or missing) to an array; defaults to video. */
export function getEpisodeKinds(episode: Pick<MediaEpisode, 'type'>): EpisodeKind[] {
    if (Array.isArray(episode.type)) return episode.type;
    return episode.type ? [episode.type] : ['video'];
}

export interface EpisodeStatus {
    /** Has a scheduled date in the future. */
    isScheduled: boolean;
    /** Explicitly unpublished, or still scheduled. */
    isUnreleased: boolean;
}

export function getEpisodeStatus(
    episode: Pick<MediaEpisode | PodcastEpisode, 'isPublished' | 'scheduledDate'>,
    now: Date = new Date(),
): EpisodeStatus {
    const isScheduled = isFutureDate(episode.scheduledDate, now);
    return { isScheduled, isUnreleased: episode.isPublished === false || isScheduled };
}

export const isVideoSeries = (series: Pick<MediaSeries, 'type'>): boolean => series.type === 'video-series';

export function getSeriesEpisodeCount(series: MediaSeries): number {
    return isVideoSeries(series)
        ? series.episodes?.length || 0
        : series.podcastEpisodes?.length || series.episodesCount || 0;
}

/** Locale keys (`media.platform.*`) for platform link fallback labels. */
const PLATFORM_LABEL_KEYS: Partial<Record<MediaPlatform, string>> = {
    Bilibili: 'media.platform.Bilibili',
    YouTube: 'media.platform.YouTube',
    XiaoYuZhou: 'media.platform.XiaoYuZhou',
    Gcores: 'media.platform.Gcores',
    Podcast: 'media.platform.Podcast',
    Local: 'media.platform.Local',
    Other: 'media.platform.Other',
};

export const getPlatformLabelKey = (platform: MediaPlatform): string | undefined => PLATFORM_LABEL_KEYS[platform];
