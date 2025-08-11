const CATEGORY_CONFIG = {
    'zakupy codzienne': { start: 'A', end: 'D', type: 'expense' },
    'auta':               { start: 'E', end: 'H', type: 'expense' },
    'dom':                { start: 'I', end: 'L', type: 'expense' },
    'wyjścia i szama do domu': { start: 'M', end: 'P', type: 'expense' },
    'subkonta':           { start: 'Q', end: 'T', type: 'expense' },
    'prezenty':           { start: 'U', end: 'X', type: 'expense' },
    'pies':               { start: 'Y', end: 'AB', type: 'expense' },
    'wpływy':             { start: 'AC', end: 'AF', type: 'income' }
};

module.exports = { CATEGORY_CONFIG };