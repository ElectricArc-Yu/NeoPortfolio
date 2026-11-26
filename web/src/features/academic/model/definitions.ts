/**
 * Short definitions shown when hovering a term in a paper's core figure.
 * Taken from the papers (first sentence of each definition), so they stay in English.
 */

export interface Definition {
    /** Small line above the title, e.g. the parent dimension. */
    tag?: string;
    title: string;
    body: string;
}

/* ---------------- TSAB ---------------- */

export interface TsabDimension {
    key: string;
    code: string;
    name: string;
    body: string;
    subs: { key: string; name: string; body: string }[];
}

export const TSAB_DIMENSIONS: Record<string, TsabDimension> = {
    returns: {
        key: 'returns',
        code: 'Di1',
        name: 'Output Returns',
        body: 'The aggregate direct and indirect utility delivered to participants by the system according to its established rules.',
        subs: [
            { key: 'direct-returns', name: 'Direct Returns', body: 'The foundational utility unilaterally and cumulatively delivered to participants by the system under its established rules, together with how consistently it is paid out for the behaviours that generate it.' },
            { key: 'exclusive-returns', name: 'Exclusive Returns', body: 'The privileged or rare attributes appended to foundational utility through scarcity-based allocation mechanisms.' },
            { key: 'social-returns', name: 'Social Returns', body: 'The rule structure through which the system lets participants establish relative superiority or advance hierarchical standing, by providing public display channels and lateral comparison mechanisms.' },
        ],
    },
    cost: {
        key: 'cost',
        code: 'Di2',
        name: 'Aggregate Cost',
        body: 'The total utility that participants must expend in order to engage with a given system under its established rules.',
        subs: [
            { key: 'cognitive-cost', name: 'Cognitive Cost', body: "The mental load participants must bear to comprehend the system's operational logic, delineate its interaction boundaries, and reach the baseline competency required for effective participation." },
            { key: 'practice-cost', name: 'Practice Cost', body: "The combined mental and physical load participants must expend to progress from the basic interaction baseline to the performance level required by the system's challenge threshold." },
            { key: 'engagement-cost', name: 'Engagement Cost', body: 'The direct or indirect efficiency constraints that the system presents to participants in response to the execution of valid interactive actions.' },
            { key: 'waiting-cost', name: 'Waiting Cost', body: 'The total mandatory idle time directly or indirectly imposed on participants by system rules between valid interactive actions.' },
            { key: 'lock-in-cost', name: 'Lock-in Cost', body: "The exclusivity and continuity constraints the system imposes on participants' attention and time, both during active interaction and across mandatory idle periods." },
            { key: 'resource-cost', name: 'Resource Cost', body: 'The internal and external foundational utility participants necessarily expend, as set by the system rules or its delivery medium, to obtain interaction access or maintain participation.' },
        ],
    },
    temporal: {
        key: 'temporal',
        code: 'Di3',
        name: 'Temporal Commitment',
        body: "The temporal structure that participants should commit to under the system's established rules.",
        subs: [
            { key: 'single-session', name: 'Single-session Duration', body: 'The minimal and indivisible unit of time participants must invest to complete a single valid interaction and make meaningful progress within the system.' },
            { key: 'waiting-ratio', name: 'Waiting Ratio', body: 'The mean ratio of a single complete active interaction period to a single complete preparation period during participation.' },
            { key: 'cycle-frequency', name: 'Cycle Frequency', body: 'The frequency or interval participants must keep, as dictated by physiological constraints or system rules, when executing valid interactions.' },
            { key: 'achievement-period', name: 'Achievement Period', body: 'The macroscopic time expectation for participants to reach specific, significantly meaningful milestones through sustained interaction and challenge completion.' },
        ],
    },
    extrinsic: {
        key: 'extrinsic',
        code: 'Di4',
        name: 'Extrinsic Motivation',
        body: 'The exogenous driving forces, induced by system rules, that act upon participants.',
        subs: [
            { key: 'social-motivation', name: 'Social Motivation', body: 'External participation impetus imposed through interdependence mechanisms in the system rules, mediated by other participants.' },
            { key: 'instrumental-motivation', name: 'Instrumental Motivation', body: 'External participation impetus imposed through path-dependent mechanisms, where current interaction is framed as a means toward an ultimate objective, mediated by specific milestones.' },
            { key: 'pressure-motivation', name: 'Pressure Motivation', body: 'External participation impetus imposed through deprivation and decay mechanisms, mediated by preserving accrued or expected benefits, progression status, or hierarchical standing.' },
            { key: 'stability-motivation', name: 'Stability Motivation', body: 'External participation impetus imposed through risk-convergence mechanisms, mediated by reaching milestones that guarantee a stable state.' },
        ],
    },
    intrinsic: {
        key: 'intrinsic',
        code: 'Di5',
        name: 'Intrinsic Motivation',
        body: 'The endogenous driving forces engendered through the process of participant–system interaction itself.',
        subs: [
            { key: 'autonomy', name: 'Autonomy', body: "The degree of choice and discretion available to participants when executing interactive actions, within the boundaries of the system's rules and its interaction medium." },
            { key: 'competence', name: 'Competence', body: "The dynamic alignment between the system's challenge difficulty threshold and the participant's current skill baseline, as they pursue a given milestone." },
            { key: 'relatedness', name: 'Relatedness', body: "The capacity and ease with which participants can form connections with current, prospective, and former participants, within the boundaries of the system's rules and its interaction medium." },
            { key: 'meaning', name: 'Meaning', body: 'The narrative tension and coherence that emerges during interaction or is structured by the system, together with the forms of identity that system rules let participants internalize.' },
        ],
    },
    failure: {
        key: 'failure',
        code: 'Di6',
        name: 'Failure Cost',
        body: 'The costs that participants must bear exclusively upon failing to achieve an objective within the imposed constraints.',
        subs: [
            { key: 'social-cost', name: 'Social Cost', body: 'The potential or explicit reputational and status damage imposed on participants, set by how visible failures are and how long their records are kept under system rules.' },
            { key: 'opportunity-cost', name: 'Opportunity Cost', body: 'The reversible or irreversible loss of future interaction rights relative to co-ranked participants, based on the size and duration of the reputational impact of a failure.' },
            { key: 'attribution-cost', name: 'Attribution Cost', body: 'The burden of searching for and attributing the cause of a failure, set by how transparent, accessible and ambiguous the feedback is, plus the emotional cost of where the blame lands (internal vs. external).' },
            { key: 'recovery-cost', name: 'Recovery Cost', body: "The aggregate cost, as defined by the system's failure-recovery standards, of restoring a participant's state to the pre-event baseline." },
        ],
    },
    risk: {
        key: 'risk',
        code: 'Di7',
        name: 'Risk Structure',
        body: 'The intrinsic uncertainty characteristics and risk distribution properties embedded within system rules.',
        subs: [
            { key: 'predictability', name: 'Predictability', body: 'The variance of success and failure events set by system rules, how transparently that variance is communicated, and how much of it the main participant population tolerates.' },
            { key: 'acceptability', name: 'Acceptability', body: "The alignment between the losses triggered by failure events and participants' expected loss tolerance, covering both their capacity to absorb losses and their willingness to bear risk." },
            { key: 'risk-entanglement', name: 'Risk Entanglement', body: "The degree to which individual participants' outcomes are mechanistically bound to collective consequences under system rules." },
        ],
    },
};

