var config = {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                cyber: {
                    950: '#050816',
                    900: '#08101F',
                    800: '#0D1628',
                    700: '#111C33',
                    600: '#20304D',
                    500: '#4DA3FF',
                    400: '#3DDCFF',
                    300: '#9ED4FF',
                    border: '#20304D',
                    panel: '#0D1628',
                    panel2: '#111C33',
                    text: '#EAF0FF',
                    blue: '#4DA3FF',
                    glow: '#2D7DFF',
                    green: '#2ED47A',
                    amber: '#FFB547',
                    danger: '#FF5D5D',
                    cyan: '#3DDCFF',
                    success: '#2ED47A',
                    warning: '#FFB547',
                    muted: '#9DA9C8',
                },
            },
            boxShadow: {
                glass: '0 20px 60px rgba(0,0,0,0.45)',
                glow: '0 0 0 1px rgba(77,163,255,0.16), 0 20px 60px rgba(0,0,0,0.45)',
                panel: '0 18px 45px rgba(0,0,0,0.28)',
            },
            backgroundImage: {
                'cyber-grid': 'radial-gradient(circle at 20% 20%, rgba(77,163,255,0.14), transparent 24%), radial-gradient(circle at 80% 0%, rgba(61,220,255,0.12), transparent 28%), linear-gradient(180deg, rgba(8,16,31,0.96), rgba(5,8,22,1))',
                'cyber-aurora': 'radial-gradient(circle at top, rgba(77,163,255,0.18), transparent 42%), radial-gradient(circle at 80% 20%, rgba(46,212,122,0.12), transparent 35%), radial-gradient(circle at 20% 80%, rgba(255,181,71,0.12), transparent 35%)',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                display: ['Space Grotesk', 'Inter', 'ui-sans-serif', 'system-ui'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-6px)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.7' },
                    '50%': { opacity: '1' },
                },
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                pulseGlow: 'pulseGlow 3s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
export default config;
