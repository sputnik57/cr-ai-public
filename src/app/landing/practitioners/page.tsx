import Link from 'next/link';

export default function LandingPage() {
    const PRACTITIONERS = [
        'Therapists', 'Life coaches', 'Realtors', 'Consultants',
        'Faith leaders', 'Academics', 'Wellness practitioners',
    ];

    const HOW_IT_WORKS = [
        { step: '01', title: 'Describe your audience', desc: 'Answer a few questions. Get a resonance profile — how they speak, what they trust, what they need.' },
        { step: '02', title: 'Brief your message', desc: "What you want to say, who you're saying it to, which platforms, which format." },
        { step: '03', title: 'Generate copy', desc: 'AI writes platform-specific posts in your voice — built from the audience profile, not a generic template.' },
        { step: '04', title: 'Review and post', desc: 'Edit, approve, generate images, and publish directly or schedule for later.' },
    ];

    return (
        <div className="min-h-screen bg-white font-sans">

            {/* Header */}
            <header className="border-b-4 border-brand-red bg-white sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900 tracking-tight">
                        te<strong className="text-brand-red">K</strong>noculture
                    </span>
                    <div className="flex items-center gap-4">
                        <a href="https://contentresonance.ai/try/audience" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:inline">
                            Try demo
                        </a>
                        <a
                            href="https://contentresonance.ai/login"
                            className="text-sm bg-brand-red text-white px-4 py-1.5 rounded-lg font-medium hover:bg-brand-red/90 transition-colors"
                        >
                            Log in
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="bg-gradient-to-b from-white via-brand-blush/30 to-white py-24 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-7">
                    <h1 className="text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                        Content that sounds like you.<br />
                        <span className="text-brand-red">Built for who you're talking to.</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Most AI tools write generic posts. This one starts by understanding your
                        audience — who they are, what they trust, and how they speak.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                        <a
                            href="https://contentresonance.ai/try/audience"
                            className="inline-block bg-brand-red text-white px-8 py-3 rounded-lg font-medium text-base hover:bg-brand-red/90 transition-colors"
                        >
                            Try the audience demo →
                        </a>
                        <a
                            href="https://contentresonance.ai/login"
                            className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium text-base hover:bg-gray-50 transition-colors"
                        >
                            Sign up free
                        </a>
                    </div>
                    <p className="text-sm text-gray-600">No credit card required · 15 posts included</p>
                </div>
            </section>

            {/* Audience profile feature */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-14 items-center">
                        <div className="space-y-5">
                            <p className="text-xs font-semibold text-brand-red uppercase tracking-widest">The difference</p>
                            <h2 className="text-3xl font-bold text-gray-900 leading-snug">
                                The understanding is the product. Not the post.
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                Before generating a single word, the system builds a cultural profile of
                                your audience — their communication patterns, trust signals, core needs,
                                and the language they use to describe their own struggles.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Copy written from that profile doesn't just sound better. It lands with
                                the specific people it was written for.
                            </p>
                            <a href="https://contentresonance.ai/try/audience" className="inline-block text-brand-red text-sm font-medium hover:underline">
                                See what a profile looks like →
                            </a>
                        </div>

                        {/* Sample profile cards */}
                        <div className="space-y-3">
                            <div className="bg-brand-blush border border-brand-dusty-rose/40 rounded-xl p-5">
                                <p className="text-xs font-medium text-brand-mauve uppercase tracking-wide mb-2">Core need</p>
                                <p className="text-gray-800 text-sm leading-relaxed">
                                    To feel recognized as a whole person — not reduced to a diagnosis or a demographic — while still being understood deeply.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-1.5">
                                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">What builds trust</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">Shared lived experience, cultural humility, and specific understanding of their community's context.</p>
                                </div>
                                <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-1.5">
                                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Content that lands</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">Stories that normalize the journey, practical tools framed as empowerment — not advice.</p>
                                </div>
                                <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-1.5">
                                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">How they communicate</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">Personal narrative, direct emotional language, and community-specific references over clinical terms.</p>
                                </div>
                                <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-1.5">
                                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Content to avoid</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">Language that pathologizes struggle, unsolicited advice, or content that centers the practitioner over the client.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-20 px-6 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12 space-y-3">
                        <h2 className="text-3xl font-bold text-gray-900">From audience to published post</h2>
                        <p className="text-gray-600">Four steps. One session. A week of content.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {HOW_IT_WORKS.map(({ step, title, desc }) => (
                            <div key={step} className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
                                <span className="text-2xl font-mono font-bold text-brand-red/30">{step}</span>
                                <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
                                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Who it's for */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900">Built for practitioners, not marketers</h2>
                    <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        Therapists, coaches, realtors, consultants — practitioners who work closely with
                        specific communities. Your work isn't marketing. The tool understands that.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                        {PRACTITIONERS.map(p => (
                            <span key={p} className="px-3 py-1 rounded-full bg-brand-blush text-sm text-gray-700 border border-brand-dusty-rose/40">
                                {p}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Try demos */}
            <section className="py-20 px-6 bg-brand-blush/30">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10 space-y-2">
                        <h2 className="text-2xl font-bold text-gray-900">Try it before signing up</h2>
                        <p className="text-gray-600">Two free demos — just your email, no account needed.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl border border-gray-200 p-7 space-y-4">
                            <div>
                                <p className="text-xs font-semibold text-brand-red uppercase tracking-widest mb-1">Audience Intelligence</p>
                                <h3 className="text-lg font-semibold text-gray-900">Build an audience profile</h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Answer 7 questions about your clients. Get a structured cultural profile —
                                their core need, trust signals, communication patterns, and what content will resonate.
                            </p>
                            <a
                                href="https://contentresonance.ai/try/audience"
                                className="block text-center bg-brand-red text-white py-2.5 rounded-lg text-sm font-medium hover:bg-brand-red/90 transition-colors"
                            >
                                Try audience profile →
                            </a>
                        </div>
                        <div className="bg-white rounded-xl border border-gray-200 p-7 space-y-4">
                            <div>
                                <p className="text-xs font-semibold text-brand-mauve uppercase tracking-widest mb-1">Voice Analysis</p>
                                <h3 className="text-lg font-semibold text-gray-900">Discover your brand voice</h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Paste samples of your writing. Get a voice profile — descriptors, tone guidelines,
                                words to avoid, and sample captions written in your actual style.
                            </p>
                            <a
                                href="https://contentresonance.ai/try/voice"
                                className="block text-center border border-gray-300 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                            >
                                Try voice analysis →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sign up CTA */}
            <section className="py-24 px-6 bg-white border-t border-gray-100">
                <div className="max-w-xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900">Ready to start?</h2>
                    <p className="text-gray-600">Free plan includes 15 posts. No credit card required.</p>
                    <a
                        href="https://contentresonance.ai/login"
                        className="inline-block bg-brand-red text-white px-10 py-3 rounded-lg text-base font-medium hover:bg-brand-red/90 transition-colors"
                    >
                        Create your free account
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-100 py-8 text-center text-xs text-gray-600 space-y-2">
                <p>te<strong className="text-brand-red">K</strong>noculture — content that sounds like you, built for who you're talking to.</p>
                <p>
                    <Link href="/" className="hover:text-gray-900 transition-colors underline">
                        ← Back to code sample overview
                    </Link>
                </p>
            </footer>
        </div>
    );
}
