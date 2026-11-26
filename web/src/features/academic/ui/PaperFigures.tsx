import React from 'react';
import { MYGO_DEFS, MYGO_ROUTES, PPFRO_DEFS, TSAB_DEFS, TSAB_DIMENSIONS, type MygoRoute } from '../model/definitions';
import DefinitionLayer from './DefinitionLayer';
import styles from './PaperFigures.module.css';

/**
 * The "core figure" for each paper. Figure labels stay in English, like the papers.
 * Hovering (or focusing / tapping) a term shows its short definition.
 * The PPFRO formulas are native MathML: no math font or library to load, and they take the page colours.
 */

const Hint: React.FC = () => <p className={styles.hint}>Hover a term for its definition.</p>;

/* ---------------- TSAB ---------------- */

/** One TSAB dimension: its name, then its sub-dimensions as chips. */
const TsabGroup: React.FC<{ dim: string; area: string; twoCol?: boolean }> = ({ dim, area, twoCol }) => {
    const d = TSAB_DIMENSIONS[dim];
    return (
        <div className={`${styles.group} ${styles[`g_${dim}`]}`} style={{ gridArea: area }}>
            <button type="button" className={styles.groupName} data-def={d.key}>{d.name}</button>
            <div className={`${styles.chips} ${twoCol ? styles.chipsTwo : ''}`}>
                {d.subs.map(s => (
                    <button type="button" key={s.key} className={styles.chip} data-def={s.key}>{s.name}</button>
                ))}
            </div>
        </div>
    );
};

/** TSAB: input (when failing / anytime) and output (when successful), physical over mental, temporal below. */
const TsabFigure: React.FC = () => {
    const temporal = TSAB_DIMENSIONS.temporal;
    return (
        <figure className={styles.figure}>
            <DefinitionLayer defs={TSAB_DEFS} className={styles.scroll}>
                <div className={styles.tsab}>
                    <span className={styles.boxInput} />
                    <span className={styles.boxOutput} />
                    <span className={`${styles.panel} ${styles.c_fail}`} style={{ gridColumn: 2 }} />
                    <span className={`${styles.panel} ${styles.c_any}`} style={{ gridColumn: 3 }} />
                    <span className={`${styles.panel} ${styles.c_win}`} style={{ gridColumn: 5 }} />
                    <span className={styles.boxHead} style={{ gridArea: 'ih' }}>Input</span>
                    <span className={styles.boxHead} style={{ gridArea: 'oh' }}>Output</span>
                    <span className={styles.colHead} style={{ gridArea: 'cf' }}>When failing</span>
                    <span className={styles.colHead} style={{ gridArea: 'ca' }}>Anytime</span>
                    <span className={styles.colHead} style={{ gridArea: 'cs' }}>When successful</span>
                    <span className={styles.rowHead} style={{ gridArea: 'rp' }}>Physical</span>
                    <span className={styles.rowHead} style={{ gridArea: 'rm' }}>Mental</span>
                    <span className={styles.divider} />
                    <TsabGroup dim="failure" area="pf" />
                    <TsabGroup dim="cost" area="pa" twoCol />
                    <TsabGroup dim="returns" area="ps" />
                    <TsabGroup dim="risk" area="mf" />
                    <TsabGroup dim="extrinsic" area="ma" />
                    <TsabGroup dim="intrinsic" area="ms" />
                </div>
                <div className={styles.temporal}>
                    <button type="button" className={styles.temporalName} data-def={temporal.key}>{temporal.name}</button>
                    <div className={styles.temporalChips}>
                        {temporal.subs.map(s => (
                            <button type="button" key={s.key} className={styles.chip} data-def={s.key}>{s.name}</button>
                        ))}
                    </div>
                </div>
            </DefinitionLayer>
            <Hint />
        </figure>
    );
};

/* ---------------- PPFRO ---------------- */

const mi = (text: string, def: string) => `<mi data-def="${def}" tabindex="0">${text}</mi>`;
const fn = (text: string, def: string) => `<mi mathvariant="normal" data-def="${def}" tabindex="0">${text}</mi>`;
const M = mi('M', 'M');
const V = mi('V', 'V');
const F = mi('F', 'F');
const dbar = (sub: string) =>
    `<msub data-def="${sub}" tabindex="0"><mover><mi>D</mi><mo>¯</mo></mover><mtext>${sub}</mtext></msub>`;
const paren = (inner: string) => `<mo>(</mo>${inner}<mo>)</mo>`;
const sgnMin = `${fn('sgn', 'sgn')}<mo>(</mo>${fn('min', 'min')}<mo>(</mo>${M}<mo>,</mo>${V}<mo>)</mo><mo>)</mo>`;
const absFrac = `<mfrac><mrow><mo>|</mo>${M}<mo>·</mo>${V}<mo>|</mo></mrow>${F}</mfrac>`;
const math = (body: string) => `<math display="block"><mrow>${body}</mrow></math>`;

const PPFRO_MAIN = math(`<mtext>PPFRO</mtext><mo>=</mo>${sgnMin}<mspace width="0.2em"/>${absFrac}`);