/** Flat lookup: dimension keys and sub-dimension keys. */
export const TSAB_DEFS: Record<string, Definition> = Object.fromEntries(
    Object.values(TSAB_DIMENSIONS).flatMap(d => [
        [d.key, { tag: `${d.code} · Dimension`, title: d.name, body: d.body }],
        ...d.subs.map(s => [s.key, { tag: `${d.code} · ${d.name}`, title: s.name, body: s.body }]),
    ]),
);

/* ---------------- PPFRO ---------------- */

export const PPFRO_DEFS: Record<string, Definition> = {
    M: { tag: 'Term', title: 'M · Motivation', body: 'The aggregate of all intrinsic and extrinsic motivations the system is designed to elicit across its participants.' },
    V: { tag: 'Term', title: 'V · Value', body: 'The aggregate of all social, economic, emotional, and experiential value the system provides to participants, tangible or intangible, priceable or not.' },
    F: { tag: 'Term', title: 'F · Friction', body: "The aggregate of all friction and impediments participants encounter during engagement, as determined by the system's configuration." },
    sgn: { tag: 'Operator', title: 'sgn( · )', body: 'The signum function: returns the sign of a real number.' },
    min: { tag: 'Operator', title: 'min( · )', body: 'The minimum function: returns the least value among its arguments.' },
    E: { tag: 'Extension', title: 'Regulator factors', body: 'Moderators wᵢ with weights βᵢ scale the result through exp(β₀ + Σ βᵢwᵢ).' },
    im: { tag: 'TSAB mean', title: 'D̄im · Intrinsic Motivation', body: TSAB_DIMENSIONS.intrinsic.body },
    em: { tag: 'TSAB mean', title: 'D̄em · Extrinsic Motivation', body: TSAB_DIMENSIONS.extrinsic.body },
    or: { tag: 'TSAB mean', title: 'D̄or · Output Returns', body: TSAB_DIMENSIONS.returns.body },
    tc: { tag: 'TSAB mean', title: 'D̄tc · Temporal Commitment', body: TSAB_DIMENSIONS.temporal.body },
    ac: { tag: 'TSAB mean', title: 'D̄ac · Aggregate Cost', body: TSAB_DIMENSIONS.cost.body },
    fc: { tag: 'TSAB mean', title: 'D̄fc · Failure Cost', body: TSAB_DIMENSIONS.failure.body },
    rs: { tag: 'TSAB mean', title: 'D̄rs · Risk Structure', body: TSAB_DIMENSIONS.risk.body },
};

/* ---------------- MYGO ---------------- */

