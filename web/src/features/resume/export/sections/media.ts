import { mediaSeries } from '@/content';
import type { MediaEpisode, MediaSeries, PlatformLink, PodcastEpisode } from '@/content';
import { getLocalizedValue } from '@/i18n/localize';
import { escapeHtml, wrapSection } from '../html';
import type { ExportContext } from '../types';

const isPublished = (ep: { isPublished?: boolean }) => ep.isPublished !== false;

function buildEpisode(ep: MediaEpisode, lang: string): string {
    const epTitle = getLocalizedValue(ep.titles, lang) ?? '';
    const epLinks = ep.links
        .map(link => {
            const url = getLocalizedValue(link.urls, lang) ?? '';
            return url ? `<a href="${url}" target="_blank">${link.platform}</a>` : '';
        })
        .filter(Boolean)
        .join(' · ');
    return `<div class="media-ep">
                        <span class="media-ep-num">EP${ep.episodeNumber}</span>
                        <span class="media-ep-title">${escapeHtml(epTitle)}</span>
                        ${ep.date ? `<span class="media-ep-date">${ep.date}</span>` : ''}
                        ${epLinks ? `<span class="media-ep-links">${epLinks}</span>` : ''}
                    </div>`;
}

function buildPodcastEpisode(ep: PodcastEpisode, lang: string): string {
    const epTitle = getLocalizedValue(ep.titles, lang) ?? '';
    return `<div class="media-ep">
                        <span class="media-ep-num">EP${ep.episodeNumber}</span>
                        <span class="media-ep-title">${escapeHtml(epTitle)}</span>
                    </div>`;
}

function buildMainLink(link: PlatformLink, lang: string): string {
    const url = getLocalizedValue(link.urls, lang) ?? '';
    const label = getLocalizedValue(link.labels, lang) || link.platform;
    return url ? `<a href="${url}" target="_blank" class="media-main-link">${escapeHtml(label.replace(/^%[A-Z]%/, '') || link.platform)}</a>` : '';
}

function buildSeries(s: MediaSeries, { lang, t }: ExportContext): string {
    const name = getLocalizedValue(s.seriesNames, lang) ?? '';
    const desc = getLocalizedValue(s.descriptions, lang) ?? '';
    const typeLabel = t(s.type === 'video-series' ? 'resume.export.media.videoSeries' : 'resume.export.media.podcastSeries');

    let episodesHtml = '';
    if (s.episodes && s.episodes.length > 0) {
        const epItems = s.episodes.filter(isPublished).map(ep => buildEpisode(ep, lang)).join('');
        episodesHtml = `<div class="media-eps">${epItems}</div>`;
    }
    if (s.podcastEpisodes && s.podcastEpisodes.length > 0) {
        const podItems = s.podcastEpisodes.filter(isPublished).map(ep => buildPodcastEpisode(ep, lang)).join('');
        episodesHtml += `<div class="media-eps">${podItems}</div>`;
    }

    let mainLinksHtml = '';
    if (s.mainLinks && s.mainLinks.length > 0) {
        const linkItems = s.mainLinks.map(link => buildMainLink(link, lang)).filter(Boolean).join(' ');
        mainLinksHtml = `<div class="media-main-links">${linkItems}</div>`;
    }

    return `
        <div class="media-series">
            <div class="media-series-header">
                <strong>${escapeHtml(name)}</strong>
                <span class="media-type">${typeLabel}</span>
            </div>
            ${desc ? `<p class="media-desc">${escapeHtml(desc)}</p>` : ''}
            ${mainLinksHtml}
            ${episodesHtml}
        </div>`;
}

export function buildMedia(ctx: ExportContext): string {
    if (!mediaSeries || mediaSeries.length === 0) return '';
    const items = mediaSeries.map(s => buildSeries(s, ctx)).join('');
    return wrapSection(ctx.t('resume.export.section.media'), items);
}
