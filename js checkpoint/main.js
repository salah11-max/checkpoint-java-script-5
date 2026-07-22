function bitwiseAND(n1, n2) {
    return n1 & n2;
}

function bitwiseOR(n1, n2) {
    return n1 | n2;
}

function bitwiseXOR(n1, n2) {
    return n1 ^ n2;
}
//----------------------------------------------------------------
function redundant(str) {
    return function() {
        return str;
    };
}
//----------------------------------------------------------------
function getNotesDistribution(students) {
  const allNotes = students.flatMap(student => student.notes);
  const validNotes = allNotes.filter(note => note >= 1 && note <= 5);
  return validNotes.reduce((acc, note) => {
    acc[note] = (acc[note] || 0) + 1;
    return acc;
  }, {});
}