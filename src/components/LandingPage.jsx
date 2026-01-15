import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ShaderAnimation from './ui/ShaderAnimation';

function LandingPage() {
    return (
        <div className="relative bg-[#0E1220] min-h-screen overflow-hidden">
            {/* Shader Background */}
            <div className="fixed inset-0 z-0">
                <ShaderAnimation />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10">
                {/* Navigation */}
                <nav className="p-6">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-white text-xl font-bold tracking-tight">CodeQuest</span>
                        </div>
                        <Link
                            to="/challenges"
                            className="px-6 py-2 bg-[#7C6CFF] text-white rounded-full hover:bg-[#6b5bf0] transition font-medium text-sm"
                        >
                            Get Started
                        </Link>
                    </div>
                </nav>

                {/* Hero Content */}
                <main className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 py-12">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Main Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-8"
                        >
                            CodeQuest
                        </motion.h1>

                        {/* Tagline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                            className="text-xl md:text-2xl text-[#B3B8C4] mb-12 font-normal max-w-2xl mx-auto leading-relaxed"
                        >
                            Master web development through interactive quests and challenges
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link
                                to="/challenges"
                                className="px-8 py-4 bg-[#7C6CFF] text-white rounded-xl font-semibold text-lg hover:bg-[#6b5bf0] transition-colors duration-300 min-w-[180px]"
                            >
                                Start Your Quest
                            </Link>
                            <Link
                                to="/playground"
                                className="px-8 py-4 bg-transparent text-white border border-[#2d3342] hover:border-[#7C6CFF] rounded-xl font-semibold text-lg transition-all duration-300 min-w-[180px]"
                            >
                                Try Playground
                            </Link>
                        </motion.div>
                    </div>
                </main>

                {/* Features Section */}
                <section className="px-6 py-24 bg-[#0E1220]/50">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8"
                        >
                            {[
                                { icon: '🏆', title: 'Earn XP', desc: 'Complete challenges to level up' },
                                { icon: '🎯', title: 'Interactive', desc: 'Write real code with instant feedback' },
                                { icon: '🗺️', title: 'Quest Map', desc: 'Track your learning journey' },
                            ].map((feature, i) => (
                                <div
                                    key={i}
                                    className="p-8 rounded-2xl bg-[#131728] border border-[#1e2337] hover:border-[#7C6CFF]/30 transition group"
                                >
                                    <span className="text-4xl mb-6 block opacity-80 group-hover:opacity-100 transition-opacity">{feature.icon}</span>
                                    <h3 className="text-white font-semibold text-lg mb-3">{feature.title}</h3>
                                    <p className="text-[#B3B8C4] text-sm leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="p-6 text-center pb-12 border-t border-[#1e2337]">
                    <p className="text-[#B3B8C4]/60 text-sm">
                        Built with ❤️ for learning web development
                    </p>
                </footer>
            </div>
        </div>
    );
}

export default LandingPage;

