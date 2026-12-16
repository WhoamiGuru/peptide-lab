// Однобуквенные коды аминокислот (по трёхбуквенным названиям из данных)
export const oneLetterCode = {
    Ala: 'A', Arg: 'R', Asn: 'N', Asp: 'D', Cys: 'C', Gln: 'Q', Glu: 'E', Gly: 'G', His: 'H', Ile: 'I',
    Leu: 'L', Lys: 'K', Met: 'M', Phe: 'F', Pro: 'P', Ser: 'S', Thr: 'T', Trp: 'W', Tyr: 'Y', Val: 'V'
};

// ['Gly', 'Pro', 'Pro'] -> 'GPP'
export function toOneLetter(aminoAcids) {
    return aminoAcids.map((name) => oneLetterCode[name] || '?').join('');
}
