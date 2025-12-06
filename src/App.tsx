import React from 'react';
import { ChainView } from './components/visualization/ChainView';
import { Particles } from './components/ui/Particles';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-background text-text selection:bg-primary/30">
      <Particles />
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 flex flex-col items-center min-h-screen py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary">
            NEXUS
          </h1>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Interactive Blockchain Visualizer
          </p>
        </motion.div>

        <ChainView />
      </main>
    </div>
  );
}

export default App;
