export interface BirthdayConfig {
  pageTitle: string;
  coverGreeting: string;
  coverCta: string;
  age: string;
  notebookGreeting: string;
  notebookPhoto: {
    src: string;
    alt: string;
    topLabel: string;
    bottomCaption: string;
  };
  envelopeSection: {
    photo: string;
    alt: string;
    message: string;
  };
  tapedSection: {
    photo: string;
    alt: string;
    message: string;
  };
  filmstripPhotos: Array<{
    src: string;
    alt: string;
  }>;
  closingSection: {
    message: string;
    photo: string;
    alt: string;
  };
  cassette: {
    label: string;
    cta: string;
    /** Optional path to an MP3 in /public (e.g. "/music/birthday-song.mp3"). Leave empty to play the built-in music box melody. */
    audioUrl?: string;
    /** Optional link (e.g. Spotify/YouTube playlist) to show beside the player. */
    playlistUrl?: string;
  };
}

export const birthdayConfig: BirthdayConfig = {
  pageTitle: 'Happy Birthday ♡',
  coverGreeting: 'Happy\nBirthday',
  coverCta: 'click me!',
  age: '25',
  notebookGreeting:
    'Happy Birthday Hatun!\nAnother year of being you, and somehow you keep making life a little better just by being in it ♡',
  notebookPhoto: {
    src: '/photos/1.jpeg',
    alt: 'Favorite person portrait',
    topLabel: 'Favorite person',
    bottomCaption: 'I love you!',
  },
  envelopeSection: {
    photo: '/photos/2.jpeg',
    alt: 'Sweet memory in envelope',
    message:
      "Happiest Birthday, Hatun, to my favourite human! Sometimes I wonder how one person can become so important in another person's life. You have become someone I want to share every little thing with, someone whose happiness genuinely matters to me and someone I can't imagine my future without. I may not always express my feelings perfectly, but I hope you never doubt how special you are to me. May Allah always protect your smile and bless you with everything your heart wishes for.",
  },
  tapedSection: {
    photo: '/photos/3.jpeg',
    alt: 'Taped polaroid memory',
    message:
      "whenever I think about our future, I imagine all the little things more than anything else. Our random conversations, long drives, silly arguments, late-night talks and countless moments of laughter. I don't want a perfect life; I just want a peaceful life with you. I want to grow with you, support your dreams and be someone you can always depend on. Today you're my fiancée, and InshaAllah, one day you'll be my wife and my forever person. I can't wait to experience all those beautiful little moments with you. ❤️",
  },
  filmstripPhotos: [
    { src: '/photos/4.jpeg', alt: 'Filmstrip memory 1' },
    { src: '/photos/5.jpeg', alt: 'Filmstrip memory 2' },
    { src: '/photos/6.jpeg', alt: 'Filmstrip memory 3' },
    { src: '/photos/7.jpeg', alt: 'Filmstrip memory 4' },
    { src: '/photos/8.jpeg', alt: 'Filmstrip memory 5' },
  ],
  closingSection: {
    message:
      "I wish I could be beside you today, celebrate your birthday, see your smile and make beautiful memories together. Sometimes distance makes even the happiest occasions feel incomplete. But I believe these days are temporary, and one day we'll laugh about how we celebrated birthdays through screens. I look forward to the time when I can wish you in person, hold your hand and celebrate every special moment beside you. I want to make up for all the birthdays and moments we couldn't celebrate together. InshaAllah, our time will come, and those days will become beautiful memories.",
    photo: '/photos/9.jpeg',
    alt: 'Closing polaroid memory',
  },
  cassette: {
    label: 'for you ♡',
    cta: 'click me!',
    audioUrl: '/audio/birthday-song.mp3',
    playlistUrl: '',
  },
};