export interface MygoRoute {
    key: string;
    label: string;
    name: string;
    who: 'Designer' | 'Participant';
    direction: 'Forward' | 'Reverse';
    /** Four nodes, each [layer, category, definition]. */
    nodes: [string, string, string][];
    /** Three transitions between consecutive nodes. */
    steps: string[];
}

export const MYGO_ROUTES: MygoRoute[] = [
    {
        key: 'A', label: 'A', name: 'Generate', who: 'Designer', direction: 'Forward',
        nodes: [
            ['M', 'Rules', "The dynamic set of objective constraints defining the system's physical and logical boundaries, together with the designer's intentions."],
            ['Y', 'Content', 'The design content determined by the aggregated valence appraisals of each design opinion.'],
            ['G', 'Presentation', 'The set of presentational forms established by integrating the conclusions of all preceding stages.'],
            ['O', 'Claim', 'The outputs of M, Y, and G compressed into one high-density information chunk: the system’s final external representation.'],
        ],
        steps: [
            "The first instantiation of the designer's intentions: proposing design opinions and appraising each against the designer's own baseline.",
            'Establishing a refined presentational form from the confirmed design content.',
            "Summarising, compressing, and encapsulating complex information, unifying the message with the designer's intentions.",
        ],
    },
    {
        key: "A'", label: "A'", name: 'Experience', who: 'Participant', direction: 'Forward',
        nodes: [
            ['M', 'Claim', 'The system information that directly reaches and attracts the attention of the participant.'],
            ['Y', 'Presentation', "The valence appraisals produced by applying the participant's own baseline to the system's direct external presentation."],
            ['G', 'Content', "Through sustained participation, the participant mentally reconstructs the system's content boundaries and knowledge structures, forming a feedback set."],
            ['O', 'Rules', 'The core principles of how the system ought to operate, as ultimately reconstructed by the participant.'],
        ],
        steps: [
            "Valence appraisal of externally acquired information against the participant's own prior baseline.",
            'The emergent transition from repeated surface-level perception to deep-level logic.',
            "Sedimentation and abstract induction of the participant's experience at the level of underlying regularities.",
        ],
    },
    {
        key: 'B', label: 'B', name: 'Diagnostic', who: 'Designer', direction: 'Reverse',
        nodes: [
            ['O', 'Conclusion', "Participants' specific decisions, residual information (e.g. feedback), or macroscopic statistical data."],
            ['G', 'Analysis', 'The organised and inductively categorised slice set extracted from residual information.'],
            ['Y', 'Comparison', "The deviations between the participant's actual experience and the designer's preset baseline."],
            ['M', 'Rationale', 'The rules, content, presentation, or claims that need modification, together with the rationale for adjusting them.'],
        ],
        steps: [
            'Reverse localisation from macroscopic data to microscopic presentation slices.',
            'Reverse inference from the slice set to locate and appraise the corresponding baselines and contexts.',
            "Locating engineering and design defects and constructing adjustment directions, filtered through the system's fundamental attributes and design intentions.",
        ],
    },
    {
        key: "B'", label: "B'", name: 'Interpret', who: 'Participant', direction: 'Reverse',
        nodes: [
            ['O', 'Rationale', 'The reasons the participant directly perceives as having led to a decision: subjective, heterogeneous, and usually surface-level.'],
            ['G', 'Comparison', 'The extracted presentation slices, classified by their corresponding reasons.'],
            ['Y', 'Analysis', 'A set of conclusions derived from baseline-referenced valence analysis.'],
            ['M', 'Conclusion', "Commentary anchors mapped onto specific points of the participant's existing knowledge, forming the final conclusion set."],
        ],
        steps: [
            'A bounded-rationality retrospection that locates the presentation slices behind each reason.',
            "Valence appraisal, or strong contestation, of the slices against one's own experiential baseline.",
            "Searching the participant's existing knowledge of the system for the root causes of those conclusions.",
        ],
    },
];

export const MYGO_DEFS: Record<string, Definition> = {
    Designer: { tag: 'Agent', title: 'System Designer', body: "All individuals or groups able to intervene in or influence the system's rules: initiators, administrators, developers, designers, and operators." },
    Participant: { tag: 'Agent', title: 'System Participant', body: 'All individuals or groups before, during, or after participation, including potential participants.' },
    Forward: { tag: 'Direction', title: 'Forward · M → Y → G → O', body: 'Generative. Answers: how does a system generate, and how is it perceived?' },
    Reverse: { tag: 'Direction', title: 'Reverse · O → G → Y → M', body: 'Deconstructive. Answers: how can a system be modified, and how does it exert influence?' },
    ...Object.fromEntries(
        MYGO_ROUTES.flatMap(r => [
            ...r.nodes.map(([layer, cat, body], i) => [
                `${r.key}-n${i}`,
                { tag: `${r.label} ${r.name} · ${layer} layer`, title: cat, body },
            ]),
            ...r.steps.map((body, i) => [
                `${r.key}-s${i}`,
                { tag: `${r.label} ${r.name}`, title: `${r.nodes[i][0]} → ${r.nodes[i + 1][0]}`, body },
            ]),
        ]),
    ),
};
