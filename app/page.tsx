import KeycapGenerator from '@/components/KeycapGenerator';
import ErrorBoundary from '@/components/ErrorBoundary';

export default function Home() {
  return (
    <ErrorBoundary>
      <main>
        <KeycapGenerator />
      </main>
    </ErrorBoundary>
  );
}
