import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}

export const Card = ({ children, className, glow = false, ...props }: CardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "bg-surface/50 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl",
                glow && "shadow-[0_0_20px_rgba(6,182,212,0.15)] border-primary/30",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};
