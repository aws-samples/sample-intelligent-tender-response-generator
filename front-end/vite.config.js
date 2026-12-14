import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The CDK WebAppPattern construct injects the backend wiring into the Amplify
// build as REACT_APP_* environment variables. envPrefix keeps that contract, so
// the infra does not change: the app reads them as import.meta.env.REACT_APP_*.
export default defineConfig({
    plugins: [react()],
    envPrefix: 'REACT_APP_',
    server: {
        // localhost:3000 is the allowed Cognito callback URL, so never fall
        // back to another port.
        port: 3000,
        strictPort: true,
        open: true,
    },
    preview: {
        port: 3000,
        strictPort: true,
    },
    build: {
        // Same output folder as Create React App, so existing Amplify apps
        // that auto-detected "build" keep working.
        outDir: 'build',
        sourcemap: false,
        // Cloudscape makes the main bundle ~1.1 MB (~325 kB gzip), the same
        // size the Create React App build had. Raise the limit so the build
        // log only warns about real regressions.
        chunkSizeWarningLimit: 1500,
    },
});
