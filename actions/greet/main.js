const fs = require('fs');
const who = process.env['INPUT_WHO_TO_GREET'];
const mode = process.env['INPUT_MODE'];
const append = (name, line) => fs.appendFileSync(process.env[name], line + '\n');
console.log(`main: hello ${who} (${mode})`);
append('GITHUB_OUTPUT', `greeting=hello ${who}`);
append('GITHUB_ENV', `FROM_ACTION=set by the action`);
append('GITHUB_STATE', `started=${who}`);
if (mode === 'fail') process.exitCode = 3;
