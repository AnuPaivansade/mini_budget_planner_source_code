interface Expense {
    id?: number;
    title: string;
    amount: number;
    category: string;
    imageUri?: string;
    date: string;
};

interface Budget {
    id?: number;
    month: string;
    category: string;
    amount: number;
}
