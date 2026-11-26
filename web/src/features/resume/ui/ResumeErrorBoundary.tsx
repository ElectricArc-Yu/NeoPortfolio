import React, { Component, type ReactNode } from 'react';
import ResumeErrorFallback from './ResumeErrorFallback';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: React.ErrorInfo | null;
}

export default class ResumeErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
            errorInfo: null
        };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('Resume Error Boundary caught an error:', error);
        console.error('Error Info:', errorInfo);

        this.setState({
            error,
            errorInfo
        });

        // Log to external service if available
        const globalWindow = globalThis as typeof globalThis & { gtag?: (...args: unknown[]) => void };
        if (globalWindow.gtag) {
            globalWindow.gtag('event', 'exception', {
                description: error.toString(),
                fatal: false
            });
        }
    }

    handleRetry = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return <ResumeErrorFallback error={this.state.error} errorInfo={this.state.errorInfo} onRetry={this.handleRetry} />;
        }

        return this.props.children;
    }
}