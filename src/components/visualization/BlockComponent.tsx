import React, { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Block } from '../../lib/blockchain';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface BlockComponentProps {
    block: Block;
    prevBlock?: Block;
    onUpdate: (index: number, data: string) => void;
    onMine: (index: number) => void;
    isValid: boolean;
}

export const BlockComponent = ({ block, prevBlock, onUpdate, onMine, isValid }: BlockComponentProps) => {
    const [data, setData] = useState(block.data);
    const [isMining, setIsMining] = useState(false);

    useEffect(() => {
        setData(block.data);
    }, [block.data]);

    const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newData = e.target.value;
        setData(newData);
        onUpdate(block.index, newData);
    };

    const handleMine = async () => {
        setIsMining(true);
        // Simulate mining delay for visual effect
        await new Promise(resolve => setTimeout(resolve, 500));
        await onMine(block.index);
        setIsMining(false);
    };

    return (
        <Card className={cn(
            "w-80 flex-shrink-0 transition-colors duration-300",
            isValid ? "border-primary/30" : "border-red-500/50 bg-red-500/10"
        )}>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">Block #{block.index}</h3>
                <div className="text-xs text-muted font-mono">{new Date(block.timestamp).toLocaleTimeString()}</div>
            </div>

            <div className="space-y-3">
                <div className="space-y-1">
                    <label className="text-xs text-muted uppercase tracking-wider">Data</label>
                    <Input
                        value={data}
                        onChange={handleDataChange}
                        className={cn(
                            "font-mono text-sm",
                            !isValid && "border-red-500/30 focus:border-red-500/50 focus:ring-red-500/20"
                        )}
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-muted uppercase tracking-wider">Previous Hash</label>
                    <div className="text-[10px] font-mono text-muted break-all bg-black/20 p-2 rounded border border-white/5">
                        {block.previousHash || "0"}
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-muted uppercase tracking-wider">Hash</label>
                    <div className={cn(
                        "text-[10px] font-mono break-all bg-black/20 p-2 rounded border border-white/5 transition-colors",
                        isValid ? "text-primary" : "text-red-400"
                    )}>
                        {block.hash}
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-muted uppercase tracking-wider">Nonce</label>
                    <div className="font-mono text-sm text-white">{block.nonce}</div>
                </div>

                <div className="pt-2">
                    <Button
                        onClick={handleMine}
                        isLoading={isMining}
                        variant={isValid ? "primary" : "danger"}
                        className="w-full"
                    >
                        {isValid ? (
                            <>
                                <RefreshCw className="w-4 h-4 mr-2" /> Re-Mine
                            </>
                        ) : (
                            <>
                                <AlertTriangle className="w-4 h-4 mr-2" /> Fix Block
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {!isValid && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 text-xs text-red-400 flex items-center justify-center gap-1"
                >
                    <AlertTriangle className="w-3 h-3" /> Invalid Hash
                </motion.div>
            )}
        </Card>
    );
};
