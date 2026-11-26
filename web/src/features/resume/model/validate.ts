/** Returns an error message when a required data source is missing, otherwise null. */
export function validateResumeData(sources: { resumeData: unknown; projects: unknown; mainProjects: unknown }): string | null {
    if (!sources.resumeData) return 'Resume data is missing';
    if (!sources.projects) return 'Projects data is missing';
    if (!sources.mainProjects) return 'Main projects data is missing';
    return null;
}
