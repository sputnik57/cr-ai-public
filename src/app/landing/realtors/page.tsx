import Link from 'next/link';

export default function RealtorsLandingPage() {
    return (
        <div className="min-h-screen bg-white font-sans">

            {/* Minimal header */}
            <header className="border-b-4 border-brand-red bg-white">
                <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
                    <span className="text-base font-semibold text-gray-900 tracking-tight">
                        te<strong className="text-brand-red">K</strong>noculture
                    </span>
                    <a href="https://contentresonance.ai/login" className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
                        Log in
                    </a>
                </div>
            </header>

            {/* Hero */}
            <section className="max-w-2xl mx-auto px-6 pt-20 pb-12 space-y-6 text-center">
                <h1 className="text-4xl font-bold text-gray-900 leading-tight tracking-tight">
                    They didn't go with someone else because they found better.<br />
                    <span className="text-brand-red">They went with someone else because they forgot you.</span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                    You close a deal. You get busy. You go quiet for a few weeks.
                    And somewhere in that silence, a past client lists with another agent —
                    not because they stopped trusting you, but because you stopped being visible.
                </p>
            </section>

            {/* The specific / exemplar */}
            <section className="max-w-2xl mx-auto px-6 pb-12">
                <div className="border-l-4 border-brand-red pl-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed italic">
                        "I helped these people buy their house four years ago.
                        When I ran into them, they said: 'Oh, we didn't know you were still doing real estate.'
                        My silence cost me thousands in repeat business."
                    </p>
                    <p className="text-gray-600 text-sm">— r/realestate, 2025</p>
                </div>
            </section>

            {/* The reframe */}
            <section className="max-w-2xl mx-auto px-6 pb-12 space-y-4">
                <p className="text-gray-700 leading-relaxed">
                    Your next deal isn't hiding in a viral post or a cold follower.
                    It's in your sphere — people who already know you, already trust you,
                    already bought from you once. They just need to know you're still there.
                </p>
                <p className="text-gray-700 leading-relaxed">
                    Staying present in their feed isn't about being clever.
                    It's about sounding like yourself, consistently, in a way that reminds them
                    who you are and why they chose you the first time.
                    That's what this system is built to do.
                </p>
            </section>

            {/* CTA */}
            <section className="max-w-2xl mx-auto px-6 pb-24">
                <div className="bg-brand-blush border border-brand-dusty-rose/50 rounded-xl p-8 space-y-4 text-center">
                    <p className="text-gray-900 font-semibold text-lg">
                        See what consistent, specific content looks like for your clients.
                    </p>
                    <p className="text-sm text-gray-600">3 questions + your email. No account required.</p>
                    <a
                        href="https://contentresonance.ai/try/audience-realtor"
                        className="inline-block bg-brand-red text-white px-10 py-3 rounded-lg font-medium hover:bg-brand-red/90 transition-colors"
                    >
                        See my audience profile →
                    </a>
                    <p className="text-xs text-gray-600 pt-1">
                        Already have an account?{' '}
                        <a href="https://contentresonance.ai/login" className="underline hover:text-gray-600 transition-colors">
                            Log in
                        </a>
                    </p>
                </div>
            </section>

            <footer className="border-t border-gray-100 mt-4 py-8 text-center text-xs text-gray-600 space-y-2">
                <p className="space-x-4">
                    <a href="https://contentresonance.ai/legal/terms" className="hover:text-gray-600 transition-colors">Terms of Service</a>
                    <span>·</span>
                    <a href="https://contentresonance.ai/legal/privacy" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
                    <span>·</span>
                    <span>te<strong className="text-brand-red">K</strong>noculture</span>
                </p>
                <p>
                    <Link href="/" className="hover:text-gray-900 transition-colors underline">
                        ← Back to code sample overview
                    </Link>
                </p>
            </footer>
        </div>
    );
}
