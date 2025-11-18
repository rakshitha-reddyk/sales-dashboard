import Link from 'next/link';
import { Button } from '@/components/atoms/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Sales Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-700 mb-4 max-w-2xl mx-auto">
            Track, analyze, and visualize your sales data with interactive charts and real-time analytics.
            Built with Next.js 15, TypeScript, and Tailwind CSS.
          </p>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            View sales data for 2024, 2023, and 2022 with customizable filters and multiple chart types.
          </p>

          <Link href="/dashboard">
            <Button variant="primary" size="lg" className="mb-12">
              Open Dashboard
            </Button>
          </Link>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3"> Interactive Charts</h2>
              <p className="text-gray-600">
                Switch between bar, line, and pie charts to visualize your sales data in different ways.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3"> Custom Filters</h2>
              <p className="text-gray-600">
                Set custom sales thresholds to filter and analyze specific data ranges.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3"> Analytics</h2>
              <p className="text-gray-600">
                Get real-time statistics including total sales, revenue, and averages.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
