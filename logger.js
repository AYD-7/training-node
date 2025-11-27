const currentDate = () => {
    return new Date().toTimeString();
};

console.log(currentDate());

const currentYear = () => {
    return new Date ().getFullYear();
    
}
console.log(currentYear());

module.exports = {
    currentDate,
    currentYear,
}




