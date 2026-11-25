export class Review {
  text: string;
  stars: number;
  date: Date;
  author: string;
  url: string;
  highlights: string[];

  constructor(
    text: string,
    stars: number,
    date: string,
    author: string,
    url: string,
    highlights: string[] = [],
  ) {
    this.text = text;
    this.stars = stars;
    this.date = new Date(date);
    this.author = author;
    this.url = url;
    this.highlights = highlights;
  }
}

// Selected five-star Google Play reviews, retrieved on 2026-11-25 (en, US).
// Quotes are unedited; each permalink identifies the original public review.
export const reviews: Review[] = [
  new Review(
    "Flawless and trustworthy. Works perfectly on my Samsung, easy to use, and backups are flexible and encrypted.",
    5,
    "2026-11-21T07:43:56.780Z",
    "Kari Tuukkanen",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=31dbd2e6-243b-4513-8748-ff7031630c48",
    ["Flawless and trustworthy"],
  ),
  new Review(
    "Aegis Authenticator is the best app for 2FA on my phone. It's open source and doesn't need an account. My codes stay safe in a locked vault that I open with my fingerprint. I also love that I can lock my backups with a password, giving me complete control over my data.",
    5,
    "2026-09-21T04:04:02.523Z",
    "Panthula Charan Raj",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=7609f39f-e0f7-4014-87f0-54a0c148475f",
    [
      "open source and doesn't need an account",
      "complete control over my data",
    ],
  ),
  new Review(
    "I have been using this app for over a year and I'm very happy with it. This is a great 2fa app. Very reliable and runs without any problems.",
    5,
    "2026-09-15T22:38:05.580Z",
    "Colclough Doran",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=c0dcfc93-20f1-498d-9951-c9a949497e29",
    ["Very reliable"],
  ),
  new Review(
    "Simple and reliable, but still has handy features including a quick panel button. It's also open source, as all security software should be.",
    5,
    "2026-09-03T15:31:25.825Z",
    "Sam",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=9decb952-eeab-4bb5-b86e-65434a7c7c1c",
    ["Simple and reliable", "open source"],
  ),
  new Review(
    "I've used this app for a few years and it hasn't let me down yet! You can even share your 2fa with another user for the same login which is helpful when 2 ppl use the same account.",
    5,
    "2026-09-09T17:03:55.643Z",
    "David Johnson",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=2314dec5-7f48-4388-a890-0a7cdf5e7b34",
    ["it hasn't let me down yet"],
  ),
  new Review(
    "Works great and it's FOSS. Not only does it have great usability and support for icon packs and encryption (including biometric unlock), but it also allows you to export your accounts either by showing QR codes for all accounts or by exporting to a JSON file. Much better than any proprietary solution.",
    5,
    "2022-09-27T11:16:06.157Z",
    "Issen",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=843538c6-0537-419f-8b7e-8e4b55fee730",
    ["great usability", "export your accounts"],
  ),
  new Review(
    "This has been a great app for managing all my MFA tokens, and makes it easy to secure and backup my tokens, in case something were to happen to my phone. I also like how you can customize the way the tokens are displayed, since I find it much faster to read the tokens in 3 sets of 2 digits instead of 2 sets of 3 digits.",
    5,
    "2022-07-20T13:58:45.168Z",
    "Keefe Kingston",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=22131afe-c5d6-4e9f-9d43-3bcd67318761",
    [
      "secure and backup my tokens",
      "customize the way the tokens are displayed",
    ],
  ),
  new Review(
    "Brilliant app. Decided it was about time I embraced 2FA, and after reading up on my options I plumped for Aegis. Easy to use interface and great customisation and back-up/export options. Easy to import your own icons on top of the pre-supplied ones. App is actively being developed and improved; always a good sign. Love it.",
    5,
    "2022-12-16T17:08:58.826Z",
    "paul b",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=22c441a1-0983-4e84-8867-ba9a3724f5ce",
    ["great customisation and back-up/export options"],
  ),
  new Review(
    'Simple and does the job. Love the interface and the backing up tokens to a file feature. Feels good to be in full control of the data and not depending on some "cloud" company to look after me. For an effective backup I use Syncthing to make a copy of the encrypted file to my desktops.',
    5,
    "2021-01-12T12:33:44.940Z",
    "Suman Bhattacharya",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=edd0272e-bf26-4a19-b4bf-fde0c865c1df",
    ["full control of the data"],
  ),
  new Review(
    "I can't tell you how nice it is to be able to have total control over these codes. The abilities you have added for importing and exporting are a godsend. Others like Microsoft Authenticator just use these apps to make us more dependent on their ecosystem. Thank you!",
    5,
    "2021-06-30T12:31:49.115Z",
    "Alex (xan500)",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=b71de76b-4c1d-4ad9-91ec-53f64f510d72",
    ["total control over these codes", "importing and exporting"],
  ),
  new Review(
    "Best 2FA app out there. Free, open source, encrypted, biometrics available, no need to provide any personal details to use it, automatic encrypted backups every time there is a change. Best feature for me is being able to focus the search input box when I open the app so I can search for what I need right away.",
    5,
    "2023-06-03T10:16:10.560Z",
    "Mihail-Florin Popa",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=9b818410-f821-4da5-85ee-85793fe9fce9",
    ["no need to provide any personal details", "automatic encrypted backups"],
  ),
  new Review(
    "I've tried several 2fa apps and found this to be the best. Simple and does the job well. You manage your own backups and decide where to keep them. Your in control of your own data. Clean, no trackers. Minimal permissions. This is the way all apps should be.",
    5,
    "2024-04-15T00:50:34.991Z",
    "D M",
    "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis&reviewId=c9f9d2c4-d8ae-4b69-bee9-2da28949ef1f",
    ["control of your own data", "Clean, no trackers"],
  ),
];
