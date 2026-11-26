import React from 'react';
import { useRemoteText } from '@/shared/hooks/useRemoteText';
import CodeBlock from './CodeBlock';

interface CodeLoaderProps {
    src: string;
    language?: string;
    customStyle?: React.CSSProperties;
    className?: string;
}

const ERROR_STYLE: React.CSSProperties = {
    color: '#ff4d4f', padding: '1rem', border: '1px solid #ff4d4f', borderRadius: '4px', margin: '1rem 0',
};

/** Fetches a source file and renders it highlighted. Language defaults to the file extension. */
const CodeLoader: React.FC<CodeLoaderProps> = ({ src, language, customStyle, className }) => {
    const state = useRemoteText(src);

    if (state.status === 'error') return <div style={ERROR_STYLE}>Error: {state.error}</div>;

    return (
        <CodeBlock
            code={state.status === 'ready' ? state.text : 'Loading code...'}
            language={language || src.split('.').pop() || 'text'}
            customStyle={customStyle}
            className={className}
        />
    );
};

export default CodeLoader;
