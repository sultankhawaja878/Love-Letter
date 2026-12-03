import type { ImageSourcePropType } from 'react-native';
const girlfriendName = 'Kainat';
export type LovePhoto = { id: string; source: ImageSourcePropType; caption: string; rotation: number };
export const APP_CONFIG = {
  girlfriendName, passkey: '1234',
  flags: { rememberUnlock: false, musicEnabled: false },
  musicAsset: null as number | null,
  text: {
    welcomeTitle: `This is for you, ${girlfriendName}`, welcomeEyebrow: 'A little something from my heart', next: 'Next',
    questionTitle: 'Do you love me?', yes: 'Yes', no: 'No',
    teasingLines: ['Nice try, sweetheart.','Are you absolutely sure?','That button has other plans.','My heart knows your answer.','You cannot escape this much love.'],
    title: 'From me to you.', titleSubtitle: 'This is how much I love you.', titleHint: 'Tap anywhere or swipe up',
    poemLines: ['In your smile, I found my peace.','In your love, I found my home.'],
    poemContinue: 'Continue', poemKicker: 'A few words from my heart', poemFooter: 'forever and always',
    passkeyTitle: 'Enter Passkey', passkeyHint: 'A little secret, just between us', passkeyWrong: 'Not quite. Try once more, my love.', clear: 'Clear',
    unlocked: '✓ Unlocked', galleryTitle: 'Little moments', gallerySubtitle: 'A few things I would keep forever.',
    openLetter: 'Open my letter', zoomHint: 'Tap a photo to look closer', photoCloseHint: 'Tap anywhere to close',
    letterTitle: 'A letter, just for you', letterBack: 'Back', letterTapHint: 'Tap the letter to reveal it all', letterEndHint: 'One last thing…',
    closingTitle: 'I will always love you', closingSignature: 'From, your forever', closingEyebrow: 'With all the love in the world', replay: 'Replay',
    muteMusic: 'Mute', unmuteMusic: 'Sound on', digitAccessibilityPrefix: 'Digit'
  },
  poemHighlightWords: ['smile','peace','love','home'],
  letterText: `My dearest ${girlfriendName},

There are a thousand little ways you make my world softer. It is in the way your smile finds me on an ordinary day, in the comfort of your voice, and in the quiet happiness of simply knowing you are there.

You have become my favourite thought, my safest place, and the sweetest part of every tomorrow I imagine. Even the simplest moments feel special when they have you in them.

I may not always find the perfect words, but I hope you never doubt this: I choose you, in every season, in every version of life, and in all the little moments in between.

Thank you for being you. This letter is only a small piece of a love that is much bigger than words.

All my heart,
Your forever person ♥`,
  // Add any .jpg, .jpeg, .png, or .webp image to assets/photos.
  // Metro discovers files automatically at build time; no code or filename edits needed.
  photos: (() => {
    const photoFiles = require.context('../assets/photos', false, /\\.(jpe?g|png|webp)$/i);
    return photoFiles.keys().sort().map((file, index) => ({
      id: file,
      source: photoFiles(file) as ImageSourcePropType,
      caption: 'A little memory',
      rotation: [-3.2, 2.4, -1.8, 3.1, 1.7, -2.6, 2.8, -1.2][index % 8]
    }));
  })() satisfies LovePhoto[],
  roseColors:['#FFF9F4','#F5A6B6','#EA7F87','#E8B8C3','#F6D7D6'],
  palette:{ink:'#8B1E2D',inkSoft:'#A64B58',rose:'#B8324B',roseDeep:'#8B1E2D',peach:'#F8CDBF',cream:'#FFF7EF',blush:'#FCE6E2',paper:'#FFFDF8',marker:'#F6B8C4'}
} as const;
