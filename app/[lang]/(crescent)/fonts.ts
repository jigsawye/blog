import { Geist, Geist_Mono } from 'next/font/google';

const geist = Geist({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], weight: '400', variable: '--font-geist-mono' });

/** The font variables of the crescent layout. The 404 page uses them too. */
export const fontVariables = `${geist.variable} ${geistMono.variable}`;
