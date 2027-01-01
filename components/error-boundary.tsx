"use client";

import React from "react";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent
            error={this.state.error}
            resetError={this.resetError}
          />
        );
      }

      return (
        <DefaultErrorFallback
          error={this.state.error}
          resetError={this.resetError}
        />
      );
    }

    return this.props.children;
  }
}

const DefaultErrorFallback: React.FC<{
  error?: Error;
  resetError: () => void;
}> = ({ error, resetError }) => (
  <div className="flex px-[var(--gutter)] min-h-screen flex-col items-start justify-center gap-6">
    <h1 className="text-4xl font-bold">This page didn’t load</h1>
    <p className="max-w-prose text-muted-foreground">
      Something broke while showing it. Try again, or go back to the home page.
    </p>
    {process.env.NODE_ENV === "development" && error && (
      <pre className="max-w-full overflow-auto text-sm">{error.stack}</pre>
    )}
    <div className="buttons">
      <Button size="lg" onClick={resetError}>
        Try again
      </Button>
      <Button asChild size="lg" variant="outline">
        <a href="/">Go to the home page</a>
      </Button>
    </div>
  </div>
);

export default ErrorBoundary;
