const isNumber = require('is-number');
if (!isNumber('7') || isNumber('seven')) throw new Error('is-number is wrong');
console.log(`passed on Node ${process.versions.node.split('.')[0]} in ${process.env.NODE_ENV}`);
