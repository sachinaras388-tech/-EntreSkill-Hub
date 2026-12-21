const { spawn } = require('node:child_process');
const path = require('node:path');

const services = [
    { name: 'backend', directory: 'backend' },
    { name: 'frontend', directory: 'frontend' }
];
const children = new Map();
let stopping = false;

function stop(code = 0) {
    if (stopping) return;
    stopping = true;
    for (const child of children.values()) {
        if (!child.pid) continue;
        if (process.platform === 'win32') {
            spawn('taskkill.exe', ['/pid', String(child.pid), '/t', '/f'], {
                stdio: 'ignore',
                windowsHide: true
            });
        } else {
            child.kill('SIGTERM');
        }
    }
    process.exitCode = code;
}

for (const service of services) {
    const windows = process.platform === 'win32';
    const child = spawn(
        windows ? (process.env.ComSpec || 'cmd.exe') : 'npm',
        windows ? ['/d', '/s', '/c', 'npm.cmd run dev'] : ['run', 'dev'],
        {
            cwd: path.resolve(__dirname, '..', service.directory),
            stdio: 'inherit',
            windowsHide: true
        }
    );

    children.set(service.name, child);
    child.on('error', (error) => {
        console.error(`[${service.name}] ${error.message}`);
        stop(1);
    });
    child.on('exit', (code) => {
        if (!stopping) {
            console.error(`[${service.name}] stopped with exit code ${code}`);
            stop(code || 1);
        }
    });
}

process.once('SIGINT', () => stop(0));
process.once('SIGTERM', () => stop(0));
