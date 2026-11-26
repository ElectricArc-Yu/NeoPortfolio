import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import type { RoleTag } from '../model/timeline';
import type { RoleView, TimelineRowView } from '../model/useResumeView';
import styles from '../Resume.module.css';

const ROLE_TAG_CLASS: Record<Exclude<RoleTag, null>, string> = {
    designer: styles.roleTagDesigner,
    programmer: styles.roleTagProgrammer,
    creator: styles.roleTagCreator,
};

const RoleTags: React.FC<{ roles: RoleView[] }> = ({ roles }) => (
    <div className={styles.projectRolesTimeline}>
        {roles.map(role => (
            <span key={role.name} className={`${styles.roleTagTimeline} ${role.tag ? ROLE_TAG_CLASS[role.tag] : ''}`}>{role.name}</span>
        ))}
    </div>
);

interface TimelineRowProps {
    row: TimelineRowView;
    collectionLabel: string;
}

const TimelineRowContent: React.FC<TimelineRowProps> = ({ row, collectionLabel }) => (
    <div className={styles.projectRowContent}>
        <div className={styles.projectMainInfo}>
            {/* Collections get a stack marker; other rows keep the same slot so dates line up. */}
            <span className={styles.rowMarker} aria-hidden="true">
                {row.kind === 'group' && <Layers size={15} />}
            </span>
            <span className={styles.projectDate}>
                {row.startDate} {row.endLabel ? `- ${row.endLabel}` : ''}
            </span>
            <span className={styles.projectTitleTimeline}>{row.title}</span>
            <div className={styles.projectTypeBadges}>
                {row.kind === 'group' && <span className={styles.collectionBadge}>{collectionLabel}</span>}
                <span className={styles.projectTypeTimeline}>{row.typeLabel}</span>
            </div>
        </div>
        <RoleTags roles={row.roles} />
    </div>
);

/** A project links to its page (old work has none); a collection opens its modal. */
const TimelineRow: React.FC<TimelineRowProps> = (props) =>
    props.row.kind === 'group' ? (
        <div className={`${styles.projectRow} ${styles.groupRow}`} onClick={props.row.onOpen}>
            <TimelineRowContent {...props} />
        </div>
    ) : props.row.linked ? (
        <Link to={`/project/${props.row.id}`} className={styles.projectRow}>
            <TimelineRowContent {...props} />
        </Link>
    ) : (
        <div className={styles.projectRow}>
            <TimelineRowContent {...props} />
        </div>
    );

export default TimelineRow;
