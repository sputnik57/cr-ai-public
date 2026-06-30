import Link from 'next/link';

export default function Home() {
    return (
        <div className="min-h-screen bg-white font-sans flex items-center justify-center px-6">
            <div className="max-w-xl text-center space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    ContentResonance.ai — public code sample
                </h1>
                <p className="text-gray-600 leading-relaxed">
                    This repo contains two real landing pages pulled from the production
                    ContentResonance.ai platform, an AI content-intelligence SaaS built
                    full-stack on Next.js, TypeScript, and Supabase. See the README for
                    architecture notes and screenshots of the parts of the app not
                    included here (research dashboard, AI pipeline, billing).
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <Link
                        href="/landing/practitioners"
                        className="inline-block bg-brand-red text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-brand-red/90 transition-colors"
                    >
                        Practitioners landing page →
                    </Link>
                    <Link
                        href="/landing/realtors"
                        className="inline-block border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors"
                    >
                        Realtors landing page →
                    </Link>
                </div>
            </div>
        </div>
    );
}
