import React, { Component, Suspense } from 'react';
import { useHoliday } from '../hooks/useHoliday.ts';
import { getLazyHolidayThemeComponent } from '../themes/themeLoader.ts';

interface ErrorBoundaryProps {
  resetKey: string;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Ensures any failed dynamic import or missing theme asset degrades silently
 * without interrupting normal portfolio browsing.
 */
class HolidayThemeErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export const HolidayOverlay: React.FC = () => {
  const { activeHoliday, animationsEnabled } = useHoliday();

  if (!activeHoliday) return null;

  const ActiveThemeComponent = getLazyHolidayThemeComponent(activeHoliday.config.id);

  return (
    <div
      className="holiday-overlay-root"
      aria-hidden="true"
      data-active-holiday={activeHoliday.config.id}
    >
      <div className="holiday-ambient-aura" />
      <HolidayThemeErrorBoundary resetKey={activeHoliday.config.id}>
        <Suspense fallback={null}>
          <ActiveThemeComponent
            holiday={activeHoliday}
            animationsEnabled={animationsEnabled}
          />
        </Suspense>
      </HolidayThemeErrorBoundary>
    </div>
  );
};
