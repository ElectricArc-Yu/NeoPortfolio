import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const BASE_STYLE: React.CSSProperties = {
    margin: '1.5rem 0',
    borderRadius: '8px',
    fontSize: '0.9rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
};

const CODE_TAG_PROPS = { style: { whiteSpace: 'pre-wrap', wordBreak: 'break-all' } } as const;

interface CodeBlockProps {
    code: string;
    language: string;
    customStyle?: React.CSSProperties;
    className?: string;
}

/** The one place that defines how highlighted code looks. */
const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, customStyle, className }) => (
    <SyntaxHighlighter
        style={vscDarkPlus}
        language={language}
        PreTag="div"
        className={className}
        customStyle={{ ...BASE_STYLE, ...customStyle }}
        codeTagProps={CODE_TAG_PROPS}
    >
        {code}
    </SyntaxHighlighter>
);

export default CodeBlock;
