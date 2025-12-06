import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input = ({ className, label, ...props }: InputProps) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm text-muted font-medium ml-1">{label}</label>}
            <input
                className={cn(
                    "bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-text placeholder:text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all duration-200",
                    className
                )}
                {...props}
            />
        </div>
    );
};
