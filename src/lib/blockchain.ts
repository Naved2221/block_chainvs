import { sha256 } from './crypto';

export interface BlockData {
    index: number;
    timestamp: number;
    data: string;
    previousHash: string;
    hash: string;
    nonce: number;
}

export class Block {
    public index: number;
    public timestamp: number;
    public data: string;
    public previousHash: string;
    public hash: string;
    public nonce: number;

    constructor(index: number, timestamp: number, data: string, previousHash: string = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = '';
        this.nonce = 0;
    }

    async calculateHash(): Promise<string> {
        return sha256(
            this.index +
            this.previousHash +
            this.timestamp +
            JSON.stringify(this.data) +
            this.nonce
        );
    }

    async mineBlock(difficulty: number) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = await this.calculateHash();
        }
    }
}

export class Blockchain {
    public chain: Block[];
    public difficulty: number;

    constructor() {
        this.chain = [];
        this.difficulty = 2; // Start with low difficulty for demo
    }

    async initialize() {
        const genesisBlock = new Block(0, Date.now(), "Genesis Block", "0");
        await genesisBlock.mineBlock(this.difficulty);
        this.chain = [genesisBlock];
    }

    getLatestBlock(): Block {
        return this.chain[this.chain.length - 1];
    }

    async addBlock(newBlock: Block) {
        newBlock.previousHash = this.getLatestBlock().hash;
        await newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }

    async isChainValid(): Promise<boolean> {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.hash !== await currentBlock.calculateHash()) {
                return false;
            }

            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}
