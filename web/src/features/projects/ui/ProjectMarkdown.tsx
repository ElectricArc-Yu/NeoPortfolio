import React, { useMemo } from 'react';
import ReactMarkdown, { type Components, type ExtraProps } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import CodeBlock from '@/shared/ui/CodeBlock';
import CodeLoader from '@/shared/ui/CodeLoader';
import styles from '../ProjectDetail.module.css';

const INLINE_CODE_STYLE: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '0.2rem 0.4rem',
    borderRadius: '4px',
    fontSize: '0.9em',
    fontFamily: 'monospace',
};

const IMAGE_STYLE: React.CSSProperties = { cursor: 'zoom-in', maxWidth: '100%', borderRadius: '4px' };

/** Attributes of the raw-HTML `<code-loader src="..." language="...">` tag used in descriptions. */
interface CodeLoaderTagProps extends ExtraProps {
    src?: string;
    language?: string;
}

/** react-markdown passes the hast `node`; it must not reach the DOM element. */
function withoutNode<P extends ExtraProps>(props: P): Omit<P, 'node'> {
    const rest = { ...props };
    delete rest.node;
    return rest;
}

type MarkdownComponents = Components & { 'code-loader': React.ComponentType<CodeLoaderTagProps> };

/** Fenced code with a language is highlighted; anything else renders as inline code. */
const MarkdownCode: React.FC<React.ComponentProps<'code'> & ExtraProps> = (markdownProps) => {
    const { className, children, ...props } = withoutNode(markdownProps);
    const match = /language-(\w+)/.exec(className || '');
    if (match) return <CodeBlock code={String(children).replace(/\n$/, '')} language={match[1]} />;
    return (
        <code className={className} {...props} style={INLINE_CODE_STYLE}>
            {children}
        </code>
    );
};

const MarkdownCodeLoader: React.FC<CodeLoaderTagProps> = ({ src, language }) => (
    <CodeLoader src={src ?? ''} language={language} />
);

interface ProjectMarkdownProps {
    content: string;
    onImageClick: (src: string) => void;
}

/** Project description: markdown with raw HTML, highlighted code, `<code-loader>` and zoomable images. */
const ProjectMarkdown: React.FC<ProjectMarkdownProps> = ({ content, onImageClick }) => {
    const components = useMemo<MarkdownComponents>(() => ({
        code: MarkdownCode,
        'code-loader': MarkdownCodeLoader,
        img: (imgProps) => {
            const props = withoutNode(imgProps);
            return (
                <img
                    {...props}
                    onClick={() => { if (typeof props.src === 'string') onImageClick(props.src); }}
                    style={IMAGE_STYLE}
                />
            );
        },
    }), [onImageClick]);

    return (
        <div className={styles.markdown}>
            <ReactMarkdown rehypePlugins={[rehypeRaw]} components={components}>
                {content}
            </ReactMarkdown>
        </div>
    );
};

export default ProjectMarkdown;
