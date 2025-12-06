import React, { useState, useEffect, useCallback } from 'react';
import { Blockchain, Block } from '../../lib/blockchain';
import { BlockComponent } from './BlockComponent';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChainView = () => {
    const [blockchain] = useState<Blockchain>(new Blockchain());
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [newBlockData, setNewBlockData] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [validity, setValidity] = useState<boolean[]>([]);

    const updateValidity = useCallback(async () => {
        const newValidity = [];
        for (let i = 0; i < blockchain.chain.length; i++) {
            const currentBlock = blockchain.chain[i];
            const isHashValid = currentBlock.hash === await currentBlock.calculateHash();
            const isPrevHashValid = i === 0 || currentBlock.previousHash === blockchain.chain[i - 1].hash;
            newValidity.push(isHashValid && isPrevHashValid);
        }
        setValidity(newValidity);
    }, [blockchain]);

    useEffect(() => {
        const init = async () => {
            if (blockchain.chain.length === 0) {
                await blockchain.initialize();
            }
            setBlocks([...blockchain.chain]);
            await updateValidity();
        };
        init();
    }, [blockchain, updateValidity]);

    useEffect(() => {
        updateValidity();
    }, [blocks, updateValidity]);

    const handleAddBlock = async () => {
        if (!newBlockData) return;
        setIsAdding(true);

        const newBlock = new Block(
            blocks.length,
            Date.now(),
            newBlockData
        );

        await blockchain.addBlock(newBlock);
        setBlocks([...blockchain.chain]);
        setNewBlockData('');
        setIsAdding(false);
    };

    const handleUpdateBlock = async (index: number, data: string) => {
        const newBlocks = [...blocks];
        newBlocks[index].data = data;
        // When data changes, hash becomes invalid until re-mined
        setBlocks(newBlocks);
    };

    const handleMineBlock = async (index: number) => {
        const block = blocks[index];
        // Reset nonce and re-mine
        block.nonce = 0;
        if (index > 0) {
            block.previousHash = blocks[index - 1].hash;
        }
        await block.mineBlock(blockchain.difficulty);

        setBlocks([...blocks]);
        await updateValidity();
    };

    return (
        <div className="flex flex-col items-center w-full max-w-[90vw] mx-auto p-8">
            <div className="flex items-center gap-4 mb-12 w-full max-w-lg">
                <Input
                    placeholder="Enter data for new block..."
                    value={newBlockData}
                    onChange={(e) => setNewBlockData(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddBlock()}
                />
                <Button onClick={handleAddBlock} isLoading={isAdding} disabled={!newBlockData}>
                    <Plus className="w-5 h-5 mr-2" /> Add Block
                </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 w-full pb-12 px-4">
                <AnimatePresence>
                    {blocks.map((block, index) => (
                        <motion.div
                            key={block.index}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative flex items-center"
                        >
                            <BlockComponent
                                block={block}
                                prevBlock={index > 0 ? blocks[index - 1] : undefined}
                                onUpdate={handleUpdateBlock}
                                onMine={handleMineBlock}
                                isValid={validity[index]}
                            />
                            {index < blocks.length - 1 && (
                                <div className="hidden xl:block absolute -right-6 top-1/2 w-4 h-1 bg-white/10 -translate-y-1/2 z-0" />
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};
