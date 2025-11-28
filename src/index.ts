export const PascalCase = (input:string)=> {
  return input
    .replace(/[_\-\s]+/g, ' ')          
    .trim()                              
    .split(' ')                          
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}