const PPFRO_FORMS = [
    {
        label: 'Simplified form',
        note: 'When M, V, and F are non-negative, e.g. with propensity-alignment data or scale results.',
        mathml: math(`<mtext>PPFRO</mtext><mo>=</mo><mfrac><mrow>${M}<mo>·</mo>${V}</mrow>${F}</mfrac>`),
    },
    {
        label: 'With regulator factors',
        note: 'Moderators scale the foundational form.',
        mathml: math(
            `<msub><mtext>PPFRO</mtext><mtext>RF</mtext></msub><mo>=</mo>${paren(`${sgnMin}<mspace width="0.2em"/>${absFrac}`)}` +
            `<mrow data-def="E" tabindex="0"><mi>exp</mi>${paren(
                '<msub><mi>β</mi><mn>0</mn></msub><mo>+</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>β</mi><mi>i</mi></msub><msub><mi>w</mi><mi>i</mi></msub>',
            )}</mrow>`,
        ),
    },
    {
        label: 'TSAB expansion',
        note: 'Each term is the mean score of a TSAB dimension.',
        mathml: math(
            `<mtext>PPFRO</mtext><mo>=</mo><mfrac><mrow>` +
            `${paren(`${dbar('im')}<mo>+</mo>${dbar('or')}`)}${paren(`${dbar('tc')}<mo>+</mo>${dbar('em')}`)}<mo>+</mo>` +
            `${paren(`${dbar('im')}<mo>+</mo>${dbar('or')}`)}${paren(`${dbar('tc')}<mo>+</mo>${dbar('im')}`)}` +
            `</mrow><mrow>${dbar('ac')}<mo>+</mo>${dbar('fc')}<mo>+</mo>${dbar('rs')}</mrow></mfrac>`,
        ),
    },
];

/** PPFRO: the foundational form large, then its simplified, moderated, and TSAB-expanded forms. */
const PpfroFigure: React.FC = () => (
    <figure className={styles.figure}>
        <DefinitionLayer defs={PPFRO_DEFS}>
            <div className={`${styles.formula} ${styles.math}`} dangerouslySetInnerHTML={{ __html: PPFRO_MAIN }} />
            <dl className={styles.forms}>
                {PPFRO_FORMS.map(f => (
                    <div key={f.label} className={styles.form}>
                        <dt>
                            <span className={styles.formLabel}>{f.label}</span>
                            <span className={styles.formNote}>{f.note}</span>
                        </dt>
                        <dd className={`${styles.formMath} ${styles.math}`} dangerouslySetInnerHTML={{ __html: f.mathml }} />
                    </div>
                ))}
            </dl>
        </DefinitionLayer>
        <Hint />
    </figure>
);

/* ---------------- MYGO ---------------- */

const Route: React.FC<{ route: MygoRoute }> = ({ route }) => (
    <div className={`${styles.route} ${route.direction === 'Reverse' ? styles.routeReverse : ''}`}>
        <span className={styles.routeName}>
            <em>{route.label}</em> {route.name}
        </span>
        <div className={styles.chain}>
            {route.nodes.map(([layer, cat], i) => (
                <React.Fragment key={cat}>
                    {i > 0 && (
                        <button type="button" className={styles.step} data-def={`${route.key}-s${i - 1}`} aria-label={`${route.nodes[i - 1][0]} to ${layer}`}>
                            →
                        </button>
                    )}
                    <button type="button" className={styles.node} data-def={`${route.key}-n${i}`}>
                        <span className={styles.layer}>{layer}</span>
                        {cat}
                    </button>
                </React.Fragment>
            ))}
        </div>
    </div>
);

/** MYGO: four routes; designers and participants walk the same layers in opposite orders. */
const MygoFigure: React.FC = () => {
    const at = (who: string, direction: string) => MYGO_ROUTES.find(r => r.who === who && r.direction === direction)!;
    return (
        <figure className={styles.figure}>
            <DefinitionLayer defs={MYGO_DEFS} className={styles.scroll}>
                <div className={styles.mygo}>
                    <span />
                    <button type="button" className={styles.axis} data-def="Forward">Forward <span>M → Y → G → O</span></button>
                    <button type="button" className={styles.axis} data-def="Reverse">Reverse <span>O → G → Y → M</span></button>
                    {(['Designer', 'Participant'] as const).map(who => (
                        <React.Fragment key={who}>
                            <button type="button" className={`${styles.axis} ${styles.axisRow}`} data-def={who}>{who}</button>
                            <Route route={at(who, 'Forward')} />
                            <Route route={at(who, 'Reverse')} />
                        </React.Fragment>
                    ))}
                </div>
            </DefinitionLayer>
            <Hint />
        </figure>
    );
};

/* ---------------- Validation ---------------- */

/** Validation: AUC 95% confidence intervals for both constructs on both tasks. */
const ValidationFigure: React.FC = () => (
    <figure className={styles.figure}>
        <table className={styles.table}>
            <thead>
                <tr>
                    <th>Task</th>
                    <th>TSAB (AUC 95% CI)</th>
                    <th>PPFRO (AUC 95% CI)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row">Sentiment polarity</th>
                    <td>0.929 – 0.950</td>
                    <td>0.921 – 0.950</td>
                </tr>
                <tr>
                    <th scope="row">Churn / retention</th>
                    <td>0.642 – 0.717</td>
                    <td>0.644 – 0.696</td>
                </tr>
            </tbody>
        </table>
        <figcaption>
            PPFRO shares 96.3% of TSAB's explained variance; TSAB dimensions are weakly correlated
            (mean |ρ| = 0.21, mean VIF = 2.43).
        </figcaption>
    </figure>
);

const FIGURES: Record<string, React.FC> = {
    tsab: TsabFigure,
    ppfro: PpfroFigure,
    mygo: MygoFigure,
    validation: ValidationFigure,
};

/** The core figure for a paper id, or nothing when the paper has none. */
const PaperFigure: React.FC<{ id: string }> = ({ id }) => {
    const Figure = FIGURES[id];
    return Figure ? <Figure /> : null;
};

export default PaperFigure;
