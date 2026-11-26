import { describe, it, expect } from 'vitest';
import type { MediaSeries } from '@/content';
import { getDomain, isFutureDate } from '@/features/media/model/dates';
import { isTranslatableBadge, parseStyledLabel } from '@/features/media/model/labels';
import {
    getEpisodeKinds,
    getEpisodeStatus,
    getPlatformLabelKey,
    getSeriesEpisodeCount,
    isVideoSeries,
} from '@/features/media/model/episodes';

const NOW = new Date(2026, 0, 15);

describe('media/model/dates', () => {
    it('isFutureDate handles empty, past and future dates in dot or dash format', () => {
        expect(isFutureDate(undefined, NOW)).toBe(false);
        expect(isFutureDate('', NOW)).toBe(false);
        expect(isFutureDate('2025.12.31', NOW)).toBe(false);
        expect(isFutureDate('2026.02.01', NOW)).toBe(true);
        expect(isFutureDate('2026-02-01', NOW)).toBe(true);
    });

    it('getDomain strips www and falls back to "Link"', () => {
        expect(getDomain('https://www.bilibili.com/video/x')).toBe('bilibili.com');
        expect(getDomain('https://youtube.com')).toBe('youtube.com');
        expect(getDomain('not a url')).toBe('Link');
    });
});

describe('media/model/labels', () => {
    it('parses every %X% tone code case-insensitively', () => {
        expect(parseStyledLabel('%R%Hot')).toEqual({ text: 'Hot', tone: 'red' });
        expect(parseStyledLabel('%p%New')).toEqual({ text: 'New', tone: 'purple' });
        expect(parseStyledLabel('%G%x').tone).toBe('green');
        expect(parseStyledLabel('%Y%x').tone).toBe('gold');
        expect(parseStyledLabel('%B%x').tone).toBe('blue');
        expect(parseStyledLabel('%K%x').tone).toBe('pink');
        expect(parseStyledLabel('%O%x').tone).toBe('orange');
    });

    it('leaves plain and unknown-code labels untouched', () => {
        expect(parseStyledLabel('Bilibili')).toEqual({ text: 'Bilibili', tone: null });
        expect(parseStyledLabel('%Z%Text')).toEqual({ text: '%Z%Text', tone: null });
        expect(parseStyledLabel('a%R%b')).toEqual({ text: 'a%R%b', tone: null });
    });

    it('isTranslatableBadge only matches known UI words', () => {
        expect(isTranslatableBadge('Video')).toBe(true);
        expect(isTranslatableBadge('English')).toBe(true);
        expect(isTranslatableBadge('Unity')).toBe(false);
    });
});

describe('media/model/episodes', () => {
    it('getEpisodeKinds normalizes single, array and missing types', () => {
        expect(getEpisodeKinds({})).toEqual(['video']);
        expect(getEpisodeKinds({ type: 'article' })).toEqual(['article']);
        expect(getEpisodeKinds({ type: ['video', 'article'] })).toEqual(['video', 'article']);
    });

    it('getEpisodeStatus distinguishes published, unpublished and scheduled', () => {
        expect(getEpisodeStatus({}, NOW)).toEqual({ isScheduled: false, isUnreleased: false });
        expect(getEpisodeStatus({ isPublished: false }, NOW)).toEqual({ isScheduled: false, isUnreleased: true });
        expect(getEpisodeStatus({ scheduledDate: '2026.03.01' }, NOW)).toEqual({ isScheduled: true, isUnreleased: true });
        expect(getEpisodeStatus({ scheduledDate: '2025.03.01' }, NOW)).toEqual({ isScheduled: false, isUnreleased: false });
    });

    it('getSeriesEpisodeCount uses the right source per series type', () => {
        const base = { id: 's', seriesNames: {}, languages: [], descriptions: {} };
        const video: MediaSeries = {
            ...base,
            type: 'video-series',
            episodes: [{ id: 'e1', episodeNumber: '1', titles: {}, date: '', links: [] }],
            episodesCount: 9,
        };
        const podcastWithList: MediaSeries = {
            ...base,
            type: 'podcast-series',
            podcastEpisodes: [{ id: 'p1', episodeNumber: '1', titles: {} }, { id: 'p2', episodeNumber: '2', titles: {} }],
        };
        const podcastCountOnly: MediaSeries = { ...base, type: 'podcast-series', episodesCount: 7 };

        expect(isVideoSeries(video)).toBe(true);
        expect(getSeriesEpisodeCount(video)).toBe(1);
        expect(getSeriesEpisodeCount(podcastWithList)).toBe(2);
        expect(getSeriesEpisodeCount(podcastCountOnly)).toBe(7);
        expect(getSeriesEpisodeCount({ ...base, type: 'video-series' })).toBe(0);
    });

    it('getPlatformLabelKey returns a locale key only for configured platforms', () => {
        expect(getPlatformLabelKey('XiaoYuZhou')).toBe('media.platform.XiaoYuZhou');
        expect(getPlatformLabelKey('GameRes')).toBeUndefined();
    });
});
